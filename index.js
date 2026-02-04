import express from 'express';
import dotenv from 'dotenv';

const app = express();
app.use(express.json());
dotenv.config();

// Configuración de sistema segura
const SYSTEM_CONFIG = {
    darkMode: true,
    user: process.env.USER,
    // Añadimos una verificación básica de credenciales
    checkCredentials: (inputUser, inputPassword) => 
        inputUser === process.env.USER && 
        inputPassword === process.env.PASSWORD
};

// Ruta para obtener configuración del sistema
app.get('/system-config', (req, res) => {
    // Devuelve configuración segura
    res.json({ 
        darkMode: SYSTEM_CONFIG.darkMode,
        user: SYSTEM_CONFIG.user
    });
});

// Ruta de autenticación
app.post('/login', (req, res) => {
    const { user, password } = req.body;

    if (SYSTEM_CONFIG.checkCredentials(user, password)) {
        res.json({ 
            success: true, 
            darkMode: SYSTEM_CONFIG.darkMode,
            message: 'Autenticación exitosa' 
        });
    } else {
        res.status(401).json({ 
            success: false, 
            message: 'Credenciales incorrectas' 
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
