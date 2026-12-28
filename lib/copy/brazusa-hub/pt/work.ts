import type { HubCopy } from '../types'

// Same facts and same limits as en/work.ts; see the note there.
export const work: HubCopy['work'] = {
  title: 'O que já fizemos',
  cases: [
    {
      name: 'Brazusa Cleaning',
      summary: 'Cuidamos da parte do escritório de uma empresa de limpeza, num aplicativo que fizemos para ela.',
      done: [
        'QuickBooks substituído: a gente cuida das contas do dia a dia, o contador faz o resto',
        'A maior parte das mensagens do dia a dia com os clientes',
        'O aplicativo que um cliente grande exige, para as equipes não precisarem lidar com ele',
        'As equipes só mandam mensagem no WhatsApp: sem ligação atrás de ligação, sem aplicativo para aprender, a gente cuida do sistema',
        'As listas de limpeza do dia seguinte',
        'Anúncios de vaga, entrevistas e dias de teste',
        'As horas da equipe somadas toda semana para o pagamento',
        'O vai e vem com o contador, o seguro e o banco',
        'Um site com pedido de orçamento',
      ],
      link: { href: '/clean', label: 'Ver a Brazusa Cleaning (em inglês)' },
    },
    {
      name: 'Um dono de negócio, fora do expediente',
      summary: 'Ele cuida das equipes o dia inteiro. As cartas em casa não esperam.',
      done: [
        'Cartas abertas, separadas e escaneadas',
        'Contas da casa e vencimentos acompanhados',
        'Cartas do seguro do carro vistas e resolvidas',
        'Contratos e cartas de imposto lidos e explicados',
        'Descontos de luz e gás pesquisados',
        'Plano de internet de casa escolhido',
      ],
    },
    {
      name: 'A mudança de um casal para o Brasil',
      summary: 'Duas pessoas, dois países, e muita coisa que precisava acontecer antes.',
      done: [
        'Médicos marcados, com alguém junto que fala as duas línguas',
        'Perguntas escritas antes de cada consulta, e um resumo simples depois',
        'Papéis preparados, assinados e com notário',
        'Celulares, planos e uma TV mais simples escolhidos',
        'Tudo que vai no contêiner numa lista só',
        'Um carro antigo vendido e contas esquecidas encontradas',
        'Preços de frete e de passagem comparados',
      ],
    },
    {
      name: 'As fotos de uma família',
      summary: 'Décadas de fotos em papel e anos de fotos de celular, espalhadas por todo lado.',
      done: [
        'Milhares de fotos antigas escaneadas',
        'Mais de 30 mil fotos e vídeos reunidos num arquivo só',
        'Mais de 12 mil repetidas retiradas',
        'Tudo separado por data, lugar e acontecimento',
        'Um aplicativo nosso para escolher as melhores',
      ],
      planned: [
        'Todas as datas corrigidas e as melhores escolhidas',
        'Álbuns impressos para a família',
      ],
    },
    {
      name: 'Dois alunos de faculdade',
      summary: 'As provas finais estavam chegando: contabilidade, computação e ciências.',
      done: [
        'Provas antigas viraram questões novas para treinar',
        'Simulados feitos no papel',
        'Anotações de aula viraram jogo de perguntas',
        'Excel, uma fórmula de cada vez',
        'Apresentações ensaiadas em voz alta antes da aula',
        'Todos os prazos numa lista só',
      ],
    },
    {
      name: 'Uma mesa numa empresa grande',
      summary: 'Alguém saiu de licença, e o Charles cobriu o trabalho por dois meses.',
      done: [
        'Milhares de fotos conferidas com os registros',
        'Um relatório por dia, enviado na hora',
        'Centenas de renovações de aluguel acompanhadas',
        'Um guia escrito para quem viesse depois',
      ],
    },
    {
      name: 'A portaria de um prédio',
      summary: 'O Charles trabalhava lá e arrumou o que vivia dando errado.',
      done: [
        'Chaves conferidas de novo com os registros',
        'Cadastros antigos de moradores corrigidos',
        'Montes de anotações velhas reduzidos ao que alguém leria',
        'Registros do dia refeitos para qualquer um conseguir preencher',
      ],
      planned: [
        'Um e-mail compartilhado e um registro só para todos os turnos',
      ],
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
      picture: { src: '/hub/zyon-site.webp', alt: 'O começo do site da Zyon Pro Services' },
    },
    {
      name: 'Um consultório pequeno',
      summary: 'A dona cuida dos pacientes. A papelada ia ficando para depois.',
      done: [
        'Relatório anual do estado enviado',
        'Uma lista só com tudo que o negócio precisa manter em dia',
        'Tudo explicado em áudios curtos, em duas línguas',
      ],
      planned: [
        'Um site em duas línguas',
      ],
    },
    {
      name: 'O primeiro site de um estúdio',
      summary: 'Um estúdio novo que precisava de um lugar para mandar as pessoas.',
      done: [
        'Site desenhado e escrito',
      ],
      planned: [
        'Terminado com as notas da dona e colocado no ar',
        'Um artista de verdade encontrado para o logo',
        'Agendamento online funcionando',
      ],
    },
    {
      name: 'Um gerente com coisa demais na mesa',
      summary: 'O trabalho ia para casa toda noite.',
      done: [],
      planned: [
        'Regras da empresa lidas primeiro, e seguidas',
        'O relatório da semana virou um modelo pronto',
        'Atalhos de planilha treinados com números inventados',
        'Fornecedores e regras pesquisados em fontes públicas',
        'Consultas, contas e o carro resolvidos',
      ],
    },
    {
      name: 'Uma mudança de carreira',
      summary: 'Uma dúvida grande, e nenhum tempo para pesquisar.',
      done: [],
      planned: [
        'Carreiras comparadas lado a lado',
        'O que cada uma pede, numa página só',
        'Papelada do empréstimo estudantil revisada',
        'IA configurada no celular, e como usar',
      ],
    },
    {
      name: 'Um jogo na cabeça de alguém',
      summary: 'Um mundo inteiro e a história dele, sem saber por onde começar.',
      done: [],
      planned: [
        'A história e o mundo organizados num lugar só',
        'IA configurada para não perder nenhum detalhe',
        'Comunidades de quem faz jogos, para aprender',
        'Um plano em passos pequenos',
        'Sessões de trabalho juntos para não parar',
      ],
    },
  ],
  draftNote: 'Um rascunho para planejar. Parte do trabalho desta lista ainda está pela frente.',
}
