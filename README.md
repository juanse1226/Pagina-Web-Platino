# PLATINO — Catálogo digital de suplementos

## Descripción del proyecto
La pagina platino es una landing page responsive e interactiva que presenta el catálogo digital de suplementos deportivos del gimnasio platino. Su propósito es facilitar la consulta de productos, precios y canales de contacto mediante una interfaz sencilla y adaptable a diferentes dispositivos.

El proyecto fue desarrollado aplicando las seis fases del ciclo de vida del desarrollo de software (SDLC).

## Integrantes
-Juan Sebastian Vega Arias 0192820
-Santiago Caicedo Arevalo 0192838
-Leider Santiago Manosalva 0192837

Universidad Francisco de Paula Santander Ocaña.

Programa: Ingenieria de Sistemas

Asignatura: Mantenimiento de computadores y desarrollo de aplicaciones web.

## Objetivo
Presentar el catalogo digital de todo lo que ofrece nuestro gimnasio PLATINO, permitiendo explorar productos de forma interactiva y facilitar una acción de contacto mediante validación local en una landing page responsive.

## Tecnologías
- HTML5: estructura semántica y contenido de la página.
- CSS3: diseño visual, Mobile First, Flexbox, CSS Grid y media queries.
- JavaScript: funcionalidades interactivas y manipulación del DOM.
- Figma: elaboración de la propuesta visual.
- Git: control de versiones del proyecto.
- GitHub: almacenamiento del código y colaboración entre los integrantes.
- GitHub Pages: publicación de la página web.
- WebP: formato utilizado para optimizar las imágenes.

La página utiliza Arial como tipografía principal, con Helvetica y sans-serif como alternativas.

El proyecto fue desarrollado sin frameworks, backend ni bases de datos.


## Funcionalidades
1. Menú desplegable para dispositivos móviles.
2. Navegación dinámica entre Inicio, Proteínas, Creatinas, Contacto y Carrito sin recargar la página.
3. Búsqueda de productos por nombre, sin distinguir mayúsculas, minúsculas ni tildes.
4. Carrito que permite agregar, quitar y vaciar productos, actualizar cantidades y calcular el total estimado.
5. Generación automática de un mensaje de cotización mediante WhatsApp con los productos seleccionados.
6. Preguntas frecuentes desplegables.
7. Validación local del nombre, correo electrónico y mensaje del formulario de contacto.

## Diseño responsive
Aplicamos el enfoque Mobile First, desarrollando inicialmente los estilos para dispositivos móviles y utilizando media queries para adaptar el contenido a pantallas de mayor tamaño.

- Celulares: una columna de productos.
- Tablets desde 600 px: dos columnas de productos.
- Computadores desde 900 px: tres columnas de productos.

## Alcance y limitaciones
La página funciona como una solución front-end que permite consultar el catálogo y preparar solicitudes de cotización.

Los datos del carrito se mantienen en memoria durante la navegación y se eliminan al recargar la página.

El formulario realiza una validación local de los datos, sin almacenarlos ni enviarlos a un servidor. La página tampoco incorpora procesamiento de pagos, cuentas de usuario ni administración de inventarios.

## Ejecutar localmente
1. Descargar el proyecto como archivo ZIP desde GitHub y descomprimirlo, o clonar el repositorio utilizando el siguiente comando:

bash
git clone https://github.com/juanse1226/Pagina-Web-Platino.git


2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Abrir el archivo index.html.
4. Ejecutar la página mediante la extensión Live Server o directamente desde un navegador web.

No es necesario instalar dependencias adicionales.

## Estructura
text
Pagina-Web-Platino/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── img/
├── docs/
│   └── Informe_Tecnico_Platino.pdf
├── README.md
└── .gitignore

- index.html: estructura y contenido de las diferentes vistas.
- css/styles.css: estilos y adaptación responsive.
- js/script.js: funcionalidades e interacciones de la página.
- assets/img/: nueve imágenes optimizadas en formato WebP.
- docs/: documentación técnica del proyecto.

## Diseño y recursos
Basado en el diseño de Figma: https://www.figma.com/design/i1bQowvPXjGQA3pVQr9N6y/.  

## GitHub y despliegue
Utilizamos Git y GitHub para registrar las modificaciones del proyecto y facilitar la colaboración entre los integrantes.

La página se encuentra publicada mediante GitHub Pages desde la rama principal main.

- [Repositorio de GitHub](https://github.com/juanse1226/Pagina-Web-Platino)
- [Página web](https://juanse1226.github.io/Pagina-Web-Platino/)

## Informe técnico
El informe técnico presenta las fases del SDLC aplicadas al desarrollo del proyecto, incluyendo la planificación, el análisis de requisitos, el diseño, la implementación, las pruebas, el despliegue y la propuesta de mantenimiento.

[Consultar informe tecnico](docs/Informe_Tecnico_Platino.pdf)

## Mejoras futuras

- Actualización del catálogo y sus imágenes.
- Mejoras en la navegación interna.
- Conservación del carrito después de recargar la página.
- Revisión periódica de la compatibilidad y accesibilidad.

## Referencias y herramientas de apoyo

- [MDN Web Docs — Diseño web adaptable](https://developer.mozilla.org/es/docs/Learn_web_development/Core/CSS_layout/Responsive_Design)
- [MDN Web Docs — addEventListener](https://developer.mozilla.org/es/docs/Web/API/EventTarget/addEventListener)
- [GitHub Docs](https://docs.github.com/es)