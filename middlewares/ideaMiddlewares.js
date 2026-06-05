// ============================================================
// middlewares/ideaMiddlewares.js
// Filtramos que la solicitud llegue completa antes de procesarla.
// ============================================================

// Middleware: validar que todos los campos del formulario estén llenos
exports.validarCampos = (req, res, next) => {
    // Extraemos los campos que vienen del formulario (name en el HTML)
    const { nombre, departamento, idea } = req.body;

    // Si falta alguno, frenamos la ejecución y tiramos el error
    if (!nombre || !departamento || !idea) {
        return res.status(400).send(
            "<h1>Error de validación</h1><p>¡Oye, patudo! Todos los campos del formulario son obligatorios.</p>"
        );
    }

    // Si está todo correcto, llamamos a next() para que el controlador tome la posta
    next();
};