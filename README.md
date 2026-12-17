# Business Management Mastery · Juan

Sistema de estudio para el examen de **Units 1.5 & 1.6 del 18 de diciembre de 2026**. Interfaz y explicaciones en español; vocabulario, preguntas y respuestas modelo en inglés.

## Abrir y estudiar

Abre **Estudiar.html** en un navegador de escritorio. Es un archivo autónomo: puedes compartir solamente ese archivo y funciona sin conexión ni instalación. En un teléfono, utiliza la página de GitHub Pages en un navegador; las vistas previas de archivos de algunas apps no ejecutan JavaScript.

**Guia-completa-imprimible.html** contiene todas las lecciones, tarjetas, preguntas, casos, simulacros y respuestas para leer o imprimir a PDF desde el navegador.

## Contenido

- Business Battle: partidas de 60 segundos, puntos, combos, rachas y récord local para retarse por turnos en el mismo dispositivo.
- Rangos Fundador → Emprendedor → Estratega → CEO, con XP basados en dominio actual.
- Seis lecciones que cubren los seis objetivos comunicados por el profesor.
- Ruta de seis misiones con indicadores de dominio basados en preguntas y una meta de 80%; ninguna lección está bloqueada.
- 42 tarjetas con cola de repaso.
- 24 preguntas con explicaciones, diagnóstico de 12, práctica adaptativa y cuaderno de errores.
- Cuatro casos ficticios con respuestas modelo y criterios de autoevaluación.
- Dos simulacros de 30 puntos con temporizador de 40 minutos y corrección orientativa.
- Plan de 150 minutos, plan de emergencia de 45 y repaso final de 15.
- Respuestas escritas y progreso local; exportación e importación de respaldos JSON.

La práctica adaptativa prioriza las preguntas falladas, después las nuevas y finalmente las acertadas. Los errores salen del cuaderno al acertarse de nuevo. Los indicadores de dominio usan el último intento, no una predicción de la nota.

## Alcance académico

El temario procede del aviso del profesor reenviado a Isaac el 17 de diciembre de 2026. No se publica el correo, sus identificadores ni datos personales de contacto. El aviso pide revisar también diapositivas, apuntes, casos y el cuadro elaborado en clase; no estaban adjuntos y no se han inventado como fuentes disponibles.

Las explicaciones y actividades son originales. Casos, tiempos, puntuaciones y rúbricas de práctica son orientativos y no representan el examen oficial. Al disponer del cuadro de clase, hay que contrastar especialmente los nombres de las economías internas y las convenciones para acquisition/takeover.

Fuentes complementarias:

- [InThinking: mapa del temario 1.5](https://thinkib.net/public/index.php/businessmanagement/page/44045/15-growth-and-evolution).
- [BBC Bitesize: economies of scale, transcripción](https://bam.files.bbci.co.uk/bam/live/content/zs6mfg8/transcript).

## Referencia y revisión de herramientas

Se revisó el sistema de Isaac [jivalare-lab/econometrics-mastery-buan360](https://github.com/jivalare-lab/econometrics-mastery-buan360), commit `8ff6f91ab5253bebb57924f1300e87062a389cc1`, para seguir sus ideas de ruta, práctica adaptativa, errores y progreso local. Esta implementación y sus contenidos son propios; no se ejecutó código del repositorio de referencia ni se incorporaron dependencias suyas.

Se leyeron README, HTML y JavaScript de la referencia para revisar funcionamiento y acciones. El escáner local Microsoft APM ContentScanner reportó 5 archivos, sin hallazgos Unicode; su alcance no garantiza ausencia de malware o inyección semántica.

La app no tiene dependencias, llamadas de red, analítica ni scripts de instalación. `build.cjs` usa únicamente módulos de Node para generar los dos HTML distribuibles. La comprobación visual usó Playwright Core 1.62.0 ya instalado, cuyo paquete declara Microsoft y `github.com/microsoft/playwright`; no se descargaron paquetes ni navegadores. Esa revisión de metadatos no es una auditoría completa de Playwright.

## Desarrollo

Editar `content.js`, `app.js` o `index.html`, y regenerar:

```sh
node build.cjs
node tests/validate.cjs
```

El HTML autónomo debe regenerarse después de cualquier modificación. El progreso se guarda en el navegador y origen donde estudias: al cambiar de archivo local a sitio web, exporta e importa tu respaldo. No se sincroniza entre dispositivos automáticamente.
