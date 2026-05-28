const bcrypt = require('bcrypt');

// Хеширование пароля
function hashPassword(password) {
    return bcrypt.hashSync(password, 10);
}

// Сравнение пароля с хешем
function isMatchPassword(password, hashedPassword) {
    return bcrypt.compareSync(password, hashedPassword);
}

module.exports = { hashPassword, isMatchPassword };
