const fs = require('fs');
const path = require('path');

const REPORTS_DIR = path.resolve(__dirname, '..', 'reports');

/** Create the local Keycloak migration-report directory if needed. */
function ensureReportsDir() {
  fs.mkdirSync(REPORTS_DIR, { recursive: true });
}

/** Build a report filename that identifies the migration batch and command. */
function buildReportFileName(commandName, batchId) {
  return `${batchId}-${commandName}.json`;
}

/** Save the command’s JSON report and return the report path. */
function writeReport(commandName, batchId, payload) {
  ensureReportsDir();

  const reportPath = path.join(REPORTS_DIR, buildReportFileName(commandName, batchId));
  fs.writeFileSync(reportPath, JSON.stringify(payload, null, 2));

  return reportPath;
}

/** Read the report for the requested command and batch, returning null when it is missing. */
function readReport(commandName, batchId) {
  const reportPath = path.join(REPORTS_DIR, buildReportFileName(commandName, batchId));
  if (!fs.existsSync(reportPath)) {
    return null;
  }

  return {
    path: reportPath,
    data: JSON.parse(fs.readFileSync(reportPath, 'utf8')),
  };
}

/** List matching report files newest-first by their sortable filenames. */
function listReportFiles(commandName) {
  ensureReportsDir();
  return fs
    .readdirSync(REPORTS_DIR)
    .filter((fileName) => fileName.endsWith(`-${commandName}.json`))
    .sort()
    .reverse();
}

/** Read the most recent report for the command, returning null when none exists. */
function readLatestReport(commandName) {
  const [fileName] = listReportFiles(commandName);
  if (!fileName) {
    return null;
  }

  const reportPath = path.join(REPORTS_DIR, fileName);
  return {
    path: reportPath,
    data: JSON.parse(fs.readFileSync(reportPath, 'utf8')),
  };
}

module.exports = {
  REPORTS_DIR,
  readLatestReport,
  readReport,
  writeReport,
};
