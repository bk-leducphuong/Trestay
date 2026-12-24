/** Invalid local notification facts cannot be rendered into an intent. */
class PermanentEventError extends Error {
  /** Initialize name, code, details for the errors. */
  constructor(message, details = {}) {
    super(message);
    this.name = 'PermanentEventError';
    this.code = 'PERMANENT_EVENT_ERROR';
    this.details = details;
  }
}

module.exports = { PermanentEventError };
