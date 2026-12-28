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
    scenes: [
      {
        tab: 'Tudo',
        lines: ['A papelada,', 'as ligações,', 'o computador.'],
        pile: ['Mandar os invoices', 'Carta da prefeitura', 'Médico da mãe, terça', 'Caiu o Wi-Fi de novo', 'Precisamos de um site'],
      },
      {
        tab: 'Trabalho',
        lines: ['Os invoices,', 'a agenda,', 'o site.'],
        pile: ['Mandar os invoices', 'Quem trabalha segunda?', 'Cliente quer orçamento', 'O formulário do seguro', 'O site está desatualizado'],
      },
      {
        tab: 'Casa',
        lines: ['As cartas,', 'as contas,', 'o Wi-Fi.'],
        pile: ['Carta da prefeitura', 'Seguro do carro vencendo', 'Uma conta com valor estranho', 'Caiu o Wi-Fi de novo', 'A senha, de novo'],
      },
      {
        tab: 'Família',
        lines: ['Os médicos,', 'os celulares,', 'a mudança.'],
        pile: ['Médico da mãe, terça', 'Alguém para traduzir', 'Celular que funcione lá', 'O que vai no contêiner', 'Passagem para dois'],
      },
    ],
    lastLine: 'Deixa com a gente.',
    intro:
      'Você cuida do negócio, da casa e da família, às vezes em dois países. A gente pega o que está acumulando e resolve, em português ou inglês.',
    seeWork: 'Veja o que já fizemos',
    scenesLabel: 'Mostrar tarefas de',
    pileLabel: 'Uma pilha bagunçada de tarefas que se arruma e vai sendo resolvida',
  },
  asks: {
    title: 'O que está pesando aí?',
    intro: 'Toque na frase que parece com você e veja o que a gente faria.',
    send: 'Mandar esta para a gente',
    items: [
      {
        text: 'Ainda faço invoice de noite.',
        inMessage: true,
        steps: [
          'Mostra como você faz hoje, mesmo que seja foto do caderno.',
          'A gente monta os invoices e manda do jeito que seus clientes já conhecem.',
          'A gente acompanha quem pagou e quem precisa de um lembrete.',
        ],
      },
      {
        text: 'Preciso de mais clientes e não tenho site.',
        inMessage: true,
        steps: [
          'Conta o que você faz e onde trabalha. Um áudio já basta.',
          'A gente escreve, desenha e coloca no ar.',
          'A gente cadastra no Google, para quem está perto te achar e ligar.',
        ],
      },
      {
        text: 'Chegou uma carta e não entendi o que estão pedindo.',
        inMessage: true,
        steps: [
          'Manda uma foto dela.',
          'A gente explica o que diz, o que estão pedindo e até quando.',
          'A gente ajuda você a responder. Se precisar de advogado ou contador, a gente avisa.',
        ],
      },
      {
        text: 'Meus pais estão no Brasil e tudo passa por mim.',
        inMessage: true,
        steps: [
          'A gente faz uma lista só: médicos, contas, celulares, para quem ligar.',
          'A gente marca, liga e acompanha, em português.',
          'Você recebe um resumo do que foi feito, e para de passar tudo por você.',
        ],
      },
      {
        text: 'Pago por coisa que nem uso.',
        inMessage: true,
        steps: [
          'A gente olha com você as assinaturas e as contas do mês.',
          'Você recebe uma lista: manter, cancelar ou achar mais barato.',
          'Você decide, e a gente ajuda a cancelar.',
        ],
      },
      {
        text: 'Nada nesta casa conecta com nada.',
        inMessage: true,
        steps: [
          'Conta o que você tem. Foto das caixas e dos cabos ajuda.',
          'A gente põe o Wi-Fi, a TV, a impressora e os celulares para funcionar juntos.',
          'As senhas ficam anotadas num lugar que você consegue achar.',
        ],
      },
      {
        text: 'Tenho uma decisão grande para tomar e nenhum tempo para pesquisar.',
        inMessage: true,
        steps: [
          'Conta o que você está decidindo e o que te preocupa.',
          'A gente pesquisa preços, regras, avaliações e o que pode dar errado.',
          'Você recebe uma página com as opções lado a lado. Quem escolhe é você.',
        ],
      },
      { text: 'É outra coisa.', inMessage: false, steps: [] },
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
        name: 'Um dono de negócio, fora do expediente',
        summary: 'Ele cuida das equipes o dia inteiro. As cartas em casa não esperam.',
        done: [
          'Cartas abertas, separadas e escaneadas',
          'Contas da casa e vencimentos acompanhados',
          'Cartas do seguro do carro vistas e resolvidas',
          'Cartas de imposto lidas e explicadas',
          'Descontos de luz e gás pesquisados',
          'Plano de internet de casa escolhido',
        ],
      },
      {
        name: 'A mudança de um casal para o Brasil',
        summary: 'Duas pessoas, dois países, e muita coisa que precisava acontecer antes.',
        done: [
          'Médicos marcados, com alguém junto que fala as duas línguas',
          'Papéis assinados e com notário',
          'Celulares e TV configurados',
          'Tudo que vai no contêiner numa lista só',
          'Carros vendidos, contas organizadas',
          'Passagens e dia da viagem planejados',
        ],
      },
      {
        name: 'Brazusa Cleaning',
        summary: 'Cuidamos da parte do escritório de uma empresa de limpeza, num aplicativo que fizemos para ela.',
        done: [
          'As listas de limpeza do dia seguinte',
          'Pagamento da equipe calculado pelas mensagens de ponto',
          'Invoices enviados e acompanhados',
          'Mensagens dos clientes respondidas',
          'Seguro e papelada do estado',
          'Um site com pedido de orçamento',
        ],
        link: { href: '/clean', label: 'Ver a Brazusa Cleaning (em inglês)' },
      },
      {
        name: 'Zyon Pro Services',
        summary: 'Uma empresa de limpeza comercial que precisava de um lugar para mandar os clientes.',
        done: [
          'Site escrito, desenhado e feito',
          'Botão para ligar e formulário de orçamento',
          'Endereço próprio na internet',
          'Cadastrado para o Google encontrar',
        ],
        link: { href: '/zyon', label: 'Ver o site da Zyon (em inglês)' },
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
