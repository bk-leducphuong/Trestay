'use strict';

/** Inspect the current schema to check whether a table already exists. */
async function tableExists(queryInterface, tableName) {
  const tables = await queryInterface.showAllTables();
  return tables.some((table) => {
    if (typeof table === 'string') {
      return table === tableName;
    }
    return table.tableName === tableName || table.name === tableName;
  });
}

/** Inspect an existing table to check whether the named index already exists. */
async function indexExists(queryInterface, tableName, indexName) {
  if (!(await tableExists(queryInterface, tableName))) {
    return false;
  }
  const indexes = await queryInterface.showIndex(tableName);
  return indexes.some((index) => index.name === indexName);
}

/** Inspect an existing table to check whether the named column already exists. */
async function columnExists(queryInterface, tableName, columnName) {
  if (!(await tableExists(queryInterface, tableName))) {
    return false;
  }
  const columns = await queryInterface.describeTable(tableName);
  return Object.prototype.hasOwnProperty.call(columns, columnName);
}

/** Create the table only when it does not already exist, allowing safe migration replays. */
async function createTableIfMissing(queryInterface, tableName, definition) {
  if (!(await tableExists(queryInterface, tableName))) {
    await queryInterface.createTable(tableName, definition);
  }
}

/** Add the column only when it does not already exist. */
async function addColumnIfMissing(queryInterface, tableName, columnName, definition) {
  if (!(await columnExists(queryInterface, tableName, columnName))) {
    await queryInterface.addColumn(tableName, columnName, definition);
  }
}

/** Add the index only when it does not already exist. */
async function addIndexIfMissing(queryInterface, tableName, fields, options) {
  if (!(await indexExists(queryInterface, tableName, options.name))) {
    await queryInterface.addIndex(tableName, fields, options);
  }
}

/** Remove the index only when it exists on the table. */
async function dropIndexIfExists(queryInterface, tableName, indexName) {
  if (await indexExists(queryInterface, tableName, indexName)) {
    await queryInterface.removeIndex(tableName, indexName);
  }
}

module.exports = {
  addColumnIfMissing,
  addIndexIfMissing,
  columnExists,
  createTableIfMissing,
  dropIndexIfExists,
  indexExists,
  tableExists,
};
