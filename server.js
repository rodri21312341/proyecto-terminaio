// ============================================================
// server.js
// Punto de entrada del servidor fusionado con la lógica de 
// MacacoSolutions y la estructura modular solicitada.
// ============================================================

const express = require('express');
const cookieParser = require('cookie-parser');
const ideaRoutes = require('./routes/ideaRoutes'); // Importamos rutas modulares
const app = express();
const PORT = 3000;

// Middleware globales
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static('public')); // Servir archivos estáticos (HTML, CSS, imágenes)

// Array para guardar ideas (mantenemos tu lógica)
const listaIdeas = [];

// --- RUTA DE LOGIN ---
app.post('/login', (req, res) => {
    const { usuario, clave } = req.body;
    if (usuario === 'admin' && clave === '1234') {
        res.cookie('usuarioLogueado', 'admin', { maxAge: 300000, httpOnly: true });
        res.send('<h1>¡Login Exitoso!</h1><a href="/perfil">Ir al Perfil</a>');
    } else {
        res.status(401).send('<h1>Error</h1><p>Mal ahí, revisa los datos.</p><a href="/">Volver</a>');
    }
});

// --- PERFIL ---
app.get('/perfil', (req, res) => {
    const user = req.cookies.usuarioLogueado;
    if (user) {
        res.send(`<h1>Wena ${user}, estás adentro</h1><a href="/logout">Cerrar sesión</a>`);
    } else {
        res.status(403).send('<h1>¡Acceso Restringido!</h1><p>Debes iniciar sesión para ver esta página.</p><a href="/">Volver al inicio</a>');
    }
});

// --- LOGOUT ---
app.get('/logout', (req, res) => {
    res.clearCookie('usuarioLogueado');
    res.redirect('/');
});

// --- RUTA PARA VER LAS IDEAS REGISTRADAS ---
app.get('/ideas', (req, res) => {
    let html = `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Ideas Registradas</title><link rel="stylesheet" href="style.css"></head><body>
    <header class="header-principal"><h2>MacacoSolutions - Panel de Ideas</h2></header>
    <main class="contenedor-principal"><h2>💡 Propuestas de los Socios</h2><hr style="margin-bottom: 20px;">`;
    
    if (listaIdeas.length === 0) html += `<p>Todavía no hay ninguna idea registrada.</p>`;
    else {
        listaIdeas.forEach(item => {
            html += `<div style="background: #f9f9f9; padding: 15px; margin-bottom: 15px; border-left: 5px solid #32cc25; border-radius: 4px;">
                <h3 style="color: #2c3e50;">🙋‍♂️ Autor: ${item.nombre}</h3>
                <p><strong>🏢 Depto:</strong> ${item.departamento}</p>
                <p><strong>📝 Idea:</strong> ${item.idea}</p>
            </div>`;
        });
    }
    html += `<br><a href="/" style="display:inline-block; padding:10px 15px; background:#32cc25; color:#fff; text-decoration:none; border-radius:4px; font-weight:bold;">Volver al Inicio</a></main></body></html>`;
    res.send(html);
});

// --- CONEXIÓN DE RUTAS MODULARES ---
// Nota: Tu formulario debe apuntar ahora a /api/registrar-idea
app.use('/api', ideaRoutes);

// --- MANEJADOR DE ERROR 404 (Debe ir al final) ---
app.use((req, res) => {
    console.log(`Ruta no encontrada: ${req.method} ${req.url}`);
    res.status(404).sendFile(__dirname + '/public/404.html');
});

app.listen(PORT, () => {
    console.log("Unidad 3 - Programación Web - Backend");
    console.log(`Servidor en http://localhost:${PORT}`);
});