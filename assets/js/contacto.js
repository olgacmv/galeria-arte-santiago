/* jshint esversion: 6 */

// Guarda el temporizador del envío pendiente para poder cancelarlo
let temporizadorEnvio = null;

// Indica si el tipo de solicitud fue elegido manualmente
let tipoElegidoManualmente = false;

// ===== Requisito 1: Validación de campos obligatorios =====

// Verifica si un campo de texto tiene contenido
function campoTieneValor(campo) {
    return campo.value.trim() !== '';
}

// Exige una parte local sin espacios ni @ y un dominio con al menos dos etiquetas separadas por puntos
function correoEsValido(campo) {
    const valor = campo.value.trim();
    return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(valor);
}

// Verifica que se haya elegido una opción del select
function solicitudEsValida(campo) {
    return campo.value !== '';
}

// Recorre los campos y devuelve la lista de errores encontrados
function obtenerErrores() {
    const errores = [];

    const nombre = document.getElementById('nombre');
    const correo = document.getElementById('correo');
    const solicitud = document.getElementById('valores-select');
    const mensaje = document.getElementById('mensaje');

    if (!campoTieneValor(nombre)) {
        errores.push('El nombre es obligatorio.');
    }

    if (!campoTieneValor(correo)) {
        errores.push('El correo es obligatorio.');
    } else if (!correoEsValido(correo)) {
        errores.push('El correo no tiene un formato válido.');
    }

    if (!solicitudEsValida(solicitud)) {
        errores.push('Debes elegir un tipo de solicitud.');
    }

    if (!campoTieneValor(mensaje)) {
        errores.push('El mensaje es obligatorio.');
    }

    return errores;
}

// Indica si el formulario está completo
function formularioEsValido() {
    return obtenerErrores().length === 0;
}

// ===== Requisito 2: Sincronizar el tipo de solicitud con el mensaje =====

// Normaliza el texto para comparar sin importar mayúsculas ni tildes
function normalizarTexto(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Detecta si el texto menciona una compra
function mencionaCompra(texto) {
    return /\b(compra|compras|comprar|comprarla|comprarlo|compro)\b/.test(normalizarTexto(texto));
}

// Detecta si el texto menciona una venta
function mencionaVenta(texto) {
    return /\b(venta|ventas|vender|venderla|venderlo|vendo)\b/.test(normalizarTexto(texto));
}

// Determina el tipo de solicitud según el contenido del mensaje
function determinarTipoSolicitud(texto) {
    const mencionaCompraEnTexto = mencionaCompra(texto);
    const mencionaVentaEnTexto = mencionaVenta(texto);

    if (mencionaCompraEnTexto && !mencionaVentaEnTexto) {
        return 'compra';
    } else if (mencionaVentaEnTexto && !mencionaCompraEnTexto) {
        return 'venta';
    }
    return null;
}

// Actualiza el select con el tipo detectado
function actualizarTipoSolicitud(tipo) {
    if (tipo === null) {
        document.getElementById('valores-select').value = '';
    } else {
        document.getElementById('valores-select').value = tipo;
    }
}

// Maneja los cambios en el campo de mensaje
function manejarEscrituraMensaje(evento) {
    if (tipoElegidoManualmente) {
        return;
    }

    const tipo = determinarTipoSolicitud(evento.target.value);
    actualizarTipoSolicitud(tipo);
}

// Registra que el tipo de solicitud fue elegido manualmente
function manejarEleccionManual() {
    tipoElegidoManualmente = true;
}

// Asocia el evento al campo de mensaje
function inicializarDeteccionTipo() {
    const mensaje = document.getElementById('mensaje');
    const solicitud = document.getElementById('valores-select');
    mensaje.addEventListener('input', manejarEscrituraMensaje);
    solicitud.addEventListener('change', manejarEleccionManual);
}

// ===== Requisito 3: Mensajes de éxito o error =====

// Limpia el contenedor de mensajes
function limpiarMensaje() {
    const contenedor = document.getElementById('mensajeValidacion');
    contenedor.innerHTML = '';
    contenedor.className = 'mb-3';
}

// Muestra la lista de errores en pantalla
function mostrarErrores(errores) {
    limpiarMensaje();
    const contenedor = document.getElementById('mensajeValidacion');
    contenedor.className = 'mb-3 alert alert-danger';

    const titulo = document.createElement('p');
    titulo.textContent = 'Revisa los siguientes campos:';
    contenedor.appendChild(titulo);

    const lista = document.createElement('ul');
    errores.forEach(function (error) {
        const item = document.createElement('li');
        item.textContent = error;
        lista.appendChild(item);
    });
    contenedor.appendChild(lista);
}

// Muestra el mensaje de éxito
function mostrarExito() {
    limpiarMensaje();
    const contenedor = document.getElementById('mensajeValidacion');
    contenedor.className = 'mb-3 alert alert-success';
    contenedor.textContent = 'Formulario validado correctamente. Enviando solicitud...';
}

// Redirige a la página de recepción sin incluir los datos del formulario en la URL
function enviarFormulario() {
    window.location.href = './recibir.html';
}

// Maneja el envío del formulario
function manejarEnvio(evento) {
    evento.preventDefault();
    clearTimeout(temporizadorEnvio);

    if (formularioEsValido()) {
        mostrarExito();
        temporizadorEnvio = setTimeout(enviarFormulario, 3000);
    } else {
        mostrarErrores(obtenerErrores());
    }
}

// Asocia el evento submit al formulario
function inicializarValidacion() {
    const formulario = document.querySelector('.formulario-contacto');
    formulario.addEventListener('submit', manejarEnvio);
}

inicializarDeteccionTipo();
inicializarValidacion();