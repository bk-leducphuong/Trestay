import { mount, flushPromises } from '@vue/test-utils';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { nextTick } from 'vue';
import { createStore } from 'vuex';
import { createI18n } from 'vue-i18n';
import en from '@/locales/en.json';
import Book from '@/views/Book.vue';
import { HoldService } from '@/services/hold.service';

vi.mock('@/services/hold.service', () => ({
  HoldService: {
    createHold: vi.fn(),
    releaseHold: vi.fn(),
  },
}));
vi.mock('@/services/userSocket', () => ({
  getUserSocket: vi.fn(() => Promise.resolve({ on: vi.fn(), off: vi.fn() })),
}));

function futureExpiry(minutes = 15) {
  return new Date(Date.now() + minutes * 60 * 1000).toISOString();
}

function bookingInfo(overrides = {}) {
  const { expiresAt, hold: holdOverrides = {}, ...rest } = overrides;
  return {
    hotel: { hotel_id: 'hotel-1', name: 'Test Hotel', address: '1 Test Street' },
    hold: { holdId: 'hold-1', expiresAt: expiresAt || futureExpiry(), ...holdOverrides },
    holdId: 'hold-1',
    selectedRooms: [{ room_id: 'room-1', roomName: 'Double Room', roomQuantity: 1 }],
    checkInDate: '2027-01-10',
    checkOutDate: '2027-01-12',
    numberOfGuests: 2,
    totalPrice: 100,
    priceBreakdown: { totalPrice: 100, subtotal: 100, currency: 'USD' },
    pricingFingerprint: 'fingerprint-1',
    cancellationPolicy: { rooms: [] },
    paymentPolicy: { mode: 'prepay' },
    ...rest,
  };
}

function buildStore(bookingInfor) {
  return createStore({
    modules: {
      book: {
        namespaced: true,
        state: () => ({ bookingInfor }),
        getters: {
          getBookingInfor: (state) => state.bookingInfor,
        },
        mutations: {
          setBookingInfor(state, value) {
            state.bookingInfor = value;
          },
        },
        actions: {
          booking({ commit }, value) {
            commit('setBookingInfor', value);
          },
        },
      },
      user: {
        namespaced: true,
        state: () => ({ userInformation: null }),
        getters: {
          getUserInformation: (state) => state.userInformation,
        },
      },
    },
  });
}

function render(bookingInfor) {
  const store = buildStore(bookingInfor);
  const router = { push: vi.fn(), replace: vi.fn() };
  const wrapper = mount(Book, {
    attachTo: document.body,
    global: {
      plugins: [store, createI18n({ locale: 'en', messages: { en } })],
      mocks: {
        $router: router,
        $route: { path: '/book' },
      },
      stubs: {
        TheHeader: true,
        TheFooter: true,
        CheckOut: true,
        RouterLink: {
          props: ['to'],
          template: '<a :href="to"><slot /></a>',
        },
      },
    },
  });
  return { wrapper, store, router };
}

