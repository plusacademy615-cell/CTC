const express = require('express');
const router = express.Router();
const { roleMiddleware } = require('../middleware/authMiddleware');
const { getAllPatients, getPatientById, createPatient, updatePatient, deletePatient } = require('../controllers/patientController');

// Все роли могут просматривать
router.get('/', getAllPatients);
router.get('/:id', getPatientById);

// Админ, врач, регистратор могут добавлять
router.post('/', roleMiddleware('admin', 'doctor', 'receptionist'), createPatient);

// Админ и врач могут редактировать
router.put('/:id', roleMiddleware('admin', 'doctor'), updatePatient);

// Только админ может удалять
router.delete('/:id', roleMiddleware('admin'), deletePatient);

module.exports = router;
