// 1. Menú móvil responsive
const botonMenu = document.getElementById('boton-menu');
const navegacion = document.getElementById('navegacion');

function cambiarMenu() {
    const abierto = navegacion.classList.toggle('abierto');
    botonMenu.setAttribute('aria-expanded', abierto);
    botonMenu.textContent = abierto ? '✕ Cerrar' : '☰ Menú';
}

botonMenu.addEventListener('click', cambiarMenu);

// 2. Navegación por secciones independientes
const vistas = document.querySelectorAll('.vista');
const enlacesNav = document.querySelectorAll('.navegacion a, .enlace-carrito');

function mostrarVista(nombre) {
    for (const vista of vistas) {
        vista.hidden = vista.id !== 'vista-' + nombre;
    }
    for (const enlace of enlacesNav) {
        enlace.classList.toggle('activo', enlace.dataset.vista === nombre);
    }
    if (navegacion.classList.contains('abierto')) {
        cambiarMenu();
    }
    window.scrollTo(0, 0);
}

for (const enlace of document.querySelectorAll('[data-vista]')) {
    enlace.addEventListener('click', function (evento) {
        evento.preventDefault();
        mostrarVista(enlace.dataset.vista);
    });
}

// 3. Buscador de productos por categoría
function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function buscarEnLista(idInput, idLista, idResultado) {
    const texto = normalizar(document.getElementById(idInput).value.trim());
    const productos = document.getElementById(idLista).querySelectorAll('.producto');
    let cantidad = 0;

    for (const producto of productos) {
        const nombre = normalizar(producto.querySelector('h3').textContent);
        const coincide = nombre.includes(texto);
        producto.hidden = !coincide;
        if (coincide) cantidad++;
    }

    document.getElementById(idResultado).textContent =
        cantidad === 0 ? 'No se encontraron referencias.' : cantidad + ' referencias disponibles.';
}

document.getElementById('buscar-proteinas').addEventListener('input', function () {
    buscarEnLista('buscar-proteinas', 'lista-proteinas', 'res-proteinas');
});

document.getElementById('buscar-creatinas').addEventListener('input', function () {
    buscarEnLista('buscar-creatinas', 'lista-creatinas', 'res-creatinas');
});

// 4. Carrito de compras y pedido directo por WhatsApp
let carrito = [];
const listaCarrito = document.getElementById('lista-carrito');
const cantidadCarrito = document.getElementById('cantidad-carrito');
const totalCarrito = document.getElementById('total-carrito');
const vaciarCarrito = document.getElementById('vaciar-carrito');
const pedirWhatsapp = document.getElementById('pedir-whatsapp');
const estadoCarrito = document.getElementById('estado-carrito');

function formatoPrecio(precio) {
    return '$' + precio.toLocaleString('es-CO') + ' COP';
}

function agregarProducto(evento) {
    const boton = evento.currentTarget;
    const nombre = boton.dataset.nombre;
    const precio = Number(boton.dataset.precio);
    let encontrado = false;

    for (const producto of carrito) {
        if (producto.nombre === nombre) {
            producto.cantidad++;
            encontrado = true;
            break;
        }
    }
    if (!encontrado) {
        carrito.push({ nombre: nombre, precio: precio, cantidad: 1 });
    }
    actualizarCarrito();
    estadoCarrito.textContent = 'Producto agregado: ' + nombre + '.';

    boton.textContent = 'Agregado ✓';
    clearTimeout(boton.temporizador);
    boton.temporizador = setTimeout(function () {
        boton.textContent = 'Agregar al carrito';
    }, 900);
}

function quitarProducto(indice) {
    carrito[indice].cantidad--;
    if (carrito[indice].cantidad === 0) {
        carrito.splice(indice, 1);
    }
    actualizarCarrito();
    estadoCarrito.textContent = 'Se quitó una unidad del carrito.';
}

