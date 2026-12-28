import type { HubCopy } from '../types'

export const hero: HubCopy['hero'] = {
  scenes: [
    {
      tab: 'Tudo',
      lines: ['Todo mundo tem', 'algo parado.', 'A gente resolve.'],
      pile: ['Mandar os invoices', 'Carta da prefeitura', 'Médico da mãe, terça', 'Caiu o Wi-Fi de novo', 'Precisamos de um site'],
    },
    {
      tab: 'Vida',
      lines: ['Todo mundo tem', 'um plano parado.', 'A gente resolve.'],
      pile: ['Achar um terapeuta', 'Marcar o check-up', 'Ainda quero este emprego?', 'Uma coisa divertida no mês', 'Me cobra na sexta'],
    },
    {
      tab: 'Escola',
      lines: ['Todo mundo tem', 'prazo chegando.', 'A gente resolve.'],
      pile: ['Prova na sexta', 'Inscrição até domingo', 'Posso usar IA nisso?', 'Anotações de três aulas', 'Escolher as matérias'],
    },
    {
      tab: 'Família',
      lines: ['Todo mundo tem', 'consulta a marcar.', 'A gente resolve.'],
      pile: ['Médico da mãe, terça', 'Alguém para traduzir', 'Celular que funcione lá', 'O que vai no contêiner', 'Passagem para dois'],
    },
    {
      tab: 'Casa',
      lines: ['Todo mundo tem', 'carta sem abrir.', 'A gente resolve.'],
      pile: ['Carta da prefeitura', 'Seguro do carro vencendo', 'Uma conta com valor estranho', 'Caiu o Wi-Fi de novo', 'A senha, de novo'],
    },
    {
      tab: 'Trabalho',
      lines: ['Todo mundo tem', 'invoice atrasado.', 'A gente resolve.'],
      pile: ['Mandar os invoices', 'Quem trabalha segunda?', 'Cliente quer orçamento', 'O formulário do seguro', 'O site está desatualizado'],
    },
    {
      tab: 'IA',
      lines: ['Todo mundo tem', 'dúvida sobre IA.', 'A gente resolve.'],
      pile: ['Qual IA serve para mim?', 'Essa resposta está certa?', 'Configurar no meu celular', 'Posso colar isso aqui?', 'Usar para mais que o Google'],
    },
  ],
  intro: 'As horas que você perde e as chances que passam quase sempre são falta de alguém que simplesmente resolva. Somos o Charles e o Vitor, duas pessoas de verdade que resolvem.',
  languages: 'Falamos português, inglês e espanhol. Qualquer outro idioma também dá certo, com uma ferramenta de tradução no meio.',
  tellUs: 'Conta o que você precisa',
  seeWork: 'Veja o que já fizemos',
  scenesLabel: 'Mostrar tarefas de',
  pileLabel: 'Uma pilha bagunçada de tarefas que se arruma e vai sendo resolvida',
}
