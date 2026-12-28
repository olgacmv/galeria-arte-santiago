# Casos de prueba

Pruebas funcionales del sitio de la galería, ejecutadas manualmente en el navegador.

## Datos de la ejecución

| Dato | Valor |
|---|---|
| Versión probada | v1.2 |
| Ejecutado por | Olga Méndez |
| Fecha | 28-12-2026 |
| Navegador y versión | Google Chrome Versión 159.0.8154.113 (Build oficial) (64 bits) |
| Sistema operativo | Windows 11 Pro 26H2 |

## Cómo ejecutar

1. Ejecuta los casos de cada grupo **en orden**.
2. En **Obtenido**, escribe lo que viste con tus palabras.
3. En **Estado**, escribe `Aprobado`, `Falló` o `Bloqueado` (si no se pudo ejecutar).
4. Si un caso falla, crea un issue y anota su número en **Obtenido**.

Datos ficticios para el formulario: nombre `Ana Pérez`, correo `ana@example.com`.

## Navegación y diseño

| ID | Caso | Pasos | Resultado esperado | Obtenido | Estado |
|---|---|---|---|---|---|
| CP-01 | Menú en computador | Desde Inicio, visitar Galería y Contacto, y volver a Inicio. | Cada página abre y su nombre queda destacado en el menú. | Sí | Aprobado |
| CP-02 | Menú en celular | Con un ancho de 390 px, abrir el menú y elegir Galería. | Abre Galería y las obras aparecen de a una por fila. | Sí, por fila se ve | Aprobado |
| CP-03 | Catálogo en computador | Ver Galería con un ancho de 1280 px. | Las cuatro obras aparecen en una sola fila. | Correcto en una sola fila | Aprobado |

## Detalle de las obras

| ID | Caso | Pasos | Resultado esperado | Obtenido | Estado |
|---|---|---|---|---|---|
| CP-04 | Abrir con el mouse | Hacer clic en la imagen de Las Meninas. | Aparecen el título, el autor, el año 1656, la técnica y el Museo del Prado. | Sí, se ve el detalle | Aprobado |
| CP-05 | Cerrar | Cerrar con la X. Abrir otra vez y cerrar con Esc. | El detalle se cierra de ambas formas. | El cierre se da por las dos formas | Aprobado |
| CP-06 | Usar el teclado | Con Tab, llegar a la imagen de La Gioconda y presionar Enter. Cerrar con Esc y presionar la barra espaciadora. | El detalle abre con ambas teclas y, al cerrar, el foco vuelve a la imagen. | Funciona el cierre y la movilización con el teclado | Aprobado |

## Eliminar y restaurar

| ID | Caso | Pasos | Resultado esperado | Obtenido | Estado |
|---|---|---|---|---|---|
| CP-07 | Cancelar | Recargar la página, presionar Eliminar en La Gioconda y cancelar. | La obra sigue en su lugar y no aparece "Restaurar obras". | Sí, el comportamiento se da | Aprobado |
| CP-08 | Eliminar | Eliminar Impresión, Sol Naciente y confirmar. | La obra desaparece y aparece "Restaurar obras". | Aparece el botón luego de eliminar | Aprobado |
| CP-09 | Restaurar | Presionar "Restaurar obras". | Vuelven las cuatro obras, con Impresión, Sol Naciente en el segundo lugar, y el botón desaparece. | Botón desaparece | Aprobado |
| CP-10 | Eliminar todas | Eliminar las cuatro obras. | Aparece "No quedan obras disponibles en la galería." | Aparece mensaje de sin obras | Aprobado |
| CP-11 | Restaurar todas | Presionar "Restaurar obras" y abrir el detalle de una. | Vuelven las cuatro, desaparece el aviso y el detalle funciona. | Correcto | Aprobado |

## Formulario de contacto

Recargar la página antes de cada caso.

| ID | Caso | Pasos | Resultado esperado | Obtenido | Estado |
|---|---|---|---|---|---|
| CP-12 | Formulario vacío | Presionar Enviar sin completar nada. | Los cuatro campos quedan en rojo con su mensaje y la lista muestra cuatro errores. | Se muestran los 4 errores | Aprobado |
| CP-13 | Corregir un campo | Enviar vacío y escribir el nombre. | El error del nombre desaparece y los otros tres se mantienen. | Así es, se mantienen 3 y desaparece 1 | Aprobado |
| CP-14 | Correos inválidos | Enviar con `a@@b.com`, `hola@.com` y `hola@dominio..com`. | Los tres muestran "El correo no tiene un formato válido." | Formatos inválidos para los 3 datos de prueba | Aprobado |
| CP-15 | Envío correcto | Completar todo con los datos ficticios, enviar y esperar 3 segundos. | Abre la página de confirmación y la dirección termina en `recibir.html`, sin datos. | Correcto | Aprobado |
| CP-16 | Cancelar un envío | Completar todo y enviar. Antes de 3 segundos, borrar el nombre y enviar otra vez. | Aparece el error del nombre y la página no cambia. | Perfecto, así sucede | Aprobado |

## Tipo de solicitud

Recargar la página antes de cada caso.

| ID | Caso | Pasos | Resultado esperado | Obtenido | Estado |
|---|---|---|---|---|---|
| CP-17 | Detectar compra | Escribir "Compro arte" en el mensaje. | Se elige Compra. | Se selecciona el correcto | Aprobado |
| CP-18 | Detectar venta | Escribir "Vendo un cuadro" en el mensaje. | Se elige Venta. | Se selecciona el correcto | Aprobado |
| CP-19 | Palabra parecida | Escribir "Tengo una ventana rota". | No queda elegida ninguna opción. | Por la ambigüedad no se selecciona opción | Aprobado |
| CP-20 | Mensaje ambiguo | Escribir "¿Está en venta? Quiero comprarla". | No queda elegida ninguna opción. | Por la ambigüedad no se selecciona opción | Aprobado |
| CP-21 | Respetar la elección | Elegir Consulta y escribir "Quiero comprar". | Se mantiene Consulta. | Se mantiene el correcto | Aprobado |

## Resumen

| Total | Aprobados | Fallidos | Bloqueados |
|---|---|---|---|
| 21 | 21 | 0 | 0 |
