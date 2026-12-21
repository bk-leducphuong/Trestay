<script>
  import TheFooter from '@/components/Footer.vue';
  import TheHeader from '@/components/Header.vue';
  import sectionFeedback from '@/mixins/sectionFeedback';
  import { ReviewService } from '@/services/review.service';

  // Map the UI criteria names to the API's rating fields (1-10).
  const CRITERIA_TO_RATING = {
    Cleanliness: 'cleanliness',
    Staff: 'service',
    Location: 'location',
    'Value for money': 'value',
  };
  const MAX_REVIEW_MEDIA = 5;
  const MAX_REVIEW_MEDIA_BYTES = 10 * 1024 * 1024;

  export default {
    mixins: [sectionFeedback],
    components: {
      TheHeader,
      TheFooter,
    },
    data() {
      return {
        reviewCriteria: [
          { name: 'Cleanliness', labelKey: 'reviewsPage.criteria.cleanliness', value: null },
          { name: 'Staff', labelKey: 'reviewsPage.criteria.staff', value: null },
          { name: 'Location', labelKey: 'reviewsPage.criteria.location', value: null },
          { name: 'Value for money', labelKey: 'reviewsPage.criteria.valueForMoney', value: null },
        ],
        overallRating: null,
        comment: null,
        isEligible: false,
        isSubmitting: false,
        mediaFiles: [],
        mediaError: '',
        maxMedia: MAX_REVIEW_MEDIA,
      };
    },
    computed: {
      bookingCode() {
        return this.$route.query.bc;
      },
      hotelId() {
        return this.$route.query.hid;
      },
    },
    methods: {
      async validateAndCheck() {
        this.clearFeedback();
        await this.validateReview();
        if (this.isEligible) await this.checkAlreadyReviewed();
      },
      async validateReview() {
        try {
          const response = await ReviewService.validateReview({
            bookingCode: this.bookingCode,
            hotelId: this.hotelId,
          });
          this.isEligible = Boolean(response?.data?.isValid);
          if (!this.isEligible) {
            this.showError(this.$t('reviewsPage.notEligible'));
          }
        } catch (error) {
          this.isEligible = false;
          this.showError();
          this.feedback.retryable = true;
        }
      },
      async checkAlreadyReviewed() {
        try {
          const response = await ReviewService.checkReview({
            bookingCode: this.bookingCode,
            hotelId: this.hotelId,
          });
          if (response?.data?.exists) {
            this.isEligible = false;
            this.showInfo(this.$t('reviewsPage.alreadyReviewed'));
          }
        } catch (error) {
          this.isEligible = false;
          this.showError();
          this.feedback.retryable = true;
        }
      },
      // The UI uses a 1-5 emoji scale; the API expects 1-10.
      buildRatings() {
        const ratings = {};
        if (this.overallRating != null) {
          ratings.overall = Number(this.overallRating) * 2;
        }
        this.reviewCriteria.forEach((criteria) => {
          const key = CRITERIA_TO_RATING[criteria.name];
          if (key && criteria.value != null) {
            ratings[key] = Number(criteria.value) * 2;
          }
        });
        return ratings;
      },
      checkValidReview() {
        return this.overallRating != null && Boolean(this.comment);
      },
      openMediaPicker() {
        this.$refs.mediaInput?.click();
      },
      onMediaSelected(event) {
        const selected = Array.from(event.target.files || []);
        event.target.value = '';
        if (!selected.length) return;

        this.mediaError = '';
        const images = selected.filter((file) => file.type.startsWith('image/'));
        if (images.length !== selected.length) {
          this.mediaError = this.$t('reviewsPage.mediaImagesOnly');
        }

        const remaining = this.maxMedia - this.mediaFiles.length;
        if (remaining <= 0) {
          this.mediaError = this.$t('reviewsPage.mediaLimit', { count: this.maxMedia });
          return;
        }
        if (images.length > remaining) {
          this.mediaError = this.$t('reviewsPage.mediaLimit', { count: this.maxMedia });
        }

        for (const file of images.slice(0, remaining)) {
          if (file.size > MAX_REVIEW_MEDIA_BYTES) {
            this.mediaError = this.$t('reviewsPage.mediaTooLarge');
            continue;
          }
          this.mediaFiles.push({ file, url: URL.createObjectURL(file) });
        }
      },
      removeMedia(index) {
        const [removed] = this.mediaFiles.splice(index, 1);
        if (removed?.url) {
          URL.revokeObjectURL(removed.url);
        }
      },
      clearMedia() {
        for (const media of this.mediaFiles) {
          URL.revokeObjectURL(media.url);
        }
        this.mediaFiles = [];
        this.mediaError = '';
      },
      buildPayload() {
        const ratings = this.buildRatings();
        if (!this.mediaFiles.length) {
          return {
            hotelId: this.hotelId,
            bookingCode: this.bookingCode,
            ratings,
            comment: this.comment,
          };
        }

        const formData = new FormData();
        if (this.hotelId) formData.append('hotelId', this.hotelId);
        if (this.bookingCode) formData.append('bookingCode', this.bookingCode);
        formData.append('ratings', JSON.stringify(ratings));
        formData.append('comment', this.comment);
        for (const media of this.mediaFiles) {
          formData.append('images', media.file);
        }
        return formData;
      },
      async postReview() {
        if (this.isSubmitting || !this.isEligible) return;
        if (!this.checkValidReview()) {
          this.showError(this.$t('reviewsPage.fillRequired'));
          return;
        }

        this.isSubmitting = true;
        try {
          await ReviewService.createReview(this.buildPayload());
          this.clearMedia();

          await this.confirmSuccess(this.$t('reviewsPage.postSuccess'));
          this.$router.push('/reviews');
        } catch (error) {
          this.showError();
        } finally {
          this.isSubmitting = false;
        }
      },
    },
    async mounted() {
      await this.validateAndCheck();
    },
    beforeUnmount() {
      this.clearMedia();
    },
  };
