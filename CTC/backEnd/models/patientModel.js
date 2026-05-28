const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'patients.json');

function readPatients() { return JSON.parse(fs.readFileSync(file, 'utf-8')); }
function writePatients(items) { fs.writeFileSync(file, JSON.stringify(items, null, 2)); }

module.exports = { readPatients, writePatients };