function actualizarCarrito() {
    listaCarrito.textContent = '';
    let total = 0;
    let cantidad = 0;

    for (let i = 0; i < carrito.length; i++) {
        const producto = carrito[i];
        total += producto.precio * producto.cantidad;
        cantidad += producto.cantidad;

        const fila = document.createElement('li');
        const nombre = document.createElement('span');
        nombre.textContent = producto.nombre + ' × ' + producto.cantidad;
        const subtotal = document.createElement('strong');
        subtotal.textContent = formatoPrecio(producto.precio * producto.cantidad);
        const quitar = document.createElement('button');
        quitar.type = 'button';
        quitar.className = 'boton boton-borde';
        quitar.textContent = 'Quitar 1';
        quitar.addEventListener('click', function () { quitarProducto(i); });

        fila.append(nombre, subtotal, quitar);
        listaCarrito.appendChild(fila);
    }

    cantidadCarrito.textContent = cantidad;
    totalCarrito.textContent = formatoPrecio(total);
    document.getElementById('carrito-vacio').hidden = cantidad !== 0;
    vaciarCarrito.disabled = cantidad === 0;
    pedirWhatsapp.disabled = cantidad === 0;
}

function enviarPedidoWhatsapp() {
    if (carrito.length === 0) return;
    let texto = 'Hola PLATINO, quiero cotizar el siguiente pedido:\n';
    let total = 0;

    for (const producto of carrito) {
        const subtotal = producto.precio * producto.cantidad;
        total += subtotal;
        texto += '- ' + producto.nombre + ' x' + producto.cantidad + ' (' + formatoPrecio(subtotal) + ')\n';
    }
    texto += 'Total estimado: ' + formatoPrecio(total);

    const url = 'https://wa.me/573229268803?text=' + encodeURIComponent(texto);
    window.open(url, '_blank');
}

for (const boton of document.querySelectorAll('.agregar')) {
    boton.addEventListener('click', agregarProducto);
}

vaciarCarrito.addEventListener('click', function () {
    carrito = [];
    actualizarCarrito();
    estadoCarrito.textContent = 'El carrito ha sido vaciado.';
});

pedirWhatsapp.addEventListener('click', enviarPedidoWhatsapp);

// 5. Preguntas frecuentes desplegables
function cambiarPregunta(evento) {
    const boton = evento.currentTarget;
    const respuesta = document.getElementById(boton.getAttribute('aria-controls'));
    respuesta.hidden = !respuesta.hidden;
    boton.setAttribute('aria-expanded', !respuesta.hidden);
    boton.querySelector('span').textContent = respuesta.hidden ? '+' : '−';
}

for (const boton of document.querySelectorAll('.boton-pregunta')) {
    boton.addEventListener('click', cambiarPregunta);
}

// 6. Validación local del formulario de contacto
const formulario = document.getElementById('formulario');
const nombre = document.getElementById('nombre');
const correo = document.getElementById('correo');
const mensaje = document.getElementById('mensaje');
const estadoFormulario = document.getElementById('estado-formulario');

function mostrarError(campo, texto) {
    document.getElementById('error-' + campo.id).textContent = texto;
    campo.setAttribute('aria-invalid', texto !== '');
}

function validarFormulario(evento) {
    evento.preventDefault();
    let valido = true;
    estadoFormulario.textContent = '';
    mostrarError(nombre, '');
    mostrarError(correo, '');
    mostrarError(mensaje, '');

    if (nombre.value.trim().length < 2) {
        mostrarError(nombre, 'Escribe un nombre de al menos 2 caracteres.');
        valido = false;
    }
    if (correo.value.trim() === '' || !correo.validity.valid || !correo.value.split('@').pop().includes('.')) {
        mostrarError(correo, 'Introduce un correo electrónico válido.');
        valido = false;
    }
    if (mensaje.value.trim().length < 10) {
        mostrarError(mensaje, 'Escribe un mensaje de al menos 10 caracteres.');
        valido = false;
    }
    if (valido) {
        estadoFormulario.textContent = 'Datos validados correctamente. Esta página valida localmente; usa los botones de WhatsApp o correo para comunicarte de inmediato.';
        formulario.reset();
    } else {
        formulario.querySelector('[aria-invalid="true"]').focus();
    }
}

formulario.addEventListener('submit', validarFormulario);