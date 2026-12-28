import type { HubCopy } from '../types'

// Same facts and same limits as en/work.ts; see the note there.
export const work: HubCopy['work'] = {
  title: 'Lo que hemos hecho',
  cases: [
    {
      name: 'Brazusa Cleaning',
      summary: 'Llevamos la oficina de una empresa de limpieza, en una aplicación que hicimos para ella.',
      done: [
        'QuickBooks reemplazado: llevamos las cuentas del día a día y el contador hace el resto',
        'La mayoría de los mensajes diarios con los clientes',
        'La aplicación que exige un cliente grande, para que los equipos no tengan que lidiar con ella',
        'Los equipos solo nos escriben por WhatsApp: sin perseguir llamadas, sin aplicación que aprender, el sistema lo llevamos nosotros',
        'Las listas de limpieza del día siguiente',
        'Anuncios de trabajo, entrevistas y días de prueba',
        'Las horas del equipo sumadas cada semana para el pago',
        'El ir y venir con el contador, el seguro y el banco',
        'Un sitio web con formulario de cotización',
      ],
      link: { href: '/clean', label: 'Ver Brazusa Cleaning (en inglés)' },
    },
    {
      name: 'El dueño de un negocio, fuera del trabajo',
      summary: 'Dirige equipos todo el día. Las cartas en casa no lo esperan.',
      done: [
        'Cartas abiertas, ordenadas y escaneadas',
        'Cuentas de la casa y fechas de pago vigiladas',
        'Cartas del seguro del carro vistas y resueltas',
        'Contratos y cartas de impuestos leídos y explicados',
        'Descuentos de luz y gas investigados',
        'Plan de internet de la casa escogido',
      ],
    },
    {
      name: 'La mudanza de una pareja a Brasil',
      summary: 'Dos personas, dos países, y mucho que tenía que pasar antes.',
      done: [
        'Citas con doctores, con alguien al lado que habla los dos idiomas',
        'Preguntas escritas antes de cada cita, y un resumen sencillo después',
        'Papeles preparados, firmados y con notario',
        'Teléfonos, planes y una tele más sencilla escogidos',
        'Todo lo del contenedor en una sola lista',
        'Un carro viejo vendido y cuentas olvidadas encontradas',
        'Precios de envío y de pasajes comparados',
      ],
    },
    {
      name: 'Las fotos de una familia',
      summary: 'Décadas de fotos en papel y años de fotos del teléfono, regadas por todos lados.',
      done: [
        'Miles de fotos viejas escaneadas',
        'Más de 30 mil fotos y videos reunidos en un solo archivo',
        'Más de 12 mil repetidas fuera',
        'Todo ordenado por fecha, lugar y evento',
        'Una aplicación nuestra para escoger las mejores',
      ],
      planned: [
        'Todas las fechas corregidas y las mejores escogidas',
        'Álbumes impresos para la familia',
      ],
    },
    {
      name: 'Dos estudiantes universitarios',
      summary: 'Venían los exámenes finales: contabilidad, computación y ciencias.',
      done: [
        'Exámenes viejos convertidos en problemas nuevos para practicar',
        'Finales de práctica, hechos en papel',
        'Apuntes de clase convertidos en juego de preguntas',
        'Excel, una fórmula a la vez',
        'Presentaciones ensayadas en voz alta antes de la clase',
        'Todas las fechas en una sola lista',
      ],
    },
    {
      name: 'Un escritorio en una empresa grande',
      summary: 'Alguien salió con permiso, y Charles cubrió el puesto por dos meses.',
      done: [
        'Miles de fotos comparadas con los expedientes',
        'Un reporte diario, enviado a tiempo',
        'Cientos de extensiones de alquiler con seguimiento',
        'Una guía escrita para quien viniera después',
      ],
    },
    {
      name: 'La recepción de un edificio de apartamentos',
      summary: 'Charles trabajaba ahí, y arregló lo que siempre salía mal.',
      done: [
        'Llaves que volvieron a coincidir con sus fichas',
        'Datos viejos de residentes corregidos',
        'Montones de notas viejas reducidos a lo que alguien leería',
        'Bitácoras rehechas para que cualquiera pudiera llenarlas',
      ],
      planned: [
        'Un correo compartido y una sola bitácora para todos los turnos',
      ],
    },
    {
      name: 'Zyon Pro Services',
      summary: 'Una empresa de limpieza comercial que necesitaba un lugar adonde mandar a la gente.',
      done: [
        'Sitio web escrito, diseñado y hecho',
        'Un botón para llamar y un formulario de cotización',
        'Su propia dirección en internet',
        'Preparado para que Google lo encuentre',
      ],
      link: { href: '/zyon', label: 'Ver el sitio de Zyon (en inglés)' },
      picture: { src: '/hub/zyon-site.webp', alt: 'La parte de arriba del sitio de Zyon Pro Services' },
    },
    {
      name: 'Un consultorio pequeño',
      summary: 'La dueña atiende pacientes. El papeleo seguía esperando.',
      done: [
        'Reporte anual del estado enviado',
        'Una sola lista de todo lo que el negocio tiene que mantener al día',
        'Todo explicado en audios cortos, en dos idiomas',
      ],
      planned: [
        'Un sitio web en dos idiomas',
      ],
    },
    {
      name: 'El primer sitio web de un estudio',
      summary: 'Un estudio nuevo que necesitaba un lugar adonde mandar a la gente.',
      done: [
        'Sitio web diseñado y escrito',
      ],
      planned: [
        'Terminado con las notas de la dueña y puesto en línea',
        'Un artista de verdad encontrado para el logo',
        'Citas en línea funcionando',
      ],
    },
    {
      name: 'Un gerente con demasiado en el escritorio',
      summary: 'El trabajo se iba a casa todas las noches.',
      done: [],
      planned: [
        'Reglas de la empresa leídas primero, y respetadas',
        'El reporte semanal convertido en plantilla',
        'Atajos de hojas de cálculo practicados con números inventados',
        'Proveedores y reglas buscados en fuentes públicas',
        'Citas, cuentas y el carro resueltos',
      ],
    },
    {
      name: 'Un cambio de carrera',
      summary: 'Una pregunta grande, y nada de tiempo para investigar.',
      done: [],
      planned: [
        'Carreras comparadas lado a lado',
        'Lo que pide cada una, en una sola página',
        'Papeleo del préstamo estudiantil revisado',
        'IA configurada en el teléfono, y cómo usarla',
      ],
    },
    {
      name: 'Un videojuego en la cabeza de alguien',
      summary: 'Un mundo entero con su historia, y sin saber por dónde empezar.',
      done: [],
      planned: [
        'La historia y su mundo organizados en un solo lugar',
        'IA configurada para no perder ningún detalle',
        'Comunidades de creadores de juegos, para aprender',
        'Un plan en pasos pequeños',
        'Sesiones de trabajo juntos para no parar',
      ],
    },
  ],
  draftNote: 'Un borrador para planear. Parte del trabajo de esta lista todavía está por delante.',
}