describe('Book checkout hold lifecycle', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    HoldService.releaseHold.mockResolvedValue({ data: { holdId: 'hold-1', status: 'released' } });
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('shows the remaining hold time while checkout is active', async () => {
    const { wrapper } = render(bookingInfo());
    await flushPromises();

    const timer = wrapper.find('.checkout-hold-timer');
    expect(timer.exists()).toBe(true);
    expect(timer.text()).toMatch(/Hold expires in \d{2}:\d{2}/);
    wrapper.unmount();
  });

  it('replaces checkout with an expired state and focuses the heading', async () => {
    const { wrapper } = render(
      bookingInfo({ expiresAt: new Date(Date.now() - 60000).toISOString() })
    );
    await flushPromises();
    await nextTick();

    expect(wrapper.find('section.checkout-expired').exists()).toBe(true);
    expect(wrapper.text()).toContain(en['bookingFlow.holdExpired']);
    expect(wrapper.text()).toContain(en['bookingFlow.holdExpiredDetail']);
    expect(wrapper.find('.checkout-hold-timer').exists()).toBe(false);
    expect(document.activeElement).toBe(wrapper.find('h2').element);
    wrapper.unmount();
  });

  it('switches to the expired state when CheckOut reports a server-side expiry', async () => {
    const { wrapper } = render(bookingInfo());
    await flushPromises();

    wrapper.vm.handleHoldExpired();
    await nextTick();

    expect(wrapper.find('section.checkout-expired').exists()).toBe(true);
    wrapper.unmount();
  });

  it('creates a fresh hold for the same stay and resets checkout progress', async () => {
    const expired = new Date(Date.now() - 60000).toISOString();
    const oldBooking = bookingInfo({
      expiresAt: expired,
      checkoutIdempotencyKey: 'old-key',
    });
    HoldService.createHold.mockResolvedValue({
      data: {
        holdId: 'hold-2',
        expiresAt: futureExpiry(),
        totalPrice: 120,
        priceBreakdown: { totalPrice: 120, subtotal: 120, currency: 'USD' },
        priceFingerprint: 'fingerprint-2',
        cancellationPolicy: { rooms: [] },
        paymentPolicy: { mode: 'prepay' },
      },
    });
    const { wrapper, store } = render(oldBooking);
    await flushPromises();

    await wrapper.find('.checkout-expired-actions button').trigger('click');
    await flushPromises();
    await nextTick();

    expect(HoldService.createHold).toHaveBeenCalledWith({
      hotelId: 'hotel-1',
      checkInDate: '2027-01-10',
      checkOutDate: '2027-01-12',
      numberOfGuests: 2,
      rooms: [{ roomId: 'room-1', quantity: 1 }],
      currency: 'USD',
    });
    expect(store.state.book.bookingInfor.holdId).toBe('hold-2');
    expect(store.state.book.bookingInfor.pricingFingerprint).toBe('fingerprint-2');
    expect(store.state.book.bookingInfor.checkoutBooking).toBeNull();
    expect(store.state.book.bookingInfor.checkoutIdempotencyKey).toBeNull();
    expect(wrapper.find('section.checkout-expired').exists()).toBe(false);
    expect(wrapper.text()).toContain(en['bookingFlow.holdRefreshedNotice']);
    expect(document.activeElement).toBe(wrapper.find('h1').element);
    wrapper.unmount();
  });

  it('keeps the expired state and explains when the rooms are no longer available', async () => {
    const expired = new Date(Date.now() - 60000).toISOString();
    HoldService.createHold.mockRejectedValue({
      response: {
        status: 409,
        data: {
          error: { code: 'ROOMS_NOT_AVAILABLE', message: 'Selected rooms are not available' },
        },
      },
    });
    const { wrapper, store } = render(bookingInfo({ expiresAt: expired }));
    await flushPromises();

    await wrapper.find('.checkout-expired-actions button').trigger('click');
    await flushPromises();

    expect(store.state.book.bookingInfor.holdId).toBe('hold-1');
    expect(wrapper.find('section.checkout-expired').exists()).toBe(true);
    expect(wrapper.text()).toContain(en['bookingFlow.holdUnavailable']);
    wrapper.unmount();
  });

  it('preserves entered guest details when leaving checkout', async () => {
    const { wrapper, store } = render(bookingInfo());
    await flushPromises();
    wrapper.vm.fullName = 'Test Guest';
    wrapper.vm.email = 'guest@example.test';
    wrapper.vm.phoneNumber = '+84912345678';

    await Book.beforeRouteLeave.call(wrapper.vm, { name: 'HotelDetails' });

    expect(store.state.book.bookingInfor.checkoutGuestDetails).toEqual({
      fullName: 'Test Guest',
      email: 'guest@example.test',
      phoneNumber: '+84912345678',
    });
    expect(HoldService.releaseHold).toHaveBeenCalledWith('hold-1');
    wrapper.unmount();
  });
});
