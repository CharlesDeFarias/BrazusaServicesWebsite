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
  header: { language: 'Idioma', contact: 'Contacto' },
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
    title: '¿Vienes por limpieza?',
    items: [
      { href: '/clean', name: 'Brazusa Cleaning', detail: 'Casas, alquileres, oficinas y edificios' },
      { href: '/zyon', name: 'Zyon Pro Services', detail: 'Espacios comerciales y eventos' },
    ],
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
