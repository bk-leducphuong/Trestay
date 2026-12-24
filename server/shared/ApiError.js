class ApiError extends Error {
  /**
   * Create an API error carrying the HTTP status, stable error code, message, and optional
   * details.
   */
  constructor(statusCode, code, message, details = {}) {
    super(message);

    this.statusCode = statusCode;
    this.code = code;
    this.details = details;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ApiError;
