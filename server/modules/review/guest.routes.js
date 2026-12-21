const express = require('express');

const { authenticate, optionalAuthenticate } = require('@platform/auth/auth.middleware');
const validate = require('@platform/http/validate.middleware');
const upload = require('@platform/http/upload');

const { MAX_REVIEW_MEDIA } = require('./constants');
const schema = require('./admin.schema');
const controller = require('./guest.controller');

const router = express.Router();

/**
 * Multipart forms (used when a review includes photos) send `ratings` as a
 * JSON string. Parse it before Joi validates the body; plain JSON requests
 * already carry an object.
 */
function normalizeReviewUploadBody(req, res, next) {
  if (req.body && typeof req.body.ratings === 'string') {
    try {
      req.body.ratings = JSON.parse(req.body.ratings);
    } catch {
      // Leave the raw value in place so Joi returns a validation error.
    }
  }
  next();
}

/**
 * Guest-facing review routes (mounted at /api/v1/reviews).
 */

// Public: published reviews for a hotel
router.get(
  '/hotels/:hotelId',
  optionalAuthenticate,
  validate(schema.getHotelReviews),
  controller.getHotelReviews
);

// My reviews
router.get('/', authenticate, validate(schema.getUserReviews), controller.getUserReviews);

// Review eligibility helpers
router.get('/validate', authenticate, validate(schema.validateReview), controller.validateReview);
router.get('/check', authenticate, validate(schema.checkAlreadyReviewed), controller.checkReview);

// Create a review for a completed booking (optional multipart `images` photos)
router.post(
  '/',
  authenticate,
  upload.array('images', MAX_REVIEW_MEDIA),
  normalizeReviewUploadBody,
  validate(schema.createReview),
  controller.postReview
);

// Helpful / not-helpful votes (one vote per user per review)
router.put(
  '/:reviewId/vote',
  authenticate,
  validate(schema.castReviewVote),
  controller.putReviewVote
);
router.delete(
  '/:reviewId/vote',
  authenticate,
  validate(schema.removeReviewVote),
  controller.deleteReviewVote
);

module.exports = router;
