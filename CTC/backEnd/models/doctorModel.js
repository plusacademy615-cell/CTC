const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'doctors.json');

function readDoctors() { return JSON.parse(fs.readFileSync(file, 'utf-8')); }
function writeDoctors(items) { fs.writeFileSync(file, JSON.stringify(items, null, 2)); }

module.exports = { readDoctors, writeDoctors };
