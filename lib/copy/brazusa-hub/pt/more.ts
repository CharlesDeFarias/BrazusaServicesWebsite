import type { HubCopy } from '../types'

// Same facts and same limits as en/more.ts; see the note there.
export const more: Pick<HubCopy, 'ideas' | 'faq'> = {
  ideas: {
    title: 'E tudo mais que você pode passar para a gente',
    intro: 'Uma parte a gente faz toda semana, outra a gente adoraria fazer por você. Toque em tudo que tem a ver com você e a gente diz por onde começaria.',
    groups: [
      {
        name: 'Seu negócio',
        topic: 'business',
        items: ['Invoices e quem ainda te deve', 'Agenda e listas do dia', 'Horas da equipe', 'Anúncios de vaga e entrevistas', 'Mensagens dos clientes', 'Um site ou loja online', 'Aparecer no Google', 'Papelada do estado', 'Preparar tudo para o contador', 'Largar um programa caro demais'],
        reply: 'No negócio, mostra como você faz hoje, mesmo que seja no caderno. A gente assumiria primeiro uma tarefa da semana, para você sentir a diferença antes de passar mais.',
      },
      {
        name: 'Seu trabalho',
        topic: 'job',
        items: ['Planilhas', 'Um relatório que você faz toda semana', 'E-mail e agenda', 'Aprender as ferramentas que você já tem', 'Uma ferramenta pequena só sua', 'Currículo e LinkedIn', 'Procurar emprego', 'Trabalhar online pela primeira vez'],
        reply: 'No trabalho, conta qual parte da semana você mais detesta e o que a sua empresa permite. A gente começaria por ela, sem usar nenhum arquivo da empresa.',
      },
      {
        name: 'Sua casa',
        topic: 'home',
        items: ['Cartas e contas', 'Assinaturas que você não usa', 'Planos de internet e celular', 'Wi-Fi, TV e câmeras', 'Papéis antigos escaneados', 'Vender um carro', 'Uma compra grande', 'Cartas do seguro'],
        reply: 'Na casa, manda foto da pilha. A gente separaria o que é urgente, o que pode esperar e o que é lixo.',
      },
      {
        name: 'Sua família',
        topic: 'family',
        items: ['Consultas médicas', 'Alguém junto para traduzir', 'Pais em outro país', 'Uma mudança', 'Fotos escaneadas e organizadas', 'Álbuns, impressos ou online', 'Celular para os avós'],
        reply: 'Na família, conta para quem é e quem deve receber notícias. A gente faria uma lista só, que todos podem ver, e começaria a ligar.',
      },
      {
        name: 'Escola',
        topic: 'school',
        items: ['Uma prova chegando', 'Um plano de estudo', 'Usar IA sem colar', 'Entrar na faculdade', 'Escolher as matérias', 'Uma apresentação', 'Voltar a estudar'],
        reply: 'Na escola, manda o programa da matéria e o que foi corrigido por último. A gente montaria o treino em cima do que deu errado.',
      },
      {
        name: 'Só para você',
        topic: 'goals',
        items: ['Planejar uma viagem', 'Achar um médico', 'Achar um terapeuta', 'Metas que dá para cumprir', 'Uma rotina que sirva para você', 'Mais do que te faz feliz', 'O projeto que você vive adiando', 'Uma decisão grande'],
        reply: 'Para você, primeiro uma conversa: o que você quer mais na vida e o que sempre atrapalha. Você sairia com um plano curto e alguém acompanhando.',
      },
    ],
    replyTitle: 'Por onde a gente começaria',
    send: 'Mandar estas para a gente',
    clear: 'Limpar',
    note: 'Escolhi',
  },
  faq: {
    title: 'Perguntas comuns',
    items: [
      { title: 'O meu caso é pequeno demais?', detail: 'Não. Uma carta ou uma ligação é um bom jeito de experimentar.' },
      { title: 'Quanto custa?', detail: 'Depende do trabalho, então a gente olha primeiro. Você recebe um preço antes de começar qualquer coisa. Se não quiser, acabou ali.' },
      { title: 'Quem faz o trabalho?', detail: 'O Charles, o Vitor ou a Clara. Se outra pessoa for ver as suas coisas, a gente avisa antes.' },
      { title: 'Vocês colocam minhas coisas particulares na IA?', detail: 'Só quando ajuda no seu trabalho. Se preferir que não, fala com a gente e fazemos essa parte na mão.' },
      { title: 'Minha empresa tem regras rígidas. Dá para ajudar?', detail: 'Dá. A gente trabalha sem os arquivos, as senhas ou fotos da tela dela. Se ela não permite nenhuma ajuda de fora, ainda dá para cuidar das coisas de casa.' },
      { title: 'Não falo inglês bem. Tem problema?', detail: 'Nenhum. A gente fala português e espanhol também. Em outras línguas usamos IA para traduzir, e para trabalho constante podemos procurar alguém que fale a sua.' },
      { title: 'Vocês vão até a minha casa?', detail: 'O Charles vai, na região de Boston. O resto a gente faz por telefone, WhatsApp ou vídeo.' },
      { title: 'O que vocês não fazem?', detail: 'Não somos advogados, contadores nem médicos, e não damos orientação de imigração. Não guardamos o seu dinheiro. A gente prepara os seus papéis e ajuda a achar a pessoa certa.' },
    ],
    other: 'Perguntar outra coisa',
  },
}
