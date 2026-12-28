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

// Devuelve los campos que tienen mensajes de error asociados
function obtenerCampos() {
    return Array.from(document.querySelectorAll('.formulario-contacto [data-error]'));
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

// Devuelve el mensaje de error del campo o null si es válido
function obtenerErrorDeCampo(campo) {
    if (campo.id === 'nombre' && !campoTieneValor(campo)) {
        return 'El nombre es obligatorio.';
    }

    if (campo.id === 'correo') {
        if (!campoTieneValor(campo)) {
            return 'El correo es obligatorio.';
        }
        if (!correoEsValido(campo)) {
            return 'El correo no tiene un formato válido.';
        }
    }

    if (campo.id === 'valores-select' && !solicitudEsValida(campo)) {
        return 'Debes elegir un tipo de solicitud.';
    }

    if (campo.id === 'mensaje' && !campoTieneValor(campo)) {
        return 'El mensaje es obligatorio.';
    }

    return null;
}

// Recorre los campos y devuelve la lista de errores encontrados
function obtenerErrores() {
    return obtenerCampos()
        .map(obtenerErrorDeCampo)
        .filter(function (error) {
            return error !== null;
        });
}

// Actualiza el estado visual y el mensaje asociado del campo
function marcarCampo(campo) {
    const error = obtenerErrorDeCampo(campo);
    const mensajeError = document.getElementById(campo.getAttribute('data-error'));

    campo.classList.toggle('is-invalid', error !== null);
    campo.setAttribute('aria-invalid', error !== null ? 'true' : 'false');
    mensajeError.textContent = error || '';
}

// Revalida el campo solo si ya estaba marcado como inválido
function actualizarCampoMarcado(campo) {
    if (campo.classList.contains('is-invalid')) {
        marcarCampo(campo);
    }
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
    actualizarCampoMarcado(document.getElementById('valores-select'));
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
    contenedor.textContent = 'Formulario validado correctamente. Abriendo la confirmación...';
}

// Redirige a la página de recepción sin incluir los datos del formulario en la URL
function enviarFormulario() {
    window.location.href = './recibir.html';
}

// Maneja el envío del formulario
function manejarEnvio(evento) {
    evento.preventDefault();
    clearTimeout(temporizadorEnvio);
    obtenerCampos().forEach(marcarCampo);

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
    obtenerCampos().forEach(function (campo) {
        campo.addEventListener('input', function () {
            actualizarCampoMarcado(campo);
        });
    });
}

inicializarDeteccionTipo();
inicializarValidacion();