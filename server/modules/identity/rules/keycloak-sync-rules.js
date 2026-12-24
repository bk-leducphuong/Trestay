/**
 * Pure rules shared by the Keycloak scripts and the reconciliation worker.
 */

const MANAGED_GLOBAL_ROLES = ['user', 'admin', 'support_agent'];

/** Trim and lowercase the email address for consistent identity matching. */
function normalizeEmail(email) {
  return (
    String(email || '')
      .trim()
      .toLowerCase() || null
  );
}

module.exports = {
  MANAGED_GLOBAL_ROLES,
  normalizeEmail,
};
