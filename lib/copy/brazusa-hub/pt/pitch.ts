import type { HubCopy } from '../types'

// Same facts and same limits as en/pitch.ts; see the note there.
export const pitch: Pick<HubCopy, 'why' | 'us' | 'ai' | 'job' | 'school'> = {
  why: {
    title: 'Mais do que um assistente',
    body: 'Um assistente tem duas mãos e um limite de horas no dia. Com a gente são duas pessoas, as ferramentas que elas criaram, e a IA fazendo a parte demorada.',
    reasons: [
      { title: 'Um de nós vai até você', detail: 'O Charles não trabalha das nove às cinco. Ele pode sentar na sua cozinha numa terça, ou passar o dia inteiro num problema só.' },
      { title: 'Um de nós mantém tudo andando', detail: 'O Vitor trabalha online do Brasil e cuida do dia a dia. Se o serviço pede mais gente, a gente traz a pessoa certa.' },
      { title: 'A IA faz a parte demorada', detail: 'Ler, separar, comparar, rascunhar. Depois uma pessoa confere, antes de chegar em você.' },
    ],
    close: 'É assim que duas pessoas dão conta de tanta coisa, por menos do que contratar alguém em tempo integral.',
  },
  us: {
    title: 'Com quem você fala',
    people: [
      {
        name: 'Charles',
        role: 'Região de Boston, pessoalmente e online',
        body: [
          'Eu leio a sua mensagem, planejo o trabalho, e é para mim que você liga se algo der errado.',
          'Já fiz software na Wayfair e depois cuidei das operações de uma empresa de limpeza. Então eu já criei as ferramentas, e também já fui a pessoa que sofre para usar.',
        ],
        languages: 'Inglês, português, espanhol',
        photo: 'A foto do Charles vai aqui',
      },
      {
        name: 'Vitor',
        role: 'Brasil, online',
        body: [
          'Meu parceiro nisso. Trabalhamos juntos desde janeiro de 2023, e quase tudo que você vê aqui a gente fez entre nós dois.',
          'Ele vem da programação e dos dados. Fez o banco de dados que uma empresa inteira usa, e mantém a agenda, os invoices e as mensagens dos clientes dela em dia.',
        ],
        languages: 'Português, inglês',
        photo: 'A foto do Vitor vai aqui',
      },
    ],
    more: 'A Clara também trabalha online com a gente.',
    language: 'Fala outro idioma? Também dá. A gente usa IA para traduzir, e quando o trabalho é constante podemos trazer alguém que fale a sua língua.',
    privacy: 'O que você passa para a gente continua sendo seu. Só vê quem está trabalhando nisso.',
    hours: 'O horário em que a gente responde vai aqui',
  },
  ai: {
    title: 'Você não precisa entender de IA. A gente já entende.',
    body: 'Pense na gente como quem fica no meio. Você diz o que precisa do seu jeito, a gente lida com a IA, e você recebe algo que dá para usar.',
    items: [
      { title: 'A gente usa por você', detail: 'Manda um áudio. A gente escolhe a ferramenta, faz o trabalho e confere o que volta.' },
      { title: 'A gente configura com você', detail: 'No seu celular ou computador, com o seu tipo de trabalho. Você sai sabendo o que perguntar.' },
      { title: 'A gente cria com ela', detail: 'Um site, um aplicativo pequeno, uma planilha que se preenche sozinha. A gente já fazia antes da IA, e agora faz mais rápido.' },
      { title: 'A gente avisa quando não usar', detail: 'Tem coisa que não deve ir para uma IA, e às vezes ela erra com toda a certeza. A gente sabe onde olhar.' },
    ],
    builtTitle: 'O que a gente criou e usa',
    built: [
      'O aplicativo que uma empresa de limpeza usa no dia a dia',
      'Um banco de dados com os serviços, as equipes e os invoices dela',
      'Uma ferramenta que transforma áudio em texto, em três línguas',
      'Um scanner que deixa papel antigo fácil de pesquisar',
      'Um aplicativo para organizar mais de 30 mil fotos da nossa própria família',
      'Sites, inclusive este',
    ],
    send: 'Pergunte sobre IA',
    ask: 'Quero ajuda com IA.',
  },
  job: {
    title: 'Trabalho demais na sua mesa?',
    body: 'Você cuida de um prédio, de uma equipe ou de um sistema que mais ninguém entende, e isso vai com você para casa. A gente tira muito disso de você sem ver nada que seja da sua empresa.',
    ruleTitle: 'As regras da sua empresa vêm primeiro',
    rule: 'Sem arquivos da empresa, sem senhas, sem foto da tela. Se existe regra sobre ajuda de fora ou IA, a gente segue.',
    items: [
      { title: 'A gente pesquisa', detail: 'Fornecedores, regras, preços, como outras pessoas resolveram. Tudo de fonte pública.' },
      { title: 'A gente ensina as ferramentas que você já tem', detail: 'Excel, Outlook, os atalhos que ninguém te mostrou. O treino é com números inventados.' },
      { title: 'A gente ajuda você a criar a sua', detail: 'Uma lista, um modelo, uma ferramenta pequena que faz a parte chata. Você monta com a gente do lado, então ela é sua.' },
      { title: 'A gente cuida do resto da sua vida', detail: 'Consultas, contas, o carro, a viagem. Nada disso é da conta da empresa.' },
    ],
    inside: 'Se a sua empresa quiser contratar a gente, dá para trabalhar com os arquivos de verdade, com o acesso e os limites que ela definir.',
    send: 'Conta sobre o seu trabalho',
    ask: 'Tenho trabalho demais na minha mesa.',
  },
  school: {
    title: 'Aluno já usa IA. A gente ensina a aprender com ela.',
    body: 'Qualquer nível, do ensino fundamental a quem volta a estudar aos cinquenta.',
    quote: 'Peça para o treinador dar apoio, não para levantar o peso por você.',
    quoteBy: 'Charles, para um aluno neste semestre',
    items: [
      { title: 'Treino a partir dos próprios erros', detail: 'Manda as provas antigas. A gente cria questões novas em cima do que deu errado.' },
      { title: 'O simulado, primeiro no papel', detail: 'Números novos, e nada de olhar a resposta antes de tentar.' },
      { title: 'IA que explica', detail: 'Ele pergunta sobre a questão que errou. Não pede a resposta da que é para entregar.' },
      { title: 'Anotações viram jogo de perguntas', detail: 'As que ele erra aparecem primeiro.' },
      { title: 'Um assunto por dia', detail: 'Um plano que termina na véspera da prova, com tempo para dormir.' },
      { title: 'Em voz alta', detail: 'Slides, uma ficha só, e um ensaio antes de falar na frente da turma.' },
    ],
    rule: 'O trabalho é do aluno, e a gente segue as regras de IA de cada matéria.',
    send: 'Conta sobre o aluno',
    ask: 'Quero ajuda com os estudos.',
  },
}
