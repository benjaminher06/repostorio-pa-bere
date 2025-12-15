/* Archivo: backend/server.js (VERSIÓN FINAL COMPLETA) */
const express = require('express');
const cors = require('cors');
const db = require('./db'); // Asegúrate de tener el archivo db.js creado

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

/* ===================================================
   SECCIÓN 1: AUTENTICACIÓN (LOGIN Y REGISTRO)
=================================================== */

// REGISTRAR USUARIO
app.post('/usuarios', (req, res) => {
    const { nombre, apellido, correo, dni, password, rol, division } = req.body;

    // Convertimos 'alumnado' (del frontend) a 'alumno' (de la base de datos)
    let rol_para_guardar = (rol === "alumnado") ? "alumno" : (rol || "alumno");

    const sql = `INSERT INTO usuarios 
        (nombre, apellido, correo, dni, password, rol_sistema, division, estado)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

    db.query(sql, [
        nombre, apellido, correo, dni, password, rol_para_guardar, division, "Activo"
    ], (err, result) => {
        if (err) return res.status(500).json({ error: "Error al registrar: " + err.sqlMessage });
        res.status(200).json({ message: "Usuario registrado correctamente", id: result.insertId });
    });
});

// LOGIN DE USUARIO
app.post('/login', (req, res) => {
    const { correo, password } = req.body;
    
    const sql = "SELECT * FROM usuarios WHERE correo = ? AND password = ?";
    
    db.query(sql, [correo, password], (err, results) => {
        if(err) return res.status(500).json({ error: err.message });
        
        if(results.length === 0) {
            return res.status(401).json({ error: "Correo o contraseña incorrectos" });
        }

        const usuario = results[0];

        if(usuario.estado !== "Activo") {
            return res.status(403).json({ error: "Usuario no activado aún" });
        }

        res.status(200).json({ usuario });
    });
});

/* ===================================================
   SECCIÓN 2: ADMINISTRACIÓN (GESTIÓN DE USUARIOS)
=================================================== */

// OBTENER TODOS LOS USUARIOS (Para la tabla del Admin)
app.get('/usuarios', (req, res) => {
    const sql = "SELECT id, nombre, apellido, dni, correo, rol_sistema, estado FROM usuarios";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: "Error al obtener usuarios" });
        res.status(200).json(results);
    });
});

// CAMBIAR ROL DE USUARIO (NUEVA FUNCIÓN)
app.put('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const { rol } = req.body; // Recibe 'admin', 'alumno' o 'profesor'

    const sql = "UPDATE usuarios SET rol_sistema = ? WHERE id = ?";
    
    db.query(sql, [rol, id], (err, result) => {
        if (err) {
            console.error("Error al actualizar rol:", err);
            return res.status(500).json({ error: "Error al actualizar el rol" });
        }
        res.status(200).json({ message: "Rol actualizado correctamente" });
    });
});

// ELIMINAR USUARIO
app.delete('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM usuarios WHERE id = ?";
    
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: "Error al eliminar" });
        res.status(200).json({ message: "Usuario eliminado" });
    });
});

/* ===================================================
   SECCIÓN 3: ACADÉMICA (NOTAS Y MATERIAS)
=================================================== */

// OBTENER LISTA DE ALUMNOS (Para que el profesor seleccione)
app.get('/alumnos', (req, res) => {
    const sql = "SELECT id, nombre, apellido, division FROM usuarios WHERE rol_sistema = 'alumno'";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: "Error al obtener alumnos" });
        res.status(200).json(results);
    });
});

// OBTENER MATERIAS DISPONIBLES
app.get('/materias', (req, res) => {
    const sql = "SELECT * FROM materias";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: "Error al obtener materias" });
        res.status(200).json(results);
    });
});

// CARGAR UNA NOTA (Profesor -> Base de Datos)
app.post('/notas', (req, res) => {
    const { id_usuario, id_materia, tipo_nota, nota } = req.body;
    
    const sql = `INSERT INTO notas (id_usuario, id_materia, tipo_nota, nota) VALUES (?, ?, ?, ?)`;

    db.query(sql, [id_usuario, id_materia, tipo_nota, nota], (err, result) => {
        if (err) return res.status(500).json({ error: "Error al cargar la nota" });
        res.status(200).json({ message: "Nota cargada correctamente" });
    });
});

// OBTENER BOLETÍN DE NOTAS (Para mostrar al Alumno)
app.get('/notas/:id_usuario', (req, res) => {
    const id_usuario = req.params.id_usuario;
    const sql = `
        SELECT n.*, m.nombre AS materia
        FROM notas n
        JOIN materias m ON n.id_materia = m.id
        WHERE n.id_usuario = ?
        ORDER BY m.nombre, n.fecha
    `;
    db.query(sql, [id_usuario], (err, results) => {
        if (err) return res.status(500).json({ error: "Error al obtener las notas" });
        res.status(200).json(results);
    });
});

// INICIAR EL SERVIDOR
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));