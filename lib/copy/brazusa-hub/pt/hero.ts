import type { HubCopy } from '../types'

export const hero: HubCopy['hero'] = {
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
    {
      tab: 'Escola',
      lines: ['Os prazos,', 'os estudos,', 'os formulários.'],
      pile: ['Prova na sexta', 'Inscrição até domingo', 'Posso usar IA nisso?', 'Anotações de três aulas', 'Escolher as matérias'],
    },
    {
      tab: 'IA',
      lines: ['Os aplicativos,', 'os ajustes,', 'a novidade.'],
      pile: ['Qual IA serve para mim?', 'Essa resposta está certa?', 'Configurar no meu celular', 'Posso colar isso aqui?', 'Usar para mais que o Google'],
    },
    {
      tab: 'Vida',
      lines: ['O terapeuta,', 'a carreira,', 'a viagem.'],
      pile: ['Achar um terapeuta', 'Marcar o check-up', 'Ainda quero este emprego?', 'Uma coisa divertida no mês', 'Me cobra na sexta'],
    },
  ],
  lastLine: 'Deixa com a gente.',
  intro:
    'Você tem trabalho, negócio, família, às vezes em dois países. A gente pega o que está acumulando e resolve, em português, inglês ou espanhol.',
  tellUs: 'Conta o que você precisa',
  seeWork: 'Veja o que já fizemos',
  scenesLabel: 'Mostrar tarefas de',
  pileLabel: 'Uma pilha bagunçada de tarefas que se arruma e vai sendo resolvida',
}
