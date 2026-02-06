const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'db.json');

// Read database
function readDB() {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    return { users: [], departments: [], tickets: [], comments: [] };
  }
}

// Write database
function writeDB(data) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing database:', error);
    return false;
  }
}

// Get all data
function getDB() {
  return readDB();
}

// Update specific section
function updateDB(section, data) {
  const db = readDB();
  db[section] = data;
  writeDB(db);
}

// Add item to section
function addItemToDB(section, item) {
  const db = readDB();
  if (!db[section]) db[section] = [];
  db[section].push(item);
  writeDB(db);
  return item;
}

module.exports = {
  readDB,
  writeDB,
  getDB,
  updateDB,
  addItemToDB
};
