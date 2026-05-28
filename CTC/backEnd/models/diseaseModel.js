const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'diseases.json');

function readDiseases() { return JSON.parse(fs.readFileSync(file, 'utf-8')); }
function writeDiseases(items) { fs.writeFileSync(file, JSON.stringify(items, null, 2)); }

module.exports = { readDiseases, writeDiseases };
