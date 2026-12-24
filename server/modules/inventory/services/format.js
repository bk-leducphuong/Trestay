/** Convert a database numeric value to a finite number for the inventory response. */
function num(value) {
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

/** Round a numeric amount to two decimal places. */
function round2(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

module.exports = { num, round2 };
