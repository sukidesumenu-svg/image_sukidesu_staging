const fs = require('fs');

// Leer el archivo menu.json
const menuData = JSON.parse(fs.readFileSync('menu.json', 'utf8'));

// Extraer todas las URLs de imágenes (items + config)
const imagenesEnUso = new Set();

// Imágenes de los items
if (menuData.items) {
    menuData.items.forEach(item => {
        if (item.imagen_url) imagenesEnUso.add(item.imagen_url);
    });
}

// Imagen de la promoción (en config)
if (menuData.config && menuData.config.promo_imagen) {
    imagenesEnUso.add(menuData.config.promo_imagen);
}

// Convertir a rutas locales (solo el nombre del archivo)
const archivosLocales = Array.from(imagenesEnUso).map(url => {
    return 'assets/img/' + url.split('/').pop();
});

// Guardar la lista en un archivo de texto
fs.writeFileSync('imagenes_en_uso.txt', archivosLocales.join('\n'));
console.log(`✅ Se encontraron ${archivosLocales.length} imágenes en uso.`);
console.log('📄 Revisa el archivo "imagenes_en_uso.txt"');
