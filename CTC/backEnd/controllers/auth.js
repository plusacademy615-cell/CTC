const { readUsers, writeUsers } = require('../models/userModel');
const { hashPassword, isMatchPassword } = require('../libs/authHelper');
const { tokenGenerate } = require('../libs/token');

// Регистрация нового пользователя
function register(req, res) {
    try {
        const { fullname, email, password, role } = req.body;
        const users = readUsers();

        if (!fullname || !email || !password) {
            return res.status(400).json({ message: "Заполните все поля" });
        }

        if (users.find(u => u.email == email)) {
            return res.status(409).json({ message: "Этот email уже существует" });
        }

        let newUser = {
            id: Date.now(),
            fullname,
            email,
            password: hashPassword(password),
            role: role || "receptionist"
        };

        users.push(newUser);
        writeUsers(users);
        res.status(201).json({ message: "Пользователь создан" });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

// Вход в систему
function login(req, res) {
    try {
        const { email, password } = req.body;
        const users = readUsers();

        if (!email || !password) {
            return res.status(400).json({ message: "Введите email и пароль" });
        }

        let user = users.find(u => u.email == email);
        if (!user) return res.status(400).json({ message: "Email не найден" });

        if (!isMatchPassword(password, user.password)) {
            return res.status(400).json({ message: "Неверный пароль" });
        }

        let token = tokenGenerate(user);
        res.status(200).json({
            token,
            user: { id: user.id, fullname: user.fullname, email: user.email, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

// Получение профиля текущего пользователя
function getProfile(req, res) {
    try {
        const users = readUsers();
        let user = users.find(u => u.id == req.user.id);
        if (!user) return res.status(404).json({ message: "Пользователь не найден" });
        res.status(200).json({
            data: { id: user.id, fullname: user.fullname, email: user.email, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

module.exports = { register, login, getProfile };
