import type { HubCopy } from '../types'

// Same facts and same limits as en/work.ts; see the note there.
export const work: HubCopy['work'] = {
  title: 'Lo que hemos hecho',
  blank: 'Más sobre esto va aquí.',
  cases: [
    {
      id: 'cleaning',
      name: 'Brazusa Cleaning',
      summary: 'Llevamos la oficina de una empresa de limpieza, en una aplicación que hicimos para ella.',
      done: [
        { text: 'QuickBooks reemplazado: llevamos las cuentas del día a día y el contador hace el resto', detail: 'Las facturas y los pagos están en un sistema que hicimos. El contador que ya tenían hace el resto.' },
        { text: 'La mayoría de los mensajes diarios con los clientes', detail: 'Pedidos, cambios de horario, dudas sobre un trabajo. El dueño entra cuando importa.' },
        { text: 'La aplicación que exige un cliente grande, para que los equipos no tengan que lidiar con ella', detail: 'Cada trabajo se tiene que actualizar y cerrar ahí. Nosotros hacemos esa parte, para que el equipo limpie.' },
        { text: 'Los equipos solo nos escriben por WhatsApp: sin perseguir llamadas, sin aplicación que aprender, el sistema lo llevamos nosotros', detail: 'Mandan un texto o un audio. Nosotros lo ponemos donde va.' },
        { text: 'Las listas de limpieza del día siguiente', detail: 'Quién va adónde y qué tipo de limpieza. Se manda el día antes.' },
        { text: 'Anuncios de trabajo, entrevistas y días de prueba', detail: 'Escribimos el anuncio, contestamos a quien se postula y ponemos las entrevistas.' },
        { text: 'Las horas del equipo sumadas cada semana para el pago', detail: 'Las horas de cada persona en un solo lugar, listas para que el dueño pague.' },
        { text: 'El ir y venir con el contador, el seguro y el banco', detail: 'Piden un documento, lo buscamos y lo mandamos.' },
        { text: 'Un sitio web con formulario de cotización', detail: 'La gente pide precio ahí, y llega a un correo que revisamos.' },
      ],
      link: { href: '/clean', label: 'Ver Brazusa Cleaning (en inglés)' },
    },
    {
      id: 'owner',
      name: 'El dueño de un negocio, fuera del trabajo',
      summary: 'Dirige equipos todo el día. Las cartas en casa no lo esperan.',
      done: [
        { text: 'Cartas abiertas, ordenadas y escaneadas' },
        { text: 'Cuentas de la casa y fechas de pago vigiladas' },
        { text: 'Cartas del seguro del carro vistas y resueltas' },
        { text: 'Contratos y cartas de impuestos leídos y explicados' },
        { text: 'Descuentos de luz y gas investigados' },
        { text: 'Plan de internet de la casa escogido' },
      ],
    },
    {
      id: 'move',
      name: 'La mudanza de una pareja a Brasil',
      summary: 'Dos personas, dos países, y mucho que tenía que pasar antes.',
      done: [
        { text: 'Citas con doctores, con alguien al lado que habla los dos idiomas' },
        { text: 'Preguntas escritas antes de cada cita, y un resumen sencillo después' },
        { text: 'Papeles preparados, firmados y con notario' },
        { text: 'Teléfonos, planes y una tele más sencilla escogidos' },
        { text: 'Todo lo del contenedor en una sola lista' },
        { text: 'Un carro viejo vendido y cuentas olvidadas encontradas' },
        { text: 'Precios de envío y de pasajes comparados' },
      ],
    },
    {
      id: 'photos',
      name: 'Las fotos de una familia',
      summary: 'Décadas de fotos en papel y años de fotos del teléfono, regadas por todos lados.',
      done: [
        { text: 'Miles de fotos viejas escaneadas', detail: 'Fotos viejas, ahora también en la computadora.' },
        { text: 'Más de 30 mil fotos y videos reunidos en un solo archivo', detail: 'Teléfonos, computadoras y cuentas en la nube, todo junto.' },
        { text: 'Más de 12 mil repetidas fuera', detail: 'La misma foto guardada más de una vez. Dejamos una.' },
        { text: 'Todo ordenado por fecha, lugar y evento', detail: 'Para que pidas un año, un lugar o una fiesta, y lo encuentres.' },
        { text: 'Una aplicación nuestra para escoger las mejores', detail: 'Ves las fotos lado a lado y te quedas con las que más te gustan.' },
      ],
      planned: [
        { text: 'Todas las fechas corregidas y las mejores escogidas' },
        { text: 'Álbumes impresos para la familia' },
      ],
    },
    {
      id: 'students',
      name: 'Dos estudiantes universitarios',
      summary: 'Venían los exámenes finales: contabilidad, computación y ciencias.',
      done: [
        { text: 'Exámenes viejos convertidos en problemas nuevos para practicar', detail: 'La misma idea, números nuevos, con lo que salió mal.' },
        { text: 'Finales de práctica, hechos en papel', detail: 'Primero el lápiz, después las respuestas.' },
        { text: 'Apuntes de clase convertidos en juego de preguntas', detail: 'Las que fallaron salían primero.' },
        { text: 'Excel, una fórmula a la vez', detail: 'Qué hace cada parte, y luego una para intentar solos.' },
        { text: 'Presentaciones ensayadas en voz alta antes de la clase', detail: 'Diapositivas, una tarjeta con notas y un ensayo.' },
        { text: 'Todas las fechas en una sola lista', detail: 'Exámenes, trabajos y presentaciones, en orden.' },
      ],
    },
    {
      id: 'desk',
      name: 'Un escritorio en una empresa grande',
      summary: 'Alguien salió con permiso, y Charles cubrió el puesto por dos meses.',
      done: [
        { text: 'Miles de fotos comparadas con los expedientes' },
        { text: 'Un reporte diario, enviado a tiempo' },
        { text: 'Cientos de extensiones de alquiler con seguimiento' },
        { text: 'Una guía escrita para quien viniera después' },
      ],
    },
    {
      id: 'front-desk',
      name: 'La recepción de un edificio de apartamentos',
      summary: 'Charles trabajaba ahí, y arregló lo que siempre salía mal.',
      done: [
        { text: 'Llaves que volvieron a coincidir con sus fichas' },
        { text: 'Datos viejos de residentes corregidos' },
        { text: 'Montones de notas viejas reducidos a lo que alguien leería' },
        { text: 'Bitácoras rehechas para que cualquiera pudiera llenarlas' },
      ],
      planned: [
        { text: 'Un correo compartido y una sola bitácora para todos los turnos' },
      ],
    },
    {
      id: 'zyon',
      name: 'Zyon Pro Services',
      summary: 'Una empresa de limpieza comercial que necesitaba un lugar adonde mandar a la gente.',
      done: [
        { text: 'Sitio web escrito, diseñado y hecho', detail: 'Las palabras, el diseño y el código.' },
        { text: 'Un botón para llamar y un formulario de cotización', detail: 'Un toque para llamar, o un formulario corto para quien prefiere escribir.' },
        { text: 'Su propia dirección en internet', detail: 'Corta para que quepa en una tarjeta.' },
        { text: 'Preparado para que Google lo encuentre', detail: 'La página le dice a Google qué hace la empresa y dónde.' },
      ],
      link: { href: '/zyon', label: 'Ver el sitio de Zyon (en inglés)' },
      picture: { src: '/hub/zyon-site.webp', alt: 'La parte de arriba del sitio de Zyon Pro Services' },
    },
    {
      id: 'practice',
      name: 'Un consultorio pequeño',
      summary: 'La dueña atiende pacientes. El papeleo seguía esperando.',
      done: [
        { text: 'Reporte anual del estado enviado' },
        { text: 'Una sola lista de todo lo que el negocio tiene que mantener al día' },
        { text: 'Todo explicado en audios cortos, en dos idiomas' },
      ],
      planned: [
        { text: 'Un sitio web en dos idiomas' },
      ],
    },
    {
      id: 'studio',
      name: 'El primer sitio web de un estudio',
      summary: 'Un estudio nuevo que necesitaba un lugar adonde mandar a la gente.',
      done: [
        { text: 'Sitio web diseñado y escrito' },
      ],
      planned: [
        { text: 'Terminado con las notas de la dueña y puesto en línea' },
        { text: 'Un artista de verdad encontrado para el logo' },
        { text: 'Citas en línea funcionando' },
      ],
    },
    {
      id: 'manager',
      name: 'Un gerente con demasiado en el escritorio',
      summary: 'El trabajo se iba a casa todas las noches.',
      done: [],
      planned: [
        { text: 'Reglas de la empresa leídas primero, y respetadas' },
        { text: 'El reporte semanal convertido en plantilla' },
        { text: 'Atajos de hojas de cálculo practicados con números inventados' },
        { text: 'Proveedores y reglas buscados en fuentes públicas' },
        { text: 'Citas, cuentas y el carro resueltos' },
      ],
    },
    {
      id: 'career',
      name: 'Un cambio de carrera',
      summary: 'Una pregunta grande, y nada de tiempo para investigar.',
      done: [],
      planned: [
        { text: 'Carreras comparadas lado a lado' },
        { text: 'Lo que pide cada una, en una sola página' },
        { text: 'Papeleo del préstamo estudiantil revisado' },
        { text: 'IA configurada en el teléfono, y cómo usarla' },
      ],
    },
    {
      id: 'game',
      name: 'Un videojuego en la cabeza de alguien',
      summary: 'Un mundo entero con su historia, y sin saber por dónde empezar.',
      done: [],
      planned: [
        { text: 'La historia y su mundo organizados en un solo lugar' },
        { text: 'IA configurada para no perder ningún detalle' },
        { text: 'Comunidades de creadores de juegos, para aprender' },
        { text: 'Un plan en pasos pequeños' },
        { text: 'Sesiones de trabajo juntos para no parar' },
      ],
    },
  ],
}
