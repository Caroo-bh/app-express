const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// --- MIDDLEWARES ---
// Esto permite que tu servidor entienda los datos que envías desde el frontend
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// --- CONEXIÓN CON EL FRONTEND ---

app.use(express.static(path.join(__dirname, '..', 'public')));

// --- RUTAS DE EJEMPLO (API) ---
app.get('/api/test', (req, res) => {
    res.json({ message: "¡Hola Caro! El backend y el frontend están conectados." });
});


// --- INICIO DEL SERVIDOR ---
app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(` SERVIDOR CORRIENDO EN EL PUERTO: ${PORT}`);
    console.log(` URL: http://localhost:${PORT}`);
    console.log(`=========================================`);
});