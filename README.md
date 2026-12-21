# Mesa

Diario de alimentación de cuatro comidas para GitHub Pages. El sitio estático se sirve desde la raíz de main. No necesita claves ni servidor propio.

Los registros se guardan en el almacenamiento local del navegador. Usá un único acceso en el iPhone y descargá copias JSON desde Ajustes antes de borrar datos. Para migrar desde la edición anterior, exportá los CSV desde Historial mes a mes e importalos en Ajustes. Los CSV conservan los totales redondeados. No subas copias con información personal al repositorio.

La búsqueda incluye 8.422 fichas de USDA National Nutrient Database adaptadas del [archivo SQLite](https://github.com/alyssaq/usda-sqlite), con términos en español y descripciones originales en inglés. Las recetas y los platos genéricos son aproximaciones. Las fichas comerciales se consultan en [Open Food Facts](https://world.openfoodfacts.org/) bajo ODbL usando el código del envase.

La cámara usa CLIP mediante Transformers.js. Descarga el modelo de Hugging Face y código de jsDelivr. Requiere conexión, espacio y memoria. La clasificación local solo propone opciones. Confirmá preparación y peso, especialmente si hay líquido, salsas o almíbar. La búsqueda manual funciona mientras carga.

Para desarrollar, instalá las dependencias con pnpm install, ejecutá node test.mjs y pnpm run build. Publicá también el archivo mesa.js generado.

## Chat de Mesa

Abrí «Contale a Mesa qué comiste». Escribí una comida por mensaje, por ejemplo «Ayer a las 17:30 merendé 150 g de duraznos en almíbar y una banana». Sin fecha se usa hoy. Podés indicar día/mes/año y hora de 24 horas. Se guarda la hora si se informó. Los mensajes del chat no se conservan. Los alimentos se registran en el diario y se pueden editar. Deshacer revierte el último mensaje guardado en esta sesión si sus registros siguen intactos.

Los nombres habituales, unidades y cantidades se resuelven mediante reglas locales. Con alimentos no reconocidos, «Buscar con IA local» descarga el modelo multilingüe Xenova/paraphrase-multilingual-MiniLM-L12-v2 y compara el texto con alimentos frecuentes y recetas. La primera descarga puede ser grande. La IA solo propone coincidencias que elegís vos. Los cálculos siempre provienen del catálogo o las etiquetas. No es un chat de propósito general.

Las porciones se estiman. Por ejemplo, huevo cocido 50 g, banana 120 g, tostada integral 30 g. Se asume arroz cocido, pollo cocido y almíbar liviano salvo que especifiques otra variante. Usá una balanza o la etiqueta para mayor precisión. Verificá la respuesta del chat y corregí desde el diario si hace falta.

## Batidos y etiquetas

Podés escribir «Hoy tomé un scoop de proteína con 200 ml de leche de 52 g de proteína por litro». Mesa calcula la parte de la leche (10,4 g), pregunta por la comida y solicita la proteína por scoop. Podés indicar ese valor en el mensaje o reutilizar el último valor desde el chat. Se puede cambiar en Ajustes. Un scoop es una porción de polvo. Los gramos de proteína son los que declara el envase para esa cantidad. No se deducen las calorías ni otros nutrientes de la proteína sola. No requiere un servicio de IA externo.

## IA gratuita opcional

El chat interpreta primero los alimentos conocidos y cantidades por unidad de forma local. Para ampliar la interpretación, abrí «Conectar IA gratis» en el chat y autorizá OpenRouter en la misma pestaña. Solo los mensajes nuevos que requieren ayuda se envían a OpenRouter y al proveedor elegido por el enrutador gratuito. Evitá incluir datos sensibles. La autorización usa PKCE. La clave permanece en memoria hasta desconectar o recargar y se puede revocar en OpenRouter.

El único modelo solicitado es openrouter/free. El límite diario y la disponibilidad dependen del servicio. Al fallar, Mesa continúa localmente. El modelo interpreta los alimentos y cantidades, el catálogo de Mesa calcula los nutrientes. Revisá el registro y deshacelo si la interpretación es incorrecta.

Para probar el chat instalá jsdom en el entorno de pruebas y ejecutá node test-chat.cjs, node test-shake.cjs y node test-router.cjs. Este último simula las respuestas externas.

## Gemini con Firebase AI Logic

En el chat, elegí Conectar Gemini gratis. Usá únicamente un proyecto Firebase Spark sin facturación vinculada. Activá Gemini Developer API desde AI Logic y registrá una app web. Registrá la app web en Seguridad → App Check con Fraud Defense (reCAPTCHA Enterprise), usando una clave de sitio web basada en puntuación y autorizada para el dominio de GitHub Pages. Pegá firebaseConfig y esa clave de sitio pública directamente en el panel de Mesa. App Check obtiene una verificación antes de cada consulta y reutiliza el token mientras sigue vigente; no hay que desactivar el cumplimiento obligatorio. No uses una clave de Gemini ni subas credenciales a GitHub. La prueba de conexión consume una solicitud y no crea entradas en el diario.

Cuando está conectado, Gemini 3.5 Flash-Lite recibe los mensajes de comida y las aclaraciones para interpretar porciones, alimentos y etiquetas. No se adjunta el historial del diario. Las respuestas se validan en el navegador. Si falta una referencia local se puede aceptar o descartar la estimación del modelo. Si falla Google se ofrece el modo local sin saltar a otro proveedor. Desconectar quita la configuración del navegador. La gratuidad depende del plan Spark y de los límites de Google. No vincules una cuenta de facturación.

Para probar el SDK con respuestas HTTP simuladas usá node test-gemini.cjs con jsdom instalado.
