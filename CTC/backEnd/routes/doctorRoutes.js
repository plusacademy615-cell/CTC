const express = require('express');
const router = express.Router();
const { roleMiddleware } = require('../middleware/authMiddleware');
const { getAllDoctors, getDoctorById, createDoctor, updateDoctor, deleteDoctor } = require('../controllers/doctorController');

// Все роли могут просматривать
router.get('/', getAllDoctors);
router.get('/:id', getDoctorById);

// Только админ может изменять
router.post('/', roleMiddleware('admin'), createDoctor);
router.put('/:id', roleMiddleware('admin'), updateDoctor);
router.delete('/:id', roleMiddleware('admin'), deleteDoctor);

module.exports = router;
