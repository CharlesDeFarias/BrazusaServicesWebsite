import type { HubCopy } from '../types'

// Same facts and same limits as en/work.ts; see the note there.
export const work: HubCopy['work'] = {
  title: 'O que já fizemos',
  blank: 'Mais sobre isto vai aqui.',
  cases: [
    {
      id: 'cleaning',
      name: 'Brazusa Cleaning',
      summary: 'Cuidamos da parte do escritório de uma empresa de limpeza, num aplicativo que fizemos para ela.',
      done: [
        { text: 'QuickBooks substituído: a gente cuida das contas do dia a dia, o contador faz o resto', detail: 'Os invoices e os pagamentos ficam num sistema que a gente fez. O contador que eles já tinham faz o resto.' },
        { text: 'A maior parte das mensagens do dia a dia com os clientes', detail: 'Pedidos, mudanças de horário, dúvidas sobre um serviço. O dono entra quando importa.' },
        { text: 'O aplicativo que um cliente grande exige, para as equipes não precisarem lidar com ele', detail: 'Todo serviço precisa ser atualizado e fechado lá. A gente faz essa parte, para a equipe poder limpar.' },
        { text: 'As equipes só mandam mensagem no WhatsApp: sem ligação atrás de ligação, sem aplicativo para aprender, a gente cuida do sistema', detail: 'Eles mandam um texto ou um áudio. A gente coloca no lugar certo.' },
        { text: 'As listas de limpeza do dia seguinte', detail: 'Quem vai para onde, e que tipo de limpeza. Enviado no dia anterior.' },
        { text: 'Anúncios de vaga, entrevistas e dias de teste', detail: 'A gente escreve o anúncio, responde quem se candidata e marca as entrevistas.' },
        { text: 'As horas da equipe somadas toda semana para o pagamento', detail: 'As horas de cada pessoa num lugar só, prontas para o dono pagar.' },
        { text: 'O vai e vem com o contador, o seguro e o banco', detail: 'Eles pedem um documento, a gente acha e manda.' },
        { text: 'Um site com pedido de orçamento', detail: 'As pessoas pedem orçamento ali, e chega num e-mail que a gente acompanha.' },
      ],
      link: { href: '/clean', label: 'Ver a Brazusa Cleaning (em inglês)' },
    },
    {
      id: 'owner',
      name: 'Um dono de negócio, fora do expediente',
      summary: 'Ele cuida das equipes o dia inteiro. As cartas em casa não esperam.',
      done: [
        { text: 'Cartas abertas, separadas e escaneadas' },
        { text: 'Contas da casa e vencimentos acompanhados' },
        { text: 'Cartas do seguro do carro vistas e resolvidas' },
        { text: 'Contratos e cartas de imposto lidos e explicados' },
        { text: 'Descontos de luz e gás pesquisados' },
        { text: 'Plano de internet de casa escolhido' },
      ],
    },
    {
      id: 'move',
      name: 'A mudança de um casal para o Brasil',
      summary: 'Duas pessoas, dois países, e muita coisa que precisava acontecer antes.',
      done: [
        { text: 'Médicos marcados, com alguém junto que fala as duas línguas' },
        { text: 'Perguntas escritas antes de cada consulta, e um resumo simples depois' },
        { text: 'Papéis preparados, assinados e com notário' },
        { text: 'Celulares, planos e uma TV mais simples escolhidos' },
        { text: 'Tudo que vai no contêiner numa lista só' },
        { text: 'Um carro antigo vendido e contas esquecidas encontradas' },
        { text: 'Preços de frete e de passagem comparados' },
      ],
    },
    {
      id: 'photos',
      name: 'As fotos de uma família',
      summary: 'Décadas de fotos em papel e anos de fotos de celular, espalhadas por todo lado.',
      done: [
        { text: 'Milhares de fotos antigas escaneadas', detail: 'Fotos antigas, agora também no computador.' },
        { text: 'Mais de 30 mil fotos e vídeos reunidos num arquivo só', detail: 'Celulares, computadores e contas na nuvem, tudo junto.' },
        { text: 'Mais de 12 mil repetidas retiradas', detail: 'A mesma foto salva mais de uma vez. Ficou uma.' },
        { text: 'Tudo separado por data, lugar e acontecimento', detail: 'Para você pedir um ano, um lugar ou uma festa, e achar.' },
        { text: 'Um aplicativo nosso para escolher as melhores', detail: 'Você vê as fotos lado a lado e fica com as que ama.' },
      ],
      planned: [
        { text: 'Todas as datas corrigidas e as melhores escolhidas' },
        { text: 'Álbuns impressos para a família' },
      ],
    },
    {
      id: 'students',
      name: 'Dois alunos de faculdade',
      summary: 'As provas finais estavam chegando: contabilidade, computação e ciências.',
      done: [
        { text: 'Provas antigas viraram questões novas para treinar', detail: 'A mesma ideia, números novos, em cima do que deu errado.' },
        { text: 'Simulados feitos no papel', detail: 'Primeiro o lápis, depois a resposta.' },
        { text: 'Anotações de aula viraram jogo de perguntas', detail: 'As que eles erraram apareciam primeiro.' },
        { text: 'Excel, uma fórmula de cada vez', detail: 'O que cada parte faz, e depois uma para tentar sozinho.' },
        { text: 'Apresentações ensaiadas em voz alta antes da aula', detail: 'Slides, uma ficha de anotações e um ensaio.' },
        { text: 'Todos os prazos numa lista só', detail: 'Provas, trabalhos e apresentações, em ordem.' },
      ],
    },
    {
      id: 'desk',
      name: 'Uma mesa numa empresa grande',
      summary: 'Alguém saiu de licença, e o Charles cobriu o trabalho por dois meses.',
      done: [
        { text: 'Milhares de fotos conferidas com os registros' },
        { text: 'Um relatório por dia, enviado na hora' },
        { text: 'Centenas de renovações de aluguel acompanhadas' },
        { text: 'Um guia escrito para quem viesse depois' },
      ],
    },
    {
      id: 'front-desk',
      name: 'A portaria de um prédio',
      summary: 'O Charles trabalhava lá e arrumou o que vivia dando errado.',
      done: [
        { text: 'Chaves conferidas de novo com os registros' },
        { text: 'Cadastros antigos de moradores corrigidos' },
        { text: 'Montes de anotações velhas reduzidos ao que alguém leria' },
        { text: 'Registros do dia refeitos para qualquer um conseguir preencher' },
      ],
      planned: [
        { text: 'Um e-mail compartilhado e um registro só para todos os turnos' },
      ],
    },
    {
      id: 'zyon',
      name: 'Zyon Pro Services',
      summary: 'Uma empresa de limpeza comercial que precisava de um lugar para mandar os clientes.',
      done: [
        { text: 'Site escrito, desenhado e feito', detail: 'As palavras, o visual e o código.' },
        { text: 'Botão para ligar e formulário de orçamento', detail: 'Um toque para ligar, ou um formulário curto para quem prefere escrever.' },
        { text: 'Endereço próprio na internet', detail: 'Curto o bastante para um cartão de visita.' },
        { text: 'Cadastrado para o Google encontrar', detail: 'A página diz ao Google o que a empresa faz e onde.' },
      ],
      link: { href: '/zyon', label: 'Ver o site da Zyon (em inglês)' },
      picture: { src: '/hub/zyon-site.webp', alt: 'O começo do site da Zyon Pro Services' },
    },
    {
      id: 'practice',
      name: 'Um consultório pequeno',
      summary: 'A dona cuida dos pacientes. A papelada ia ficando para depois.',
      done: [
        { text: 'Relatório anual do estado enviado' },
        { text: 'Uma lista só com tudo que o negócio precisa manter em dia' },
        { text: 'Tudo explicado em áudios curtos, em duas línguas' },
      ],
      planned: [
        { text: 'Um site em duas línguas' },
      ],
    },
    {
      id: 'studio',
      name: 'O primeiro site de um estúdio',
      summary: 'Um estúdio novo que precisava de um lugar para mandar as pessoas.',
      done: [
        { text: 'Site desenhado e escrito' },
      ],
      planned: [
        { text: 'Terminado com as notas da dona e colocado no ar' },
        { text: 'Um artista de verdade encontrado para o logo' },
        { text: 'Agendamento online funcionando' },
      ],
    },
    {
      id: 'manager',
      name: 'Um gerente com coisa demais na mesa',
      summary: 'O trabalho ia para casa toda noite.',
      done: [],
      planned: [
        { text: 'Regras da empresa lidas primeiro, e seguidas' },
        { text: 'O relatório da semana virou um modelo pronto' },
        { text: 'Atalhos de planilha treinados com números inventados' },
        { text: 'Fornecedores e regras pesquisados em fontes públicas' },
        { text: 'Consultas, contas e o carro resolvidos' },
      ],
    },
    {
      id: 'career',
      name: 'Uma mudança de carreira',
      summary: 'Uma dúvida grande, e nenhum tempo para pesquisar.',
      done: [],
      planned: [
        { text: 'Carreiras comparadas lado a lado' },
        { text: 'O que cada uma pede, numa página só' },
        { text: 'Papelada do empréstimo estudantil revisada' },
        { text: 'IA configurada no celular, e como usar' },
      ],
    },
    {
      id: 'game',
      name: 'Um jogo na cabeça de alguém',
      summary: 'Um mundo inteiro e a história dele, sem saber por onde começar.',
      done: [],
      planned: [
        { text: 'A história e o mundo organizados num lugar só' },
        { text: 'IA configurada para não perder nenhum detalhe' },
        { text: 'Comunidades de quem faz jogos, para aprender' },
        { text: 'Um plano em passos pequenos' },
        { text: 'Sessões de trabalho juntos para não parar' },
      ],
    },
  ],
}
