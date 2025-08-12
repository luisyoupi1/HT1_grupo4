
const express = require('express');
// const cors = require('cors'); // Si necesitas CORS

const app = express();
// app.use(cors()); // Habilitar CORS si es necesario

// Endpoint de verificación
app.get('/check', (req, res) => {
    res.status(200).send('OK');
});

// Endpoint de información
app.get('/info', (req, res) => {
    res.json({
        Instancia: "Maquina 2 - Api 2",
        Curso: "Seminario de Sistemas 1 A",
        Grupo: "Grupo 4"
    });
});

// Arrancar servidor
const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
