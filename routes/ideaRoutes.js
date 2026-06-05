// ============================================================
// routes/ideaRoutes.js
// Aquí definimos las rutas. Conectamos el middleware con el 
// controlador para que el flujo sea seguro y lógico.
// ============================================================

const express = require('express');
const router = express.Router();
const ideaController = require('../controllers/ideaController');
const ideaMiddlewares = require('../middlewares/ideaMiddlewares');

// Ruta POST: primero pasa por el filtro del middleware, 
// y si todo está en orden, registra la idea.
router.post('/registrar-idea', ideaMiddlewares.validarCampos, ideaController.registrarIdea);

module.exports = router;