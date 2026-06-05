// ============================================================
// services/scrapingService.js
// Servicio reutilizable para extraer información de HTML.
// Usamos 'cheerio' para buscar etiquetas como si fuera jQuery.
// ============================================================

const cheerio = require('cheerio');

// Función asíncrona para procesar contenido HTML
exports.procesarHtmlEjemplo = async (htmlContent) => {
    try {
        // Cargamos el HTML para poder manipularlo
        const $ = cheerio.load(htmlContent);
        
        // Ejemplo: Extraer el texto de todas las etiquetas <h1>
        const titulo = $('h1').text(); 
        
        console.log(`Título extraído con Cheerio: ${titulo}`);
        
        return `Título procesado con Cheerio: ${titulo}`;
    } catch (error) {
        console.error("Error al procesar HTML", error);
        throw new Error("No se pudo procesar el HTML");
    }
};