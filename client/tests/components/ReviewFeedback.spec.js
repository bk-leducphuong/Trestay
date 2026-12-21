import { describe, it, expect, vi, afterEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import ReviewDetails from '@/views/ReviewDetails.vue';
import { ReviewService } from '@/services/review.service';
import { ElMessageBox } from 'element-plus';

vi.mock('@/services/review.service', () => ({
  ReviewService: { validateReview: vi.fn(), checkReview: vi.fn(), createReview: vi.fn() },
}));
vi.mock('element-plus', async (importOriginal) => ({
  ...(await importOriginal()),
  ElMessageBox: { alert: vi.fn() },
}));
const wrappers = [];
function render() {
  const push = vi.fn();
  const wrapper = mount(ReviewDetails, {
    global: {
      mocks: {
        $t: (key) => key,
        $route: { query: { bc: 'BOOK123', hid: '1', hn: 'Hotel' } },
        $router: { push },
      },
      stubs: { TheHeader: true, TheFooter: true, RouterLink: true },
    },
  });
  wrappers.push(wrapper);
  return { wrapper, push };
}
afterEach(() => {
  wrappers.splice(0).forEach((w) => w.unmount());
  vi.resetAllMocks();
});

describe('Review feedback', () => {
  it('keeps validation failures on the page and recovers through retry', async () => {
    ReviewService.validateReview
      .mockRejectedValueOnce(new Error('Internal error'))
      .mockResolvedValueOnce({ data: { isValid: true } });
    ReviewService.checkReview.mockResolvedValue({ data: { exists: false } });
    const { wrapper, push } = render();
    await flushPromises();
    expect(wrapper.find('[role="alert"]').exists()).toBe(true);
    expect(wrapper.find('form').exists()).toBe(false);
    expect(push).not.toHaveBeenCalled();
    await wrapper.find('[role="alert"] button').trigger('click');
    await flushPromises();
    expect(wrapper.find('[role="alert"]').exists()).toBe(false);
    expect(wrapper.find('form').exists()).toBe(true);
  });

  it('waits for the success popup to be acknowledged before navigating', async () => {
    ReviewService.validateReview.mockResolvedValue({ data: { isValid: true } });
    ReviewService.checkReview.mockResolvedValue({ data: { exists: false } });
    ReviewService.createReview.mockResolvedValue({ data: {} });
    let acknowledge;
    ElMessageBox.alert.mockImplementation(
      () =>
        new Promise((resolve) => {
          acknowledge = resolve;
        })
    );
    const { wrapper, push } = render();
    await flushPromises();
    await wrapper.setData({ overallRating: 5, comment: 'A lovely stay' });
    await wrapper.find('form').trigger('submit');
    await flushPromises();
    expect(ReviewService.createReview).toHaveBeenCalledOnce();
    expect(ElMessageBox.alert).toHaveBeenCalledWith(
      'reviewsPage.postSuccess',
      'feedback.successTitle',
      expect.objectContaining({ type: 'success' })
    );
    expect(push).not.toHaveBeenCalled();
    acknowledge();
    await flushPromises();
    expect(push).toHaveBeenCalledWith('/reviews');
  });

  it('submits selected photos as multipart FormData', async () => {
    ReviewService.validateReview.mockResolvedValue({ data: { isValid: true } });
    ReviewService.checkReview.mockResolvedValue({ data: { exists: false } });
    ReviewService.createReview.mockResolvedValue({ data: {} });
    ElMessageBox.alert.mockResolvedValue();
    const createObjectURL = vi.fn(() => 'blob:preview');
    const revokeObjectURL = vi.fn();
    const originalCreateObjectURL = URL.createObjectURL;
    const originalRevokeObjectURL = URL.revokeObjectURL;
    URL.createObjectURL = createObjectURL;
    URL.revokeObjectURL = revokeObjectURL;

    try {
      const { wrapper } = render();
      await flushPromises();
      await wrapper.setData({ overallRating: 5, comment: 'A lovely stay' });

      const input = wrapper.find('input[type="file"]');
      const file = new File(['image-bytes'], 'stay.jpg', { type: 'image/jpeg' });
      const files = [file];
      Object.defineProperty(input.element, 'files', { value: files, configurable: true });
      await input.trigger('change');

      expect(wrapper.findAll('.review-media-preview')).toHaveLength(1);
      expect(wrapper.find('img').attributes('src')).toBe('blob:preview');

      await wrapper.find('form').trigger('submit');
      await flushPromises();

      const payload = ReviewService.createReview.mock.calls[0][0];
      expect(payload).toBeInstanceOf(FormData);
      expect(payload.get('hotelId')).toBe('1');
      expect(payload.get('bookingCode')).toBe('BOOK123');
      expect(payload.get('ratings')).toBe(JSON.stringify({ overall: 10 }));
      expect(payload.get('comment')).toBe('A lovely stay');
      expect(payload.getAll('images')).toEqual([file]);
    } finally {
      URL.createObjectURL = originalCreateObjectURL;
      URL.revokeObjectURL = originalRevokeObjectURL;
    }
  });
});
