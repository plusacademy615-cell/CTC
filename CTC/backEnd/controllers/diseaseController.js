const { readDiseases, writeDiseases } = require('../models/diseaseModel');
const { readPatients } = require('../models/patientModel');

// Получить все диагнозы (с именем пациента)
function getAllDiseases(req, res) {
    try {
        const diseases = readDiseases();
        const patients = readPatients();
        const result = diseases.map(d => {
            const pat = patients.find(p => p.id == d.patient_id);
            return { ...d, patient_name: pat ? pat.full_name : "Не найден" };
        });
        res.status(200).json({ data: result });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

// Получить один диагноз
function getDiseaseById(req, res) {
    try {
        const diseases = readDiseases();
        const disease = diseases.find(d => d.id == req.params.id);
        if (!disease) return res.status(404).json({ message: "Диагноз не найден" });
        res.status(200).json({ data: disease });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

// Добавить диагноз
function createDisease(req, res) {
    try {
        const { icd_code, title, description, severity, patient_id } = req.body;
        if (!icd_code || !title || !severity || !patient_id) {
            return res.status(400).json({ message: "ICD код, название, тяжесть и пациент обязательны" });
        }
        const diseases = readDiseases();
        const newDisease = {
            id: Date.now(), icd_code, title, description: description || "",
            severity, date_diagnosed: new Date().toLocaleDateString('en-GB'), patient_id: Number(patient_id)
        };
        diseases.push(newDisease);
        writeDiseases(diseases);
        res.status(201).json({ message: "Диагноз добавлен", data: newDisease });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

// Обновить диагноз
function updateDisease(req, res) {
    try {
        const diseases = readDiseases();
        const index = diseases.findIndex(d => d.id == req.params.id);
        if (index === -1) return res.status(404).json({ message: "Диагноз не найден" });

        const { icd_code, title, description, severity, patient_id } = req.body;
        diseases[index] = {
            ...diseases[index],
            icd_code: icd_code || diseases[index].icd_code,
            title: title || diseases[index].title,
            description: description || diseases[index].description,
            severity: severity || diseases[index].severity,
            patient_id: patient_id ? Number(patient_id) : diseases[index].patient_id
        };
        writeDiseases(diseases);
        res.status(200).json({ message: "Диагноз обновлён", data: diseases[index] });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

// Удалить диагноз
function deleteDisease(req, res) {
    try {
        let diseases = readDiseases();
        if (!diseases.find(d => d.id == req.params.id)) {
            return res.status(404).json({ message: "Диагноз не найден" });
        }
        diseases = diseases.filter(d => d.id != req.params.id);
        writeDiseases(diseases);
        res.status(200).json({ message: "Диагноз удалён" });
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

module.exports = { getAllDiseases, getDiseaseById, createDisease, updateDisease, deleteDisease };
