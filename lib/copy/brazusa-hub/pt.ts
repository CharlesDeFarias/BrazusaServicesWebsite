import type { HubCopy } from './types'

// Brazilian Portuguese. Same facts and same limits as en.ts; see the note there.
// Written by Claude (an AI). Charles reads it before the page becomes the home page.
export const pt: HubCopy = {
  lang: 'pt-BR',
  meta: {
    title: 'Brazusa | A papelada, as ligações, o computador',
    description:
      'Ajuda para donos de negócio e famílias na região de Boston, em português e inglês. Conta o que está acumulando e a gente resolve.',
  },
  greeting: 'Oi! Vi o site de vocês.',
  header: { otherLanguage: 'English', otherLanguageShort: 'EN', call: 'Ligar' },
  hero: {
    headline: ['A papelada,', 'as ligações,', 'o computador.', 'Deixa com a gente.'],
    intro:
      'Você cuida do negócio, da casa e da família, às vezes em dois países. A gente pega o que está acumulando e resolve, em português ou inglês.',
    seeWork: 'Veja o que já fizemos',
    pile: ['Mandar os invoices', 'Carta da prefeitura', 'Médico da mãe, terça', 'Caiu o Wi-Fi de novo', 'Precisamos de um site'],
    pileLabel: 'Uma pilha bagunçada de tarefas que se arruma e vai sendo resolvida',
  },
  asks: {
    title: 'O que está pesando aí?',
    intro: 'Toque na frase que parece com você. Ela abre uma mensagem para a gente, com o texto pronto.',
    items: [
      { text: 'Ainda faço invoice de noite.', inMessage: true },
      { text: 'Preciso de mais clientes e não tenho site.', inMessage: true },
      { text: 'Chegou uma carta e não entendi o que estão pedindo.', inMessage: true },
      { text: 'Meus pais estão no Brasil e tudo passa por mim.', inMessage: true },
      { text: 'Pago por coisa que nem uso.', inMessage: true },
      { text: 'Nada nesta casa conecta com nada.', inMessage: true },
      { text: 'Tenho uma decisão grande para tomar e nenhum tempo para pesquisar.', inMessage: true },
      { text: 'É outra coisa.', inMessage: false },
    ],
  },
  services: {
    title: 'O que a gente assume',
    business: {
      title: 'Para o seu negócio',
      items: [
        { title: 'A parte do escritório', detail: 'Agenda, invoices e controle dos pagamentos da equipe.' },
        { title: 'O seu site', detail: 'Feito, atualizado e cadastrado no Google para o cliente te achar.' },
        { title: 'Mensagens dos clientes', detail: 'Lidas e respondidas, em inglês ou português.' },
        { title: 'Ferramentas que servem', detail: 'Se você trabalha com WhatsApp e caderno, a gente começa daí.' },
      ],
    },
    personal: {
      title: 'Para você e sua família',
      items: [
        { title: 'Cartas, formulários e contas', detail: 'A gente lê, explica o que estão pedindo e ajuda você a responder.' },
        { title: 'Consultas médicas', detail: 'Marcadas e anotadas, com alguém que fala as duas línguas.' },
        { title: 'Celular, TV e câmeras', detail: 'Tudo funcionando, com senhas que você consegue achar depois.' },
        { title: 'Pais e avós', detail: 'Aqui ou no Brasil. Uma pessoa só para chamar, e você sabe o que foi feito.' },
        { title: 'As coisas grandes', detail: 'Uma mudança, uma viagem, uma compra grande. A gente pesquisa e mostra as opções.' },
      ],
    },
  },
  work: {
    title: 'O que já fizemos',
    cases: [
      {
        name: 'Brazusa Cleaning',
        summary: 'Cuidamos da parte do escritório de uma empresa de limpeza, num aplicativo que fizemos para ela.',
        tags: ['Agenda', 'Pagamentos', 'Invoices', 'Mensagens dos clientes'],
        link: { href: '/clean', label: 'Ver a Brazusa Cleaning (em inglês)' },
      },
      {
        name: 'Zyon Pro Services',
        summary: 'Um site para uma empresa de limpeza comercial, para o cliente ligar para o dono ou pedir orçamento.',
        tags: ['Site', 'Pedidos de orçamento'],
        link: { href: '/zyon', label: 'Ver o site da Zyon (em inglês)' },
      },
      {
        name: 'Geny e Osvaldo',
        summary: 'Duas pessoas voltando para o Brasil, e tudo que precisa acontecer antes.',
        tags: ['Médicos', 'Celulares', 'Documentos', 'Contêiner'],
      },
    ],
  },
  how: {
    title: 'Como funciona',
    steps: [
      { title: 'Conta o que está acontecendo', detail: 'Pode ser por áudio. Pode ser uma foto da carta.' },
      { title: 'A gente pesquisa primeiro', detail: 'Depois pergunta só o que não deu para descobrir.' },
      { title: 'Você recebe um plano e um preço', detail: 'Antes de começar qualquer coisa. Se não quiser, acabou ali.' },
      { title: 'A gente faz e mostra', detail: 'Você vê o que foi feito e o que falta.' },
    ],
    payment: 'Projeto é metade no começo e metade na entrega. Ajuda contínua é por mês.',
  },
  people: {
    title: 'Com quem você fala',
    body: [
      'Charles, aqui na região de Boston. Vitor e Clara trabalham com ele online.',
      'Falamos português, inglês e espanhol. Use o que for mais fácil para você.',
    ],
  },
  doors: {
    title: 'Veio por causa de limpeza?',
    items: [
      { href: '/clean', name: 'Brazusa Cleaning', detail: 'Casas, imóveis de temporada, escritórios e prédios' },
      { href: '/zyon', name: 'Zyon Pro Services', detail: 'Espaços comerciais e eventos' },
    ],
    other: 'Pintura, azulejo ou outra coisa em casa? Pergunta. Se a gente conhecer alguém bom, a gente fala.',
  },
  contact: {
    title: 'O que vem primeiro?',
    body: 'Manda uma coisa só. A gente responde e segue dali.',
    text: 'Mandar mensagem',
    whatsapp: 'Chamar no WhatsApp',
    call: 'Ligar',
    email: 'Mandar e-mail',
  },
  footer: 'Brazusa. Região de Boston, e online em qualquer lugar.',
}
