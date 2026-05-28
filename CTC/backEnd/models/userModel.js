const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'users.json');

function readUsers() { return JSON.parse(fs.readFileSync(file, 'utf-8')); }
function writeUsers(items) { fs.writeFileSync(file, JSON.stringify(items, null, 2)); }

module.exports = { readUsers, writeUsers };
