/* Archivo: backend/db.js */
const mysql = require('mysql2');

// Configuración de conexión a XAMPP
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',           // Usuario por defecto de XAMPP
    password: '',           // XAMPP trae la contraseña vacía por defecto
    database: 'guevarabd_2026' // El nombre exacto de tu base de datos
});

connection.connect((err) => {
    if (err) {
        console.error('❌ Error conectando a la base de datos:', err);
        return;
    }
    console.log('✅ Conectado exitosamente a la base de datos MySQL');
});

module.exports = connection;