const { escapeHtml, renderLayout } = require('./email-layout');
const { buildEmail } = require('./email-builder');

/**
 * English notification content.
 *
 * Each entry renders a localized title/message/action label. Optional values
 * receive a safe default here; the registry validates required variables before
 * this module runs.
 */
module.exports = {
  // ---------------------------------------------------------------------
  // Booking
  // ---------------------------------------------------------------------
  'booking.new.property': {
    /** Render the English title for the booking.new.property notification. */
    title: (v) => `New Booking #${v.bookingCode}`,
    /** Render the English message for the booking.new.property notification. */
    message: (v) =>
      `You have received a new booking from ${v.guestName || 'a guest'} for ${v.numberOfGuests} guest(s), checking in on ${v.checkInDate}.`,
    actionLabel: 'View Booking',
  },
  'booking.confirmed.guest': {
    /** Render the English title for the booking.confirmed.guest notification. */
    title: (v) => `Booking Confirmed - ${v.bookingCode}`,
    /** Render the English message for the booking.confirmed.guest notification. */
    message: (v) =>
      `Your booking at ${v.hotelName} has been confirmed. Check-in: ${v.checkInDate}, Check-out: ${v.checkOutDate}.`,
    actionLabel: 'View Details',
  },
  'booking.cancelled.guest': {
    /** Render the English title for the booking.cancelled.guest notification. */
    title: (v) => `Booking Cancelled - ${v.bookingCode}`,
    /** Render the English message for the booking.cancelled.guest notification. */
    message: (v) =>
      `Booking #${v.bookingCode} has been cancelled. ${v.reason || 'A refund will be processed if applicable.'}`,
    actionLabel: 'View Details',
  },
  'booking.cancelled.property': {
    /** Render the English title for the booking.cancelled.property notification. */
    title: (v) => `Booking Cancelled - ${v.bookingCode}`,
    /** Render the English message for the booking.cancelled.property notification. */
    message: (v) =>
      `Booking #${v.bookingCode} has been cancelled.${v.reason ? ` Reason: ${v.reason}` : ''}`,
    actionLabel: 'View Booking',
  },
  'booking.completed.guest': {
    /** Render the English title for the booking.completed.guest notification. */
    title: (v) => `Booking Completed - ${v.bookingCode}`,
    /** Render the English message for the booking.completed.guest notification. */
    message: (v) =>
      `Thank you for staying at ${v.hotelName}! We hope you enjoyed your visit.${v.reviewEligible === false ? '' : ' Please consider leaving a review.'}`,
    /** Render the English action label for the booking.completed.guest notification. */
    actionLabel: (v) => (v.reviewEligible === false ? 'View Booking' : 'Leave Review'),
  },
  'booking.status_update.guest': {
    /** Render the English title for the booking.status_update.guest notification. */
    title: (v) => `Booking Status Updated - ${v.bookingCode}`,
    /** Render the English message for the booking.status_update.guest notification. */
    message: (v) => `Your booking status has been updated from ${v.oldStatus} to ${v.newStatus}.`,
    actionLabel: 'View Booking',
  },
  'booking.expired.guest': {
    /** Render the English title for the booking.expired.guest notification. */
    title: (v) => `Booking Expired - ${v.bookingCode}`,
    /** Render the English message for the booking.expired.guest notification. */
    message: (v) =>
      `Your booking ${v.bookingCode} expired because payment was not completed before ${v.paymentDueAt}. No charge was made.`,
    actionLabel: 'View Booking',
  },

  // ---------------------------------------------------------------------
  // Payment
  // ---------------------------------------------------------------------
  'payment.success.guest': {
    /** Render the English title for the payment.success.guest notification. */
    title: () => 'Payment Successful',
    /** Render the English message for the payment.success.guest notification. */
    message: (v) =>
      `Your payment of ${v.amount} has been processed successfully. Booking code: ${v.bookingCode}.`,
    actionLabel: 'View Receipt',
  },
  'payment.failed.guest': {
    /** Render the English title for the payment.failed.guest notification. */
    title: () => 'Payment Failed',
    /** Render the English message for the payment.failed.guest notification. */
    message: (v) =>
      `Your payment could not be processed. ${v.reason || 'Please check your payment method and try again.'}`,
    actionLabel: 'Retry Payment',
  },
  'payment.refund.guest': {
    /** Render the English title for the payment.refund.guest notification. */
    title: () => 'Refund Processed',
    /** Render the English message for the payment.refund.guest notification. */
    message: (v) =>
      `A refund of ${v.amount} has been processed for booking ${v.bookingCode}. It may take 5-10 business days to appear in your account.`,
    actionLabel: 'View Details',
  },
  'refund.failed.property': {
    /** Render the English title for the refund.failed.property notification. */
    title: () => 'Refund Needs Attention',
    /** Render the English message for the refund.failed.property notification. */
    message: (v) =>
      `The refund of ${v.amount} for booking ${v.bookingCode} could not be completed.${v.reason ? ` Reason: ${v.reason}` : ''}`,
    actionLabel: 'Review Refunds',
  },
  'refund.failed.guest': {
    /** Render the English title for the refund.failed.guest notification. */
    title: () => 'Refund Could Not Be Completed',
    /** Render the English message for the refund.failed.guest notification. */
    message: (v) =>
      `We could not complete the refund of ${v.amount} for booking ${v.bookingCode}. Our team has been notified.`,
    actionLabel: 'View Details',
  },

  // ---------------------------------------------------------------------
  // Payout
  // ---------------------------------------------------------------------
  'payout.completed.property': {
    /** Render the English title for the payout.completed.property notification. */
    title: () => 'Payout Completed',
    /** Render the English message for the payout.completed.property notification. */
    message: (v) => `Your payout of ${v.amount} has been successfully transferred to your account.`,
    actionLabel: 'View Payout',
  },
  'payout.failed.property': {
    /** Render the English title for the payout.failed.property notification. */
    title: () => 'Payout Failed',
    /** Render the English message for the payout.failed.property notification. */
    message: (v) =>
      `Your payout of ${v.amount} could not be processed. ${v.reason || 'Please check your account details.'}`,
    actionLabel: 'Update Payment Info',
  },

  // ---------------------------------------------------------------------
  // Review
  // ---------------------------------------------------------------------
  'review.new.property': {
    /** Render the English title for the review.new.property notification. */
    title: () => 'New Review Received',
    /** Render the English message for the review.new.property notification. */
    message: (v) =>
      `${v.reviewerName || 'A guest'} rated their stay ${v.rating}/10.${v.reviewText ? ` "${v.reviewText}"` : ''}`,
    actionLabel: 'View & Respond',
  },
  'review.response.guest': {
    /** Render the English title for the review.response.guest notification. */
    title: (v) => `${v.hotelName} responded to your review`,
    /** Render the English message for the review.response.guest notification. */
    message: (v) =>
      `The property has responded to your review.${v.responseText ? ` "${v.responseText}"` : ''}`,
    actionLabel: 'View Response',
  },

  // ---------------------------------------------------------------------
  // Message / system
  // ---------------------------------------------------------------------
  'message.new.any': {
    /** Render the English title for the message.new.any notification. */
    title: (v) => `New message from ${v.senderName}`,
    /** Render the English message for the message.new.any notification. */
    message: (v) => v.messagePreview,
    actionLabel: 'Reply',
  },
  'system.alert.any': {
    /** Render the English title for the system.alert.any notification. */
    title: (v) => v.title || 'System Alert',
    /** Render the English message for the system.alert.any notification. */
    message: (v) => v.message,
    /** Render the English action label for the system.alert.any notification. */
    actionLabel: (v) => v.actionLabel || null,
  },
  'promotion.any': {
    /** Render the English title for the promotion.any notification. */
    title: (v) => v.title,
    /** Render the English message for the promotion.any notification. */
    message: (v) => v.message,
    /** Render the English action label for the promotion.any notification. */
    actionLabel: (v) => v.actionLabel || 'Learn More',
  },
  'account.update.guest': {
    /** Render the English title for the account.update.guest notification. */
    title: () => 'Account Updated',
    /** Render the English message for the account.update.guest notification. */
    message: (v) => v.message,
    actionLabel: 'View Settings',
  },

  // ---------------------------------------------------------------------
  // Reminders
  // ---------------------------------------------------------------------
  'reminder.check_in.guest': {
    /** Render the English title for the reminder.check_in.guest notification. */
    title: (v) => `Your stay at ${v.hotelName} is coming up`,
    /** Render the English message for the reminder.check_in.guest notification. */
    message: (v) =>
      `Your booking ${v.bookingCode} starts on ${v.checkInDate}. We look forward to welcoming you.`,
    actionLabel: 'View Booking',
  },
  'reminder.payment_due.guest': {
    /** Render the English title for the reminder.payment_due.guest notification. */
    title: (v) => `Payment due for ${v.bookingCode}`,
    /** Render the English message for the reminder.payment_due.guest notification. */
    message: (v) =>
      `Your booking ${v.bookingCode} will expire unless payment is completed by ${v.paymentDueAt}.`,
    actionLabel: 'Complete Payment',
  },

  // ---------------------------------------------------------------------
  // Cancellation requests
  // ---------------------------------------------------------------------
  'cancellation.request.received.property': {
    /** Render the English title for the cancellation.request.received.property notification. */
    title: (v) => `Cancellation requested - ${v.bookingCode}`,
    /** Render the English message for the cancellation.request.received.property notification. */
    message: (v) =>
      `The guest requested to cancel booking ${v.bookingCode} (request ${v.requestId}). The booking is not cancelled yet.`,
    actionLabel: 'Review Request',
  },
  'cancellation.request.decided.guest': {
    /** Render the English title for the cancellation.request.decided.guest notification. */
    title: (v) => `Cancellation request ${v.outcome} - ${v.bookingCode}`,
    /** Render the English message for the cancellation.request.decided.guest notification. */
    message: (v) =>
      `The property has ${v.outcome} your cancellation request for booking ${v.bookingCode}.${v.reason ? ` Reason: ${v.reason}` : ''}`,
    actionLabel: 'View Booking',
  },

  // ---------------------------------------------------------------------
  // Transactional email
  // ---------------------------------------------------------------------
  email: {
    /** Render the English email content for the booking.new.property notification. */
    'booking.new.property': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: `New booking ${v.bookingCode}`,
        heading: 'New booking received',
        paragraphs: [
          `You have received a new booking from ${v.guestName || 'a guest'} for ${v.numberOfGuests} guest(s).`,
        ],
        details: [
          { label: 'Booking code', value: v.bookingCode },
          { label: 'Check-in', value: v.checkInDate },
        ],
        actionUrl: f.actionUrl,
        actionLabel: 'View booking',
      }),

    /** Render the English email content for the booking.cancelled.guest notification. */
    'booking.cancelled.guest': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: `Booking cancelled - ${v.bookingCode}`,
        heading: 'Your booking has been cancelled',
        paragraphs: [
          `Booking #${v.bookingCode} has been cancelled.`,
          v.reason || 'A refund will be processed if applicable.',
        ],
        actionUrl: f.actionUrl,
        actionLabel: 'View booking',
      }),

    /** Render the English email content for the booking.cancelled.property notification. */
    'booking.cancelled.property': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: `Booking cancelled - ${v.bookingCode}`,
        heading: 'A booking has been cancelled',
        paragraphs: [
          `Booking #${v.bookingCode} has been cancelled.`,
          v.reason ? `Reason: ${v.reason}` : null,
        ],
        actionUrl: f.actionUrl,
        actionLabel: 'View booking',
      }),

    /** Render the English email content for the booking.completed.guest notification. */
    'booking.completed.guest': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: `How was your stay at ${v.hotelName}?`,
        heading: 'We hope you enjoyed your stay',
        paragraphs: [
          `Thank you for staying at ${v.hotelName}.`,
          v.reviewEligible === false
            ? 'Your review is already recorded.'
            : 'Please consider sharing a review of your stay.',
        ],
        actionUrl: f.actionUrl,
        actionLabel: v.reviewEligible === false ? 'View booking' : 'Leave a review',
      }),

    /** Render the English email content for the booking.expired.guest notification. */
    'booking.expired.guest': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: `Booking expired - ${v.bookingCode}`,
        heading: 'Your booking expired',
        paragraphs: [
          `Booking ${v.bookingCode} expired because payment was not completed before ${v.paymentDueAt}.`,
          'No charge was made.',
        ],
        actionUrl: f.actionUrl,
        actionLabel: 'View booking',
      }),

    /** Render the English email content for the payment.refund.guest notification. */
    'payment.refund.guest': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: `Refund processed - ${v.bookingCode}`,
        heading: 'Your refund has been processed',
        paragraphs: [
          `A refund of ${v.amount} has been processed for booking ${v.bookingCode}.`,
          'It may take 5-10 business days to appear in your account.',
        ],
        actionUrl: f.actionUrl,
        actionLabel: 'View details',
      }),

    /** Render the English email content for the refund.failed.property notification. */
    'refund.failed.property': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: `Refund needs attention - ${v.bookingCode}`,
        heading: 'A refund could not be completed',
        paragraphs: [
          `The refund of ${v.amount} for booking ${v.bookingCode} could not be completed.`,
          v.reason ? `Reason: ${v.reason}` : null,
        ],
        actionUrl: f.actionUrl,
        actionLabel: 'Review refunds',
      }),

    /** Render the English email content for the payout.completed.property notification. */
    'payout.completed.property': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: 'Payout completed',
        heading: 'Your payout has been sent',
        paragraphs: [
          `Your payout of ${v.amount} has been successfully transferred to your account.`,
        ],
        actionUrl: f.actionUrl,
        actionLabel: 'View payout',
      }),

    /** Render the English email content for the payout.failed.property notification. */
    'payout.failed.property': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: 'Payout failed',
        heading: 'Your payout could not be processed',
        paragraphs: [
          `Your payout of ${v.amount} could not be processed.`,
          v.reason || 'Please check your account details.',
        ],
        actionUrl: f.actionUrl,
        actionLabel: 'Update payment info',
      }),

    /** Render the English email content for the review.new.property notification. */
    'review.new.property': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: `New review - ${v.rating}/10`,
        heading: 'New review received',
        paragraphs: [
          `${v.reviewerName || 'A guest'} rated their stay ${v.rating}/10.`,
          v.reviewText ? `"${v.reviewText}"` : null,
        ],
        actionUrl: f.actionUrl,
        actionLabel: 'View and respond',
      }),

    /** Render the English email content for the review.response.guest notification. */
    'review.response.guest': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: `${v.hotelName} responded to your review`,
        heading: 'The property responded to your review',
        paragraphs: [
          v.responseText ? `"${v.responseText}"` : 'Open your reviews to read the response.',
        ],
        actionUrl: f.actionUrl,
        actionLabel: 'View response',
      }),

    /** Render the English email content for the reminder.check_in.guest notification. */
    'reminder.check_in.guest': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: `Your stay at ${v.hotelName} is coming up`,
        heading: 'Check-in reminder',
        paragraphs: [`Your booking ${v.bookingCode} starts on ${v.checkInDate}.`],
        details: [
          { label: 'Booking code', value: v.bookingCode },
          { label: 'Check-in', value: v.checkInDate },
        ],
        actionUrl: f.actionUrl,
        actionLabel: 'View booking',
      }),

    /** Render the English email content for the reminder.payment_due.guest notification. */
    'reminder.payment_due.guest': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: `Payment due for ${v.bookingCode}`,
        heading: 'Complete your payment',
        paragraphs: [
          `Your booking ${v.bookingCode} will expire unless payment is completed by ${v.paymentDueAt}.`,
        ],
        actionUrl: f.actionUrl,
        actionLabel: 'Complete payment',
      }),

    /**
     * Render the English email content for the cancellation.request.received.property
     * notification.
     */
    'cancellation.request.received.property': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: `Cancellation requested - ${v.bookingCode}`,
        heading: 'A guest requested cancellation',
        paragraphs: [
          `The guest requested to cancel booking ${v.bookingCode}.`,
          'The booking is not cancelled yet.',
        ],
        details: [
          { label: 'Booking code', value: v.bookingCode },
          { label: 'Request ID', value: v.requestId },
        ],
        actionUrl: f.actionUrl,
        actionLabel: 'Review request',
      }),

    /** Render the English email content for the cancellation.request.decided.guest notification. */
    'cancellation.request.decided.guest': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: `Cancellation request ${v.outcome} - ${v.bookingCode}`,
        heading: 'Your cancellation request was reviewed',
        paragraphs: [
          `The property has ${v.outcome} your cancellation request for booking ${v.bookingCode}.`,
          v.reason ? `Reason: ${v.reason}` : null,
        ],
        actionUrl: f.actionUrl,
        actionLabel: 'View booking',
      }),

    /** Render the English email content for the promotion.any notification. */
    'promotion.any': (v, f) =>
      buildEmail({
        locale: 'en',
        subject: v.title,
        heading: v.title,
        paragraphs: [v.message],
        actionUrl: f.actionUrl,
        actionLabel: v.actionLabel || 'Learn more',
      }),

    /** Render the English email content for the booking.confirmed.guest notification. */
    'booking.confirmed.guest': (v, f) => {
      const bookingCode = escapeHtml(v.bookingCode);
      const hotelName = escapeHtml(v.hotelName);
      const roomType = escapeHtml(v.roomType);
      const checkIn = escapeHtml(v.checkInDate);
      const checkOut = escapeHtml(v.checkOutDate);
      const guests = escapeHtml(v.numberOfGuests);
      const total = escapeHtml(v.amount);
      const buyerName = escapeHtml(v.buyerName || 'Guest');
      const url = `${f.clientHost}/bookings/${encodeURIComponent(v.bookingCode)}`;

      const subject = `Booking Confirmation - ${v.bookingCode}`;
      const html = renderLayout({
        locale: 'en',
        brandColor: '#003580',
        heading: 'Thank You for Your Booking',
        bodyHtml: `
        <h1 style="color: #003580;">Thank You for Your Booking!</h1>
        <p>Dear ${buyerName},</p>
        <p>Thank you for choosing our hotel for your upcoming stay. We are delighted to confirm your reservation.</p>
        <div style="background-color: #f8f9fa; border-radius: 8px; padding: 25px; margin: 20px 0;">
          <p><strong>Booking Code:</strong> ${bookingCode}</p>
          <p><strong>Hotel:</strong> ${hotelName}</p>
          <p><strong>Room Type:</strong> ${roomType}</p>
          <p><strong>Check-in:</strong> ${checkIn}</p>
          <p><strong>Check-out:</strong> ${checkOut}</p>
          <p><strong>Guests:</strong> ${guests}</p>
        </div>
        <p><strong>Total Amount:</strong> ${total}</p>
        <p><a href="${escapeHtml(url)}" style="display: inline-block; padding: 12px 30px; background-color: #003580; color: white; text-decoration: none; border-radius: 4px;">View Booking Details</a></p>`,
      });

      const text = [
        `Dear ${v.buyerName || 'Guest'},`,
        '',
        'Thank you for your booking. Your reservation is confirmed.',
        `Booking Code: ${v.bookingCode}`,
        `Hotel: ${v.hotelName}`,
        `Room Type: ${v.roomType}`,
        `Check-in: ${v.checkInDate}`,
        `Check-out: ${v.checkOutDate}`,
        `Guests: ${v.numberOfGuests}`,
        `Total Amount: ${v.amount}`,
        '',
        `View booking: ${url}`,
      ].join('\n');

      return { subject, html, text };
    },

    /** Render the English email content for the payment.failed.guest notification. */
    'payment.failed.guest': (v, f) => {
      const buyerName = escapeHtml(v.buyerName || 'Guest');
      const bookingCode = escapeHtml(v.bookingCode || '');
      const failureMessage = escapeHtml(
        v.failureMessage || v.reason || 'Payment processing failed. Please try again.'
      );
      const retryUrl = `${f.clientHost}/bookings/${encodeURIComponent(v.bookingCode || '')}`;

      const subject = 'Payment Failed - Action Required';
      const html = renderLayout({
        locale: 'en',
        brandColor: '#dc3545',
        heading: 'Payment Failed',
        footer: `© ${new Date().getFullYear()} Trestay`,
        bodyHtml: `
        <h1>Payment Failed</h1>
        <p>Dear ${buyerName},</p>
        <p>We regret to inform you that your payment could not be processed.</p>
        ${bookingCode ? `<p><strong>Booking Code:</strong> ${bookingCode}</p>` : ''}
        <div style="background-color: #f8d7da; border: 1px solid #f5c6cb; border-radius: 4px; padding: 15px; margin: 20px 0; color: #721c24;"><strong>Error:</strong> ${failureMessage}</div>
        <p><a href="${escapeHtml(retryUrl)}" style="display: inline-block; padding: 12px 30px; background-color: #003580; color: white; text-decoration: none; border-radius: 4px;">Try Again</a></p>`,
      });

      const text = [
        `Dear ${v.buyerName || 'Guest'},`,
        '',
        'Your payment could not be processed.',
        v.bookingCode ? `Booking Code: ${v.bookingCode}` : null,
        `Error: ${v.failureMessage || v.reason || 'Payment processing failed. Please try again.'}`,
        '',
        `Try again: ${retryUrl}`,
      ]
        .filter(Boolean)
        .join('\n');

      return { subject, html, text };
    },
  },
};
