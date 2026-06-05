// ============================================================
// controllers/ideaController.js
// Lógica para procesar las ideas de MacacoSolutions
// ============================================================

exports.registrarIdea = (req, res) => {
    // Extraemos los datos que vienen del formulario en tu index.html
    const { nombre, departamento, idea } = req.body;

    // Validación de Negocio: Si es Informática, nos ponemos exigentes
    if (departamento === 'Informática' && idea.length < 20) {
        return res.status(400).send(`
            <h1>¡Puta la wea, ${nombre}!</h1>
            <p>En el departamento de Informática no aceptamos ideas a la rápida. 
            Te falta detalle, descríbela mejor (mínimo 20 caracteres).</p>
            <a href="/">Volver a intentar</a>
        `);
    }

    // Seguridad: Creamos la cookie de sesión como pidió el profe
    res.cookie('tokenSesion', 'ST-777', { maxAge: 600000, httpOnly: true });

    // Respuesta personalizada para MacacoSolutions
    res.send(`
        <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
            <h1>¡Excelente trabajo, ${nombre}!</h1>
            <p>Tu propuesta para el departamento de <strong>${departamento}</strong> ha sido capturada por el equipo de MacacoSolutions.</p>
            <p>Nos encargaremos de analizarla para que no quede "a la punta del cerro".</p>
            <a href="/">Volver al inicio</a>
        </div>
    `);
};