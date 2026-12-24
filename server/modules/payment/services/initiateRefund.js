const { queueRefund } = require('./refund-obligations');

/** Record the requested refund obligation for asynchronous processing. */
async function initiateRefund(transactionId, payload = {}, context = {}) {
  return queueRefund(transactionId, payload, context);
}

module.exports = { initiateRefund };
