import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { createStore } from 'vuex';
import SearchBar from '@/components/SearchBar.vue';

vi.mock('@/services/search.service', () => ({
  SearchService: {
    getDestinationAutocomplete: vi.fn(),
    getAutocompleteSuggestions: vi.fn(),
  },
}));

import { SearchService } from '@/services/search.service';

// SearchBar reads the namespaced `search` store in `mounted`, so the component
// needs a real store (a plain `$store` mock is not picked up by `mapGetters`).
const store = createStore({
  modules: {
    search: {
      namespaced: true,
      state: () => ({
        searchData: {
          location: '',
          checkInDate: null,
          checkOutDate: null,
          numberOfDays: 1,
          adults: 2,
          children: 0,
          rooms: 1,
        },
      }),
      getters: {
        getSearchData: (state) => state.searchData,
      },
      mutations: {
        setLocation: (state, value) => (state.searchData.location = value),
        setCheckInDate: (state, value) => (state.searchData.checkInDate = value),
        setCheckOutDate: (state, value) => (state.searchData.checkOutDate = value),
        setNumberOfDays: (state, value) => (state.searchData.numberOfDays = value),
        setAdults: (state, value) => (state.searchData.adults = value),
        setChildren: (state, value) => (state.searchData.children = value),
        setRooms: (state, value) => (state.searchData.rooms = value),
      },
      actions: {
        updateLocation: ({ commit }, value) => commit('setLocation', value),
        updateCheckInDate: ({ commit }, value) => commit('setCheckInDate', value),
        updateCheckOutDate: ({ commit }, value) => commit('setCheckOutDate', value),
        updateNumberOfDays: ({ commit }, value) => commit('setNumberOfDays', value),
        updateAdults: ({ commit }, value) => commit('setAdults', value),
        updateChildren: ({ commit }, value) => commit('setChildren', value),
        updateRooms: ({ commit }, value) => commit('setRooms', value),
      },
    },
  },
});

function mountSearchBar() {
  return mount(SearchBar, {
    props: {
      isSearchOpen: true,
    },
    global: {
      mocks: {
        $t: (key) => key,
        $route: { name: 'Home' },
      },
      directives: {
        'click-outside': {},
      },
      plugins: [store],
    },
  });
}

describe('SearchBar component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders when search is open', () => {
    const wrapper = mountSearchBar();

    expect(wrapper.find('.search-bar').exists()).toBe(true);
  });

  it('combines destination and hotel-name suggestions', async () => {
    SearchService.getDestinationAutocomplete.mockResolvedValue({
      data: {
        suggestions: [
          { text: 'Ha Noi', payload: { id: 'd-hn', type: 'city', country_name: 'Vietnam' } },
        ],
      },
    });
    SearchService.getAutocompleteSuggestions.mockResolvedValue({
      data: {
        suggestions: [
          {
            text: 'Hanoi La Siesta',
            score: 2,
            payload: { id: 'h-1', type: 'hotel', city: 'Ha Noi', country: 'Vietnam' },
          },
        ],
      },
    });

    const wrapper = mountSearchBar();
    const cb = vi.fn();
    await wrapper.vm.querySearch('Hanoi', cb);

    expect(cb).toHaveBeenCalledWith([
      {
        id: 'd-hn',
        type: 'city',
        kind: 'destination',
        name: 'Ha Noi',
        country: 'Vietnam',
        value: 'Ha Noi',
      },
      {
        id: null,
        hotelId: 'h-1',
        type: 'hotel',
        kind: 'hotel',
        name: 'Hanoi La Siesta',
        country: 'Ha Noi, Vietnam',
        value: 'Hanoi La Siesta',
      },
    ]);
  });

  it('skips hotel suggestions for a single-character query', async () => {
    SearchService.getDestinationAutocomplete.mockResolvedValue({
      data: { suggestions: [] },
    });

    const wrapper = mountSearchBar();
    const cb = vi.fn();
    await wrapper.vm.querySearch('H', cb);

    expect(SearchService.getDestinationAutocomplete).toHaveBeenCalledWith('H', 10);
    expect(SearchService.getAutocompleteSuggestions).not.toHaveBeenCalled();
    expect(cb).toHaveBeenCalledWith([]);
  });

  it('keeps hotel selections out of the destination id', () => {
    const wrapper = mountSearchBar();
    wrapper.vm.handleSelect({
      kind: 'hotel',
      name: 'Hanoi La Siesta',
      value: 'Hanoi La Siesta',
      hotelId: 'h-1',
    });

    expect(wrapper.vm.selectedLocation).toBe('Hanoi La Siesta');
    expect(wrapper.vm.selectedDestinationId).toBeNull();
  });
});