</script>
<template>
  <TheHeader :is-search-open="false" />
  <main id="guest-main" tabindex="-1" class="guest-page review-form-page">
    <FeedbackMessage
      v-if="feedback"
      v-bind="feedback"
      @dismiss="clearFeedback"
      @retry="validateAndCheck"
    />
    <RouterLink to="/reviews">← {{ $t('account.menu.reviews') }}</RouterLink>
    <h1 class="guest-page-title">
      {{ $t('reviewsPage.reviewTitle', { hotel: $route.query.hn }) }}
    </h1>
    <p class="guest-subtitle">{{ $t('reviewsPage.reviewSubtitle') }}</p>
    <form v-if="isEligible" class="guest-section guest-form" @submit.prevent="postReview">
      <fieldset v-for="criteria in reviewCriteria" :key="criteria.name">
        <legend>{{ $t(criteria.labelKey) }}</legend>
        <div class="rating-choices">
          <label v-for="n in 5" :key="n"
            ><input v-model="criteria.value" type="radio" :name="criteria.name" :value="n" />{{
              n * 2
            }}/10</label
          >
        </div>
      </fieldset>
      <fieldset>
        <legend>{{ $t('reviewsPage.overallRating') }}</legend>
        <div class="rating-choices">
          <label v-for="n in 5" :key="n"
            ><input v-model="overallRating" type="radio" name="overall" :value="n" required />{{
              n * 2
            }}/10</label
          >
        </div>
      </fieldset>
      <label for="review-comment"
        >{{ $t('reviewsPage.writeComments')
        }}<textarea
          id="review-comment"
          v-model.trim="comment"
          required
          maxlength="5000"
          rows="6"
          :placeholder="$t('reviewsPage.feedbackPlaceholder')"
        ></textarea>
      </label>
      <fieldset class="review-media-fieldset">
        <legend>{{ $t('reviewsPage.addPhotos') }}</legend>
        <p class="review-media-hint">
          {{ $t('reviewsPage.photosHint', { count: maxMedia }) }}
        </p>
        <div v-if="mediaFiles.length" class="review-media-previews">
          <div v-for="(media, index) in mediaFiles" :key="media.url" class="review-media-preview">
            <img :src="media.url" :alt="$t('reviewsPage.mediaPreviewAlt')" />
            <button
              type="button"
              class="review-media-remove"
              :aria-label="$t('reviewsPage.removePhoto')"
              @click="removeMedia(index)"
            >
              ×
            </button>
          </div>
        </div>
        <button
          type="button"
          class="review-media-choose"
          :disabled="mediaFiles.length >= maxMedia"
          @click="openMediaPicker"
        >
          {{ $t('reviewsPage.choosePhotos') }}
        </button>
        <input
          ref="mediaInput"
          class="review-media-input"
          type="file"
          accept="image/*"
          multiple
          @change="onMediaSelected"
        />
        <p v-if="mediaError" class="review-media-error" role="alert">{{ mediaError }}</p>
      </fieldset>
      <button class="guest-button" type="submit" :disabled="isSubmitting || !isEligible">
        {{ isSubmitting ? $t('guest.loading') : $t('reviewsPage.submitReview') }}
      </button>
    </form>
  </main>
  <TheFooter />
</template>
<style scoped>
  .review-form-page {
    max-width: 850px;
  }
  .review-form-page h1 {
    margin-top: 24px;
  }
  .review-form-page form {
    margin-top: 24px;
  }
  .rating-choices {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 12px;
  }
  .rating-choices label {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px;
    border: 1px solid var(--tn-border);
    border-radius: 10px;
    cursor: pointer;
  }
  .rating-choices label:has(input:checked) {
    background: var(--tn-soft);
    border-color: var(--tn-brand);
  }
  fieldset {
    border: 0;
    padding: 0;
    min-width: 0;
  }
  legend {
    font-size: 16px;
    font-weight: 500;
  }
  .review-media-fieldset {
    margin: 18px 0 22px;
  }
  .review-media-hint {
    margin: 6px 0 12px;
    color: var(--tn-muted, #64748b);
    font-size: 14px;
  }
  .review-media-previews {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 12px;
  }
  .review-media-preview {
    position: relative;
    width: 96px;
    height: 96px;
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid var(--tn-border);
  }
  .review-media-preview img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .review-media-remove {
    position: absolute;
    top: 4px;
    right: 4px;
    width: 24px;
    height: 24px;
    border: 0;
    border-radius: 50%;
    background: rgba(15, 23, 42, 0.75);
    color: #fff;
    cursor: pointer;
    line-height: 1;
  }
  .review-media-choose {
    padding: 9px 14px;
    border: 1px solid var(--tn-border);
    border-radius: 8px;
    background: var(--tn-surface, #fff);
    color: var(--tn-text, #0f172a);
    cursor: pointer;
  }
  .review-media-choose:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }
  .review-media-input {
    display: none;
  }
  .review-media-error {
    margin: 8px 0 0;
    color: #dc2626;
    font-size: 14px;
  }
</style>
