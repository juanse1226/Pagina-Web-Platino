


const botonMenu = document.getElementById('boton-menu');
const navegacion = document.getElementById('navegacion');

function cambiarMenu() {
    const abierto = navegacion.classList.toggle('abierto');
    botonMenu.setAttribute('aria-expanded', abierto);
    botonMenu.textContent = abierto ? '✕ Cerrar' : '☰ Menú';
}

botonMenu.addEventListener('click', cambiarMenu);
for (const enlace of navegacion.querySelectorAll('a')) {
    enlace.addEventListener('click', function () {
        if (navegacion.classList.contains('abierto')) {
            cambiarMenu();
        }
    });
}


const buscador = document.getElementById('buscador');
const filtro = document.getElementById('filtro');
const grupos = document.querySelectorAll('.grupo-catalogo');
const resultados = document.getElementById('resultados');


function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function buscarProductos() {
    const texto = normalizar(buscador.value.trim());
    let cantidad = 0;
    for (const grupo of grupos) {
        let visibles = 0;
        for (const producto of grupo.querySelectorAll('.producto')) {
            const nombre = normalizar(producto.querySelector('h3').textContent);
            const coincideNombre = nombre.includes(texto);
            const coincideCategoria = filtro.value === 'todos' || filtro.value === grupo.id;
            producto.hidden = !(coincideNombre && coincideCategoria);
            if (!producto.hidden) {
                visibles++;
                cantidad++;
            }
        }
        grupo.hidden = visibles === 0;
    }
    resultados.textContent = cantidad === 0 ? 'No se encontraron referencias.' : cantidad + ' referencias disponibles.';
}

function filtrarCategoria() {
    buscarProductos();
}

function limpiarFiltros() {
    buscador.value = '';
    filtro.value = 'todos';
    buscarProductos();
}

buscador.addEventListener('input', buscarProductos);
filtro.addEventListener('change', filtrarCategoria);
document.getElementById('limpiar').addEventListener('click', limpiarFiltros);


for (const enlace of document.querySelectorAll('a[href="#proteinas"], a[href="#creatinas"]')) {
    enlace.addEventListener('click', limpiarFiltros);
}


let carrito = [];
const listaCarrito = document.getElementById('lista-carrito');
const cantidadCarrito = document.getElementById('cantidad-carrito');
const totalCarrito = document.getElementById('total-carrito');
const vaciarCarrito = document.getElementById('vaciar-carrito');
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
    estadoCarrito.textContent = 'Referencia agregada a la demostración: ' + nombre + '.';
    
    boton.textContent = 'Agregado ✓';
    clearTimeout(boton.temporizador);
    boton.temporizador = setTimeout(function () {
        boton.textContent = 'Agregar al carrito demo';
    }, 900);
}

function quitarProducto(indice) {
    carrito[indice].cantidad--;
    if (carrito[indice].cantidad === 0) {
        carrito.splice(indice, 1);
    }
    actualizarCarrito();
    estadoCarrito.textContent = 'Se quitó una unidad de la demostración.';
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
        quitar.setAttribute('aria-label', 'Quitar una unidad de ' + producto.nombre);
        quitar.addEventListener('click', function () { quitarProducto(i); });
        fila.append(nombre, subtotal, quitar);
        listaCarrito.appendChild(fila);
    }
    cantidadCarrito.textContent = cantidad;
    totalCarrito.textContent = formatoPrecio(total);
    document.getElementById('carrito-vacio').hidden = cantidad !== 0;
    vaciarCarrito.disabled = cantidad === 0;
}

for (const boton of document.querySelectorAll('.agregar')) {
    boton.addEventListener('click', agregarProducto);
}

vaciarCarrito.addEventListener('click', function () {
    carrito = [];
    actualizarCarrito();
    estadoCarrito.textContent = 'El carrito demo está vacío.';
});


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
        estadoFormulario.textContent = 'Datos válidos. Esta es una prueba local; no se envió ningún mensaje.';
        formulario.reset();
    } else {
        formulario.querySelector('[aria-invalid="true"]').focus();
    }
}

formulario.addEventListener('submit', validarFormulario);
