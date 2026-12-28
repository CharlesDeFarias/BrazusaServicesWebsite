import type { HubCopy } from '../types'

export const asks: HubCopy['asks'] = {
  title: 'O que está pesando aí?',
  intro: 'Toque na frase que parece com você e veja o que a gente faria.',
  send: 'Mandar esta para a gente',
  items: [
    {
      text: 'Ainda faço invoice de noite.',
      topic: 'business',
      inMessage: true,
      steps: [
        'Mostra como você faz hoje, mesmo que seja foto do caderno.',
        'A gente monta os invoices e manda do jeito que seus clientes já conhecem.',
        'A gente acompanha quem pagou e quem precisa de um lembrete.',
      ],
    },
    {
      text: 'Preciso de mais clientes e não tenho site.',
      topic: 'business',
      inMessage: true,
      steps: [
        'Conta o que você faz e onde trabalha. Um áudio já basta.',
        'A gente escreve, desenha e coloca no ar.',
        'A gente cadastra no Google, para quem está perto te achar e ligar.',
      ],
    },
    {
      text: 'Todo mundo fala de IA e eu não sei por onde começar.',
      topic: 'ai',
      inMessage: true,
      steps: [
        'Conta como é o seu dia. A gente acha os dois ou três lugares onde ela ajuda.',
        'A gente usa por você, ou configura e te mostra.',
        'Você recebe o resultado, conferido por uma pessoa.',
      ],
    },
    {
      text: 'Passo o domingo colocando o trabalho em dia.',
      topic: 'job',
      inMessage: true,
      steps: [
        'Mostra o que toma o seu tempo: e-mail, relatórios, agenda, retornos.',
        'A gente assume o que dá para passar, seguindo as regras da sua empresa.',
        'Toda semana você recebe uma lista curta: feito, esperando, precisa de você.',
      ],
    },
    {
      text: 'Chegou uma carta e não entendi o que estão pedindo.',
      topic: 'home',
      inMessage: true,
      steps: [
        'Manda uma foto dela.',
        'A gente explica o que diz, o que estão pedindo e até quando.',
        'A gente ajuda você a responder. Se precisar de advogado ou contador, a gente avisa.',
      ],
    },
    {
      text: 'Meu filho quer fazer faculdade e não sei por onde começar.',
      topic: 'school',
      inMessage: true,
      steps: [
        'Manda a lista de faculdades, se já tiver uma.',
        'A gente junta todos os prazos, formulários e documentos num lugar só.',
        'Seu filho escreve as redações. A gente cuida para o resto não atrasar.',
      ],
    },
    {
      text: 'Meus pais estão no Brasil e tudo passa por mim.',
      topic: 'family',
      inMessage: true,
      steps: [
        'A gente faz uma lista só: médicos, contas, celulares, para quem ligar.',
        'A gente marca, liga e acompanha, em português.',
        'Você recebe um resumo do que foi feito, e para de passar tudo por você.',
      ],
    },
    {
      text: 'Pago por coisa que nem uso.',
      topic: 'home',
      inMessage: true,
      steps: [
        'A gente olha com você as assinaturas e as contas do mês.',
        'Você recebe uma lista: manter, cancelar ou achar mais barato.',
        'Você decide, e a gente ajuda a cancelar.',
      ],
    },
    {
      text: 'Nada nesta casa conecta com nada.',
      topic: 'home',
      inMessage: true,
      steps: [
        'Conta o que você tem. Foto das caixas e dos cabos ajuda.',
        'A gente põe o Wi-Fi, a TV, a impressora e os celulares para funcionar juntos.',
        'As senhas ficam anotadas num lugar que você consegue achar.',
      ],
    },
    {
      text: 'Tenho uma decisão grande para tomar e nenhum tempo para pesquisar.',
      topic: 'other',
      inMessage: true,
      steps: [
        'Conta o que você está decidindo e o que te preocupa.',
        'A gente pesquisa preços, regras, avaliações e o que pode dar errado.',
        'Você recebe uma página com as opções lado a lado. Quem escolhe é você.',
      ],
    },
    { text: 'É outra coisa.', topic: 'other', inMessage: false, steps: [] },
  ],
}
