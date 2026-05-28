const jwt = require('jsonwebtoken');

let secret_word = "ctc_secret_2026";

// Генерация токена (включаем роль)
function tokenGenerate(user) {
    let payload = { id: user.id, email: user.email, role: user.role };
    let option = { expiresIn: '24h' };
    return jwt.sign(payload, secret_word, option);
}

// Проверка токена
function verifyToken(token) {
    return jwt.verify(token, secret_word);
}

module.exports = { tokenGenerate, verifyToken };
