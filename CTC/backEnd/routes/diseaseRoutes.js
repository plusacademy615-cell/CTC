const express = require('express');
const router = express.Router();
const { roleMiddleware } = require('../middleware/authMiddleware');
const { getAllDiseases, getDiseaseById, createDisease, updateDisease, deleteDisease } = require('../controllers/diseaseController');

// Админ и врач могут просматривать
router.get('/', roleMiddleware('admin', 'doctor'), getAllDiseases);
router.get('/:id', roleMiddleware('admin', 'doctor'), getDiseaseById);

// Админ и врач могут добавлять
router.post('/', roleMiddleware('admin', 'doctor'), createDisease);

// Админ и врач могут редактировать
router.put('/:id', roleMiddleware('admin', 'doctor'), updateDisease);

// Только админ может удалять
router.delete('/:id', roleMiddleware('admin'), deleteDisease);

module.exports = router;
