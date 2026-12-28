# Galería de Arte Online Santiago

Sitio web de una galería de arte, con catálogo de obras, detalle de cada una y formulario de contacto. Funciona completamente en el navegador, sin servidor ni instalación.

> La galería es ficticia y fue creada para un trabajo académico. El formulario no envía ni guarda datos.

## Funcionalidades

- Catálogo de obras adaptable: cuatro por fila en computador, dos en tablet y una en celular.
- Detalle de cada obra en una ventana modal, con autor, año, técnica y ubicación.
- Apertura del detalle con el mouse o con el teclado.
- Eliminación de obras del catálogo, con confirmación previa, y botón para restaurarlas.
- Formulario de contacto con validación: cada error se muestra junto a su campo y desaparece al corregirlo.
- Propuesta del tipo de solicitud según el mensaje, sin cambiar lo que la persona eligió a mano.

## Cómo creció el proyecto

El sitio se construyó en tres evaluaciones del ramo Taller de Tecnologías Web:

1. **HTML:** estructura de las páginas y del formulario.
2. **CSS y Bootstrap:** diseño, colores y adaptación a distintas pantallas.
3. **JavaScript:** detalle de las obras, eliminación y validación del formulario.

La versión 1.0 de este repositorio corresponde a la tercera evaluación. Para publicarla se reemplazaron las imágenes, por otras con licencia conocida, y los datos de contacto, por datos ficticios.

## Tecnologías

- HTML5
- CSS3
- JavaScript, sin frameworks
- Bootstrap 5.3.8, cargado desde internet

## Cómo ejecutarlo

1. Descarga o clona este repositorio.
2. Abre `index.html` en el navegador.

Se necesita conexión a internet para cargar Bootstrap.

## Estructura

```text
├── index.html            Inicio
├── galeria.html          Catálogo de obras
├── contacto.html         Formulario de contacto
├── recibir.html          Página de confirmación
├── css/
│   └── styles.css        Estilos propios
├── docs/
│   └── casos-de-prueba.md  Casos de prueba y resultados
└── assets/
    ├── img/              Imágenes de las obras
    └── js/
        ├── galeria.js    Detalle, eliminación y restauración de obras
        └── contacto.js   Validación del formulario
```

## Pruebas

La versión 1.2 se probó manualmente con 21 casos, todos aprobados. El detalle está en [docs/casos-de-prueba.md](docs/casos-de-prueba.md).

## Versiones

| Versión | Contenido | Estado |
|---|---|---|
| v1.0 | Tercera evaluación del ramo | Lista |
| v1.1 | README y corrección de seis errores | Lista |
| v1.2 | Errores marcados en cada campo y restauración de obras eliminadas | Lista |
| v1.3 | Casos de prueba documentados | Lista |
| v2.0 | Publicación en línea con GitHub Pages | Planificada |

## Autoría

- **Versión 1.0:** trabajo grupal del Instituto Profesional San Sebastián. Integrantes: Gerson Osterlund y Olga Méndez.
- **Mejoras desde la versión 1.1:** Olga Méndez ([olgacmv](https://github.com/olgacmv)).

## Uso de inteligencia artificial

Las mejoras desde la versión 1.1 se desarrollaron con apoyo de IA:

- **Claude:** planificación, redacción de los prompts y la documentación, y revisión del código.
- **GitHub Copilot:** escritura del código en Visual Studio Code.

Las decisiones, la aprobación de cada cambio y las pruebas en el navegador antes de cada commit son mías.

## Créditos de las imágenes

Todas provienen de Wikimedia Commons.

| Obra | Fuente | Licencia |
|---|---|---|
| La Gioconda, Leonardo da Vinci | [C2RMF](https://commons.wikimedia.org/wiki/File:Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg), recortada | Dominio público |
| Impresión, sol naciente, Claude Monet | [Museo Marmottan Monet](https://commons.wikimedia.org/wiki/File:Monet_-_Impression,_Sunrise.jpg) | Dominio público |
| Las Meninas, Diego Velázquez | [Museo del Prado](https://commons.wikimedia.org/wiki/File:Las_Meninas,_by_Diego_Vel%C3%A1zquez,_from_Prado_in_Google_EarthFXD.jpg), recortada | Dominio público |
| Bisonte de Altamira | [Museo de Altamira y D. Rodríguez](https://commons.wikimedia.org/wiki/File:9_Bisonte_Magdaleniense_pol%C3%ADcromo.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.es) |
