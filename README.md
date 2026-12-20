# Mesa

Diario de alimentación de cuatro comidas para GitHub Pages. El sitio estático se sirve desde la raíz de main. No necesita claves ni servidor propio.

Los registros se guardan en el almacenamiento local del navegador. Usá un único acceso en el iPhone y descargá copias JSON desde Ajustes antes de borrar datos. Para migrar desde la edición anterior, exportá los CSV desde Historial mes a mes e importalos en Ajustes. Los CSV conservan los totales redondeados. No subas copias con información personal al repositorio.

La búsqueda incluye 8.422 fichas de USDA National Nutrient Database adaptadas del [archivo SQLite](https://github.com/alyssaq/usda-sqlite), con términos en español y descripciones originales en inglés. Las recetas y los platos genéricos son aproximaciones. Las fichas comerciales se consultan en [Open Food Facts](https://world.openfoodfacts.org/) bajo ODbL usando el código del envase.

La cámara usa CLIP mediante Transformers.js. Descarga el modelo de Hugging Face y código de jsDelivr. Requiere conexión, espacio y memoria. La clasificación local solo propone opciones. Confirmá preparación y peso, especialmente si hay líquido, salsas o almíbar. La búsqueda manual funciona mientras carga.

Para desarrollar, instalá las dependencias con pnpm install, ejecutá node test.mjs y pnpm run build. Publicá también el archivo mesa.js generado.
