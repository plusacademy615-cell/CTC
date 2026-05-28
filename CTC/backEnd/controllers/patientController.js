const { readPatients, writePatients } = require('../models/patientModel');
const { readDoctors } = require('../models/doctorModel');
const { readDiseases } = require('../models/diseaseModel');

// Получить всех пациентов (с именем врача)
function getAllPatients(req, res) {
    try {
        const patients = readPatients();
        const doctors = readDoctors();
        const result = patients.map(p => {
            const doc = doctors.find(d => d.id == p.doctor_id);
            return { ...p, doctor_name: doc ? doc.full_name : "Не назначен" };
        });
        res.status(200).json({ data: result });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

// Получить одного пациента (с врачом и диагнозами)
function getPatientById(req, res) {
    try {
        const patients = readPatients();
        const patient = patients.find(p => p.id == req.params.id);
        if (!patient) return res.status(404).json({ message: "Пациент не найден" });

        const doctors = readDoctors();
        const doctor = doctors.find(d => d.id == patient.doctor_id);
        const diseases = readDiseases();
        const patientDiseases = diseases.filter(dis => dis.patient_id == patient.id);

        res.status(200).json({
            data: { ...patient, doctor: doctor || null, diseases: patientDiseases }
        });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

// Добавить пациента
function createPatient(req, res) {
    try {
        const { full_name, phone, email, date_of_birth, gender, address, doctor_id } = req.body;
        if (!full_name || !phone || !doctor_id) {
            return res.status(400).json({ message: "Имя, телефон и врач обязательны" });
        }
        const patients = readPatients();
        const newPatient = {
            id: Date.now(), full_name, phone, email: email || "",
            date_of_birth: date_of_birth || "", gender: gender || "",
            address: address || "", doctor_id: Number(doctor_id)
        };
        patients.push(newPatient);
        writePatients(patients);
        res.status(201).json({ message: "Пациент добавлен", data: newPatient });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

// Обновить пациента
function updatePatient(req, res) {
    try {
        const patients = readPatients();
        const index = patients.findIndex(p => p.id == req.params.id);
        if (index === -1) return res.status(404).json({ message: "Пациент не найден" });

        const { full_name, phone, email, date_of_birth, gender, address, doctor_id } = req.body;
        patients[index] = {
            ...patients[index],
            full_name: full_name || patients[index].full_name,
            phone: phone || patients[index].phone,
            email: email || patients[index].email,
            date_of_birth: date_of_birth || patients[index].date_of_birth,
            gender: gender || patients[index].gender,
            address: address || patients[index].address,
            doctor_id: doctor_id ? Number(doctor_id) : patients[index].doctor_id
        };
        writePatients(patients);
        res.status(200).json({ message: "Пациент обновлён", data: patients[index] });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

// Удалить пациента
function deletePatient(req, res) {
    try {
        let patients = readPatients();
        if (!patients.find(p => p.id == req.params.id)) {
            return res.status(404).json({ message: "Пациент не найден" });
        }
        patients = patients.filter(p => p.id != req.params.id);
        writePatients(patients);
        res.status(200).json({ message: "Пациент удалён" });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

module.exports = { getAllPatients, getPatientById, createPatient, updatePatient, deletePatient };
