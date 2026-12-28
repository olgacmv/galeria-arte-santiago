/* jshint esversion: 6 */
/* globals bootstrap */

// ===== Requisito 1: Modal con detalles de la obra =====

const modalObra = new bootstrap.Modal(document.getElementById('modalObra'));

// Guarda la imagen que abrió el modal para devolverle el foco al cerrarlo
let imagenDeOrigen = null;

// Conserva las obras y su orden original
const columnasOriginales = Array.from(document.querySelectorAll('.seccion-obras .row > .col-12'));

// Lee los datos de una tarjeta y los devuelve como objeto
function obtenerDatosObra(tarjeta) {
    return {
        titulo: tarjeta.querySelector('.titulo-obra').textContent,
        autor: tarjeta.querySelector('.autor-obra').textContent,
        imagen: tarjeta.querySelector('.imagen-obra').src,
        anio: tarjeta.dataset.anio,
        tecnica: tarjeta.dataset.tecnica,
        museo: tarjeta.dataset.museo
    };
}

// Construye el texto descriptivo a partir de los datos
function construirDetalle(datos) {
    return `Año: ${datos.anio} · Técnica: ${datos.tecnica} · Ubicación: ${datos.museo}`;
}

// Rellena el modal con la información recibida
function llenarModal(datos) {
    document.getElementById('modalTitulo').textContent = datos.titulo;
    document.getElementById('modalAutor').textContent = datos.autor;
    document.getElementById('modalDetalle').textContent = construirDetalle(datos);

    const contenedor = document.getElementById('contenedorImagen');
    contenedor.innerHTML = '';

    const imagen = document.createElement('img');
    imagen.src = datos.imagen;
    imagen.alt = datos.titulo;
    imagen.className = 'img-fluid';
    contenedor.appendChild(imagen);
}

// Abre el modal
function abrirModal() {
    modalObra.show();
}

// Maneja el clic sobre una imagen de obra
function manejarClicObra(evento) {
    const tarjeta = evento.target.closest('.tarjeta-obra');
    const datos = obtenerDatosObra(tarjeta);
    imagenDeOrigen = evento.target;
    llenarModal(datos);
    abrirModal();
}

// Abre el detalle de la obra al presionar Enter o espacio
function manejarTeclaObra(evento) {
    if (evento.key === 'Enter' || evento.key === ' ') {
        evento.preventDefault();
        manejarClicObra(evento);
    }
}

// Asocia el evento de clic a todas las imágenes de obras
function inicializarEventosObras() {
    const imagenes = document.querySelectorAll('.imagen-obra');
    imagenes.forEach(function(imagen) {
        imagen.tabIndex = 0;
        imagen.setAttribute('role', 'button');
        imagen.addEventListener('click', manejarClicObra);
        imagen.addEventListener('keydown', manejarTeclaObra);
    });
}


// ===== Requisito 2: Cerrar el modal =====

// Cierra el modal usando la API de Bootstrap
function cerrarModal() {
    modalObra.hide();
}

// Vacía el contenido del modal
function limpiarModal() {
    document.getElementById('modalTitulo').textContent = 'Detalle de la obra';
    document.getElementById('modalAutor').textContent = '';
    document.getElementById('modalDetalle').textContent = '';
    document.getElementById('contenedorImagen').innerHTML = '';
}

// Maneja el clic en el botón de cerrar
function manejarClicCerrar() {
    cerrarModal();
}

// Se ejecuta cuando el modal termina de ocultarse
function alCerrarseModal() {
    limpiarModal();
    if (imagenDeOrigen !== null) {
        imagenDeOrigen.focus();
        imagenDeOrigen = null;
    }
}

// Asocia los eventos relacionados con el cierre
function inicializarEventosCierre() {
    const botonCerrar = document.getElementById('btnCerrarModal');
    botonCerrar.addEventListener('click', manejarClicCerrar);

    const elementoModal = document.getElementById('modalObra');
    elementoModal.addEventListener('hidden.bs.modal', alCerrarseModal);
}

// ===== Requisito 3: Eliminar obra del grid =====

// Pide confirmación antes de eliminar
function confirmarEliminacion(titulo) {
    return confirm(`¿Deseas eliminar "${titulo}" de la Galería?`);
}

// Elimina del DOM la columna que contiene la tarjeta
function eliminarTarjeta(tarjeta) {
    const columna = tarjeta.closest('.col-12');
    columna.remove();
}

// Cuenta cuántas obras quedan en el grid
function contarObrasRestantes() {
    return document.querySelectorAll('.tarjeta-obra').length;
}

// Muestra un aviso si ya no quedan obras
function mostrarMensajeSinObras() {
    if (contarObrasRestantes() === 0) {
        const fila = document.querySelector('.row');
        const aviso = document.createElement('p');
        aviso.textContent = 'No quedan obras disponibles en la galería.';
        aviso.className = 'text-center';
        fila.appendChild(aviso);
    }
}

// Maneja el clic en un botón eliminar
function manejarClicEliminar(evento) {
    const tarjeta = evento.target.closest('.tarjeta-obra');
    const titulo = tarjeta.querySelector('.titulo-obra').textContent;

    if (confirmarEliminacion(titulo)) {
        eliminarTarjeta(tarjeta);
        mostrarMensajeSinObras();
        mostrarBotonRestaurar(true);
    }
}

// ===== Requisito 4: Restaurar obras =====

// Muestra u oculta el botón para restaurar las obras
function mostrarBotonRestaurar(visible) {
    document.getElementById('btnRestaurarObras').hidden = !visible;
}

// Restaura las obras y su orden original
function restaurarObras() {
    const fila = document.querySelector('.seccion-obras .row');
    fila.replaceChildren(...columnasOriginales);
    mostrarBotonRestaurar(false);
    fila.querySelector('.imagen-obra').focus();
}

// Asocia el evento del botón de restauración
function inicializarRestauracion() {
    const botonRestaurar = document.getElementById('btnRestaurarObras');
    botonRestaurar.addEventListener('click', restaurarObras);
}

// Asocia el evento a todos los botones eliminar
function inicializarBotonesEliminar() {
    const botones = document.querySelectorAll('.boton-eliminar');
    botones.forEach(function(boton) {
        boton.addEventListener('click', manejarClicEliminar);
    });
}

inicializarEventosObras();
inicializarEventosCierre();
inicializarBotonesEliminar();
inicializarRestauracion();