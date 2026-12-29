import { asks } from './pt/asks'
import { drawer } from './pt/drawer'
import { hero } from './pt/hero'
import { more } from './pt/more'
import { pitch } from './pt/pitch'
import { work } from './pt/work'
import type { HubCopy } from './types'

// Brazilian Portuguese. Same facts and same limits as en.ts; see the note there.
// Written by Claude (an AI). Charles reads it before the page becomes the home page.
export const pt: HubCopy = {
  lang: 'pt-BR',
  meta: {
    title: 'Brazusa Services | Todo mundo tem algo parado',
    description:
      'Ajuda para donos de negócio, quem trabalha em escritório, estudantes e famílias, na região de Boston e online. Em português, inglês e espanhol.',
  },
  greeting: 'Oi! Vi o site de vocês.',
  header: { language: 'Idioma', contact: 'Contato', theme: 'Trocar as cores' },
  nav: {
    label: 'Partes da página',
    items: {
      plate: 'O que está pesando',
      ai: 'Mais do que IA',
      us: 'Quem somos',
      work: 'O que já fizemos',
      ideas: 'Tudo mais',
      job: 'Seu trabalho',
      school: 'Escola',
      creative: 'Criação',
      how: 'Como funciona',
      faq: 'Perguntas',
      services: 'Serviços',
    },
  },
  places: {
    life: 'Mais para a sua vida',
    school: 'Como a gente ajuda na escola',
    family: 'Mais para a sua família',
    home: 'Mais para a sua casa',
    business: 'Mais para o seu negócio',
    job: 'Como a gente ajuda no trabalho',
    creative: 'Como a gente ajuda na criação',
    ai: 'Como a gente usa IA',
    other: 'Ver a lista completa',
  },
  picks: {
    title: 'Sua lista',
    add: 'Pôr na minha lista',
    send: 'Mandar estas para a gente',
    sendOne: 'Mandar esta para a gente',
    clear: 'Limpar',
    note: 'Escolhi:',
    case: 'Ver um que já fizemos',
    all: 'Mostrar tudo',
    less: 'Mostrar menos',
    more: 'Quero saber mais',
    remove: 'Tirar da lista',
    browse: 'Escolher na lista completa',
  },
  media: {
    video: 'O vídeo de apresentação vai aqui',
    videoNote: 'Uns 90 segundos: quem somos e como funciona.',
    title: 'Prefere ouvir?',
    audio: 'Uma versão falada desta página vai aqui. Uma parte curta por seção, em cada idioma.',
    part: 'O áudio vai aqui',
  },
  hero,
  asks,
  work,
  drawer,
  ...pitch,
  ...more,
  how: {
    title: 'Como funciona',
    steps: [
      { title: 'Conta o que está acontecendo', detail: 'Pode ser por áudio. Pode ser uma foto da carta.' },
      { title: 'A gente pesquisa primeiro', detail: 'Depois pergunta só o que não deu para descobrir.' },
      { title: 'Você recebe um plano e um preço', detail: 'Antes de começar qualquer coisa. Se não quiser, acabou ali.' },
      { title: 'A gente faz e mostra', detail: 'Você vê o que foi feito e o que falta.' },
    ],
    ways: [
      { title: 'Uma coisa só', detail: 'Uma carta, um formulário, uma ligação.' },
      { title: 'Um projeto', detail: 'Um site, uma mudança, uma bagunça para organizar.' },
      { title: 'Todo mês', detail: 'Invoices, cartas, agenda, compromissos.' },
    ],
    payment: 'Projeto é metade no começo e metade na entrega. Ajuda contínua é por mês.',
  },
  doors: {
    title: 'Serviços como limpeza',
    intro: 'Empresas com quem a gente trabalha. Toque numa para ver a página (em inglês).',
    items: [
      { href: '/clean', name: 'Brazusa Cleaning', detail: 'Casas, imóveis de temporada, escritórios e prédios' },
      { href: '/zyon', name: 'Zyon Pro Services', detail: 'Espaços comerciais e eventos' },
    ],
    soonTitle: 'Em breve',
    soon: ['Pintura', 'Construção e reforma', 'Clínicas de saúde e beleza', 'Estúdios de arte e bem-estar'],
    other: 'Pintura, azulejo ou outra coisa em casa? Pergunta. Se a gente conhecer alguém bom, a gente fala.',
  },
  contact: {
    title: 'O que vem primeiro?',
    body: 'Manda uma coisa só, a qualquer hora. A gente responde e segue dali.',
    whatsapp: 'Chamar no WhatsApp',
    call: 'Ligar',
  },
  footer: 'Brazusa Services. Região de Boston, e online em qualquer lugar.',
}
