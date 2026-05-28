
//  npm i express
//   cd backEnd
// node index
//   npm start


const express = require('express');
const cors = require('cors');
const app = express();

// Маршруты
const authRoutes = require('./routes/authRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const patientRoutes = require('./routes/patientRoutes');
const diseaseRoutes = require('./routes/diseaseRoutes');
const { authMiddleware } = require('./middleware/authMiddleware');

const port = 3000;

// Подключаем обработку JSON и CORS
app.use(express.json());
app.use(cors());

// Открытые маршруты (без токена)
app.use('/api/auth', authRoutes);

// Защищённые маршруты (нужен токен)
app.use('/api/doctors', authMiddleware, doctorRoutes);
app.use('/api/patients', authMiddleware, patientRoutes);
app.use('/api/diseases', authMiddleware, diseaseRoutes);

app.listen(port, () => {
    console.log(`Сервер запущен: http://localhost:${port}`);
});
