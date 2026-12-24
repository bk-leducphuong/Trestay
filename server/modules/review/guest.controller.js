const { createReview } = require('./services/createReview');
const { listHotelReviews } = require('./services/listHotelReviews');
const { listUserReviews } = require('./services/listUserReviews');
const { validateReviewEligibility } = require('./services/validateReviewEligibility');
const { checkAlreadyReviewed } = require('./services/checkAlreadyReviewed');
const { castReviewVote, removeReviewVote } = require('./services/reviewHelpfulVote');

/** Load hotel reviews for the guest API and send the HTTP 200 response. */
const getHotelReviews = async (req, res) => {
  const { hotelId } = req.params;
  const { page, limit, minRating, maxRating, months, country, hasMedia, q } = req.query;

  const result = await listHotelReviews(hotelId, {
    page,
    limit,
    minRating,
    maxRating,
    months,
    country,
    hasMedia,
    q,
    // Reviews are public, so the viewer may be anonymous.
    viewerId: req.user?.id,
  });

  res.status(200).json({
    data: result.reviews,
    meta: {
      page: result.page,
      limit: result.limit,
      total: result.total,
      facets: result.facets,
    },
  });
};

/** Load user reviews for the guest API and send the HTTP 200 response. */
const getUserReviews = async (req, res) => {
  const userId = req.user.id;
  const { page, limit, status } = req.query;

  const result = await listUserReviews(userId, { page, limit, status });

  res.status(200).json({
    data: result.reviews,
    meta: {
      page: result.page,
      limit: result.limit,
      total: result.total,
      published: result.published,
      hidden: result.hidden,
    },
  });
};

/** Validate review for the guest API and send the HTTP 200 response. */
const validateReview = async (req, res) => {
  const result = await validateReviewEligibility(req.user.id, {
    bookingCode: req.query.bookingCode,
    hotelId: req.query.hotelId,
  });

  res.status(200).json({ data: result });
};

/** Check review for the guest API and send the HTTP 200 response. */
const checkReview = async (req, res) => {
  const result = await checkAlreadyReviewed(req.user.id, {
    bookingCode: req.query.bookingCode,
    hotelId: req.query.hotelId,
  });

  res.status(200).json({ data: result });
};

/** Handle post review for the guest API and send the HTTP 201 response. */
const postReview = async (req, res) => {
  const result = await createReview(req.user.id, req.body, { files: req.files || [] });

  res.status(201).json({
    data: { ...result, message: 'Review posted successfully' },
  });
};

/** Handle put review vote for the guest API and send the HTTP 200 response. */
const putReviewVote = async (req, res) => {
  const result = await castReviewVote(req.user.id, req.params.reviewId, req.body.isHelpful);

  res.status(200).json({ data: result });
};

/** Delete review vote for the guest API and send the HTTP 200 response. */
const deleteReviewVote = async (req, res) => {
  const result = await removeReviewVote(req.user.id, req.params.reviewId);

  res.status(200).json({ data: result });
};

module.exports = {
  getHotelReviews,
  getUserReviews,
  validateReview,
  checkReview,
  postReview,
  putReviewVote,
  deleteReviewVote,
};
