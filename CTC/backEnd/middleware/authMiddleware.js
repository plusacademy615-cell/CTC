const { verifyToken } = require("../libs/token");

// Проверка токена
function authMiddleware(req, res, next) {
    let headers = req.headers['authorization'];
    if (!headers) return res.status(401).json({ message: "Токен не найден" });
    let token = headers.split(" ")[1];
    try {
        req.user = verifyToken(token);
        next();
    } catch (error) {
        res.status(401).json({ message: "Токен недействителен" });
    }
}

// Проверка роли
function roleMiddleware(...allowedRoles) {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: "Доступ запрещён" });
        }
        next();
    };
}

module.exports = { authMiddleware, roleMiddleware };
