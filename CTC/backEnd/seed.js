// Запустите один раз: node seed.js
const bcrypt = require('bcrypt');
const fs = require('fs');

const users = [
    { id: 1, fullname: "Admin Bexruz", 
    email: "admin@ctc.uz", 
    password: bcrypt.hashSync("admin123", 10), 
    role: "admin" 
    },

    { id: 2, fullname: "Dr. Salimov Nodir", 
    email: "doctor@ctc.uz", 
    password: bcrypt.hashSync("doctor123", 10), 
    role: "doctor" 
    },

    { id: 3, fullname: "Registrator Gulnora", 
    email: "reception@ctc.uz", 
    password: bcrypt.hashSync("reception123", 10), 
    role: "receptionist" 
    }
];

fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
console.log("Пользователи созданы:");
console.log("Admin:        admin@ctc.uz / admin123");
console.log("Doctor:       doctor@ctc.uz / doctor123");
console.log("Receptionist: reception@ctc.uz / reception123");
