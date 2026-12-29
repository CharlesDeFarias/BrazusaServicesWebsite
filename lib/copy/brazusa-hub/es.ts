import { asks } from './es/asks'
import { drawer } from './es/drawer'
import { hero } from './es/hero'
import { more } from './es/more'
import { pitch } from './es/pitch'
import { work } from './es/work'
import type { HubCopy } from './types'

// Latin American Spanish. Same facts and same limits as en.ts; see the note there.
// Written by Claude (an AI). Someone who speaks it natively should read it before the page becomes the home page.
export const es: HubCopy = {
  lang: 'es',
  meta: {
    title: 'Brazusa Services | Todos tenemos algo pendiente',
    description:
      'Ayuda para dueños de negocio, gente de oficina, estudiantes y familias, en el área de Boston y en línea. En español, inglés y portugués.',
  },
  greeting: '¡Hola! Vi su sitio web.',
  header: { language: 'Idioma', contact: 'Contacto', theme: 'Cambiar los colores' },
  nav: {
    label: 'Partes de la página',
    items: {
      plate: 'Lo que tienes encima',
      ai: 'Más que IA',
      us: 'Quiénes somos',
      work: 'Lo que hemos hecho',
      ideas: 'Todo lo demás',
      job: 'Tu trabajo',
      school: 'Escuela',
      creative: 'Creación',
      how: 'Cómo funciona',
      faq: 'Preguntas',
      services: 'Servicios',
    },
  },
  places: {
    life: 'Más para tu vida',
    school: 'Cómo ayudamos con la escuela',
    family: 'Más para tu familia',
    home: 'Más para tu casa',
    business: 'Más para tu negocio',
    job: 'Cómo ayudamos en el trabajo',
    creative: 'Cómo ayudamos a crear',
    ai: 'Cómo usamos la IA',
    other: 'Ver la lista completa',
  },
  picks: {
    title: 'Tu lista',
    add: 'Poner en mi lista',
    send: 'Mandarnos estas',
    sendOne: 'Mandarnos esta',
    clear: 'Borrar',
    note: 'Escogí:',
    case: 'Ver uno que ya hicimos',
    all: 'Mostrar todo',
    less: 'Mostrar menos',
    more: 'Cuéntame más',
    remove: 'Quitar de la lista',
    browse: 'Escoger de la lista completa',
  },
  media: {
    video: 'El video de presentación va aquí',
    videoNote: 'Unos 90 segundos: quiénes somos y cómo funciona.',
    title: '¿Prefieres escuchar?',
    audio: 'Una versión hablada de esta página va aquí. Una parte corta por sección, en cada idioma.',
    part: 'El audio va aquí',
  },
  hero,
  asks,
  work,
  drawer,
  ...pitch,
  ...more,
  how: {
    title: 'Cómo funciona',
    steps: [
      { title: 'Cuéntanos qué pasa', detail: 'Puede ser un audio. Puede ser una foto de la carta.' },
      { title: 'Primero investigamos', detail: 'Después te preguntamos solo lo que no pudimos averiguar.' },
      { title: 'Recibes un plan y un precio', detail: 'Antes de empezar nada. Si dices que no, ahí termina.' },
      { title: 'Lo hacemos y te mostramos', detail: 'Ves lo que se hizo y lo que falta.' },
    ],
    ways: [
      { title: 'Una sola cosa', detail: 'Una carta, un formulario, una llamada.' },
      { title: 'Un proyecto', detail: 'Un sitio web, una mudanza, un desorden que hay que arreglar.' },
      { title: 'Cada mes', detail: 'Facturas, cartas, horarios, tu calendario.' },
    ],
    payment: 'Los proyectos se pagan mitad al empezar y mitad al terminar. La ayuda continua es por mes.',
  },
  doors: {
    title: 'Servicios como limpieza',
    intro: 'Empresas con las que trabajamos. Toca una para ver su página (en inglés).',
    items: [
      { href: '/clean', name: 'Brazusa Cleaning', detail: 'Casas, alquileres, oficinas y edificios' },
      { href: '/zyon', name: 'Zyon Pro Services', detail: 'Espacios comerciales y eventos' },
    ],
    soonTitle: 'Muy pronto',
    soon: ['Pintura', 'Construcción y remodelación', 'Clínicas de salud y belleza', 'Estudios de arte y bienestar'],
    other: '¿Pintura, azulejo u otra cosa en la casa? Pregúntanos. Si conocemos a alguien bueno, te decimos.',
  },
  contact: {
    title: '¿Qué va primero?',
    body: 'Manda una sola cosa, a cualquier hora. Te contestamos y seguimos de ahí.',
    whatsapp: 'Escríbenos por WhatsApp',
    call: 'Llamar',
  },
  footer: 'Brazusa Services. Área de Boston, y en línea en cualquier lugar.',
}
