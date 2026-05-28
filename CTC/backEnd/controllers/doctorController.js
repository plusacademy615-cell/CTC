const { readDoctors, writeDoctors } = require('../models/doctorModel');
const { readPatients } = require('../models/patientModel');

// Получить всех врачей
function getAllDoctors(req, res) {
    try {
        res.status(200).json({ data: readDoctors() });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

// Получить одного врача с его пациентами
function getDoctorById(req, res) {
    try {
        const doctors = readDoctors();
        const doctor = doctors.find(d => d.id == req.params.id);
        if (!doctor) return res.status(404).json({ message: "Врач не найден" });

        // Находим всех пациентов этого врача
        const patients = readPatients();
        const doctorPatients = patients.filter(p => p.doctor_id == doctor.id);

        res.status(200).json({ data: { ...doctor, patients: doctorPatients } });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

// Добавить нового врача
function createDoctor(req, res) {
    try {
        const { full_name, phone, email, specialty, department } = req.body;
        if (!full_name || !phone || !specialty || !department) {
            return res.status(400).json({ message: "Заполните все поля" });
        }
        const doctors = readDoctors();
        const newDoctor = { id: Date.now(), full_name, phone, email: email || "", specialty, department };
        doctors.push(newDoctor);
        writeDoctors(doctors);
        res.status(201).json({ message: "Врач добавлен", data: newDoctor });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

// Обновить данные врача
function updateDoctor(req, res) {
    try {
        const doctors = readDoctors();
        const index = doctors.findIndex(d => d.id == req.params.id);
        if (index === -1) return res.status(404).json({ message: "Врач не найден" });

        const { full_name, phone, email, specialty, department } = req.body;
        doctors[index] = {
            ...doctors[index],
            full_name: full_name || doctors[index].full_name,
            phone: phone || doctors[index].phone,
            email: email || doctors[index].email,
            specialty: specialty || doctors[index].specialty,
            department: department || doctors[index].department
        };
        writeDoctors(doctors);
        res.status(200).json({ message: "Врач обновлён", data: doctors[index] });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

// Удалить врача
function deleteDoctor(req, res) {
    try {
        let doctors = readDoctors();
        if (!doctors.find(d => d.id == req.params.id)) {
            return res.status(404).json({ message: "Врач не найден" });
        }
        doctors = doctors.filter(d => d.id != req.params.id);
        writeDoctors(doctors);
        res.status(200).json({ message: "Врач удалён" });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

module.exports = { getAllDoctors, getDoctorById, createDoctor, updateDoctor, deleteDoctor };
