import type { HubCopy } from '../types'
import { mixedScene } from '../helpers/mixed-scene'

// Eight lines per tab. A small screen shows fewer until someone asks for the rest (hub.css).
// `to` is a finished case in work.ts. Keep each line short enough for one row on a phone.
const scenes: HubCopy['hero']['scenes'] = [
  {
    tab: 'Vida',
    topic: 'life',
    lines: ['Todo mundo tem', 'um plano parado.', 'A gente resolve.'],
    pile: [
      { text: 'Achar um terapeuta', detail: 'A gente vê quem aceita o seu seguro e tem horário. Você escolhe.' },
      { text: 'Marcar o check-up', detail: 'A gente liga, acha um horário e põe na sua agenda.' },
      { text: 'Ainda quero este emprego?', detail: 'A gente põe as opções lado a lado, para não ficar tudo na sua cabeça.' },
      { text: 'Uma coisa divertida no mês', detail: 'Conta do que você gosta. A gente acha, reserva e te lembra.' },
      { text: 'Me cobra na sexta', detail: 'A gente cobra. Na sexta.' },
      { text: 'Planejar a viagem', detail: 'Datas, passagens e onde ficar, numa página só.' },
      { text: 'Aquela meta de janeiro', detail: 'A gente divide em passos pequenos e acompanha cada um.' },
      { text: 'Tomar uma decisão grande', detail: 'Preços, regras e o que pode dar errado, numa página. Você escolhe.' },
    ],
  },
  {
    tab: 'Escola',
    topic: 'school',
    lines: ['Todo mundo tem', 'prazo chegando.', 'A gente resolve.'],
    pile: [
      { text: 'Prova na sexta', detail: 'A gente transforma as provas antigas em treino novo.', to: 'students' },
      { text: 'Inscrição até domingo', detail: 'Todos os formulários e documentos numa lista, para não faltar nada.' },
      { text: 'Posso usar IA nisso?', detail: 'A gente olha primeiro as regras da matéria, depois mostra o que pode.' },
      { text: 'Anotações de três aulas', detail: 'Viram um jogo de perguntas.', to: 'students' },
      { text: 'Escolher as matérias', detail: 'O que é obrigatório, o que cabe na semana e o que pode esperar.' },
      { text: 'Slides para terça', detail: 'A gente ajuda no visual, e você ensaia em voz alta com a gente.', to: 'students' },
      { text: 'Um monte de prazos', detail: 'Uma lista só, com lembretes.', to: 'students' },
      { text: 'Não entendo o Excel', detail: 'Uma fórmula de cada vez, até entender.', to: 'students' },
    ],
  },
  {
    tab: 'Família',
    topic: 'family',
    lines: ['Todo mundo tem', 'consulta a marcar.', 'A gente resolve.'],
    pile: [
      { text: 'Médico da mãe, terça', detail: 'A gente marca, anota as perguntas e pode ir junto.', to: 'move' },
      { text: 'Alguém para traduzir', detail: 'Pessoalmente perto de Boston, ou por telefone.', to: 'move' },
      { text: 'Celular que funcione lá', detail: 'A gente compara aparelhos e planos, e ajuda a configurar.', to: 'move' },
      { text: 'O que vai no contêiner', detail: 'Uma lista só, do sofá à papelada.', to: 'move' },
      { text: 'Passagem para dois', detail: 'Preços comparados, com as malas na conta.', to: 'move' },
      { text: 'Caixas de fotos antigas', detail: 'Escaneadas, separadas e fáceis de achar.', to: 'photos' },
      { text: 'Papéis para o notário', detail: 'A gente prepara e marca o horário.', to: 'move' },
      { text: 'Quem liga de volta para o pai?', detail: 'A gente liga, e você recebe um resumo.' },
    ],
  },
  {
    tab: 'Casa',
    topic: 'home',
    lines: ['Todo mundo tem', 'carta sem abrir.', 'A gente resolve.'],
    pile: [
      { text: 'Carta da prefeitura', detail: 'Manda uma foto. A gente diz o que ela quer e até quando.', to: 'owner' },
      { text: 'Seguro do carro vencendo', detail: 'A gente cuida da data e avisa antes.', to: 'owner' },
      { text: 'Uma conta com valor estranho', detail: 'A gente lê e ajuda você a ligar e perguntar.', to: 'owner' },
      { text: 'Caiu o Wi-Fi de novo', detail: 'A gente resolve com você por telefone, ou passa aí se for perto.' },
      { text: 'A senha, de novo', detail: 'A gente ajuda você a guardar todas num lugar seguro.' },
      { text: 'Assinaturas que ninguém usa', detail: 'Manter, cancelar ou achar mais barato. Você decide.' },
      { text: 'Internet mais barata', detail: 'A gente compara os planos do seu endereço.', to: 'owner' },
      { text: 'Aquela gaveta de papéis', detail: 'Escaneada, com nome em tudo e fácil de achar.', to: 'owner' },
    ],
  },
  {
    tab: 'Trabalho',
    topic: 'business',
    lines: ['Todo mundo tem', 'invoice atrasado.', 'A gente resolve.'],
    pile: [
      { text: 'Mandar os invoices', detail: 'A gente faz, manda e acompanha quem pagou.', to: 'cleaning' },
      { text: 'Quem trabalha segunda?', detail: 'Todo mundo recebe a lista no dia anterior.', to: 'cleaning' },
      { text: 'Cliente quer orçamento', detail: 'Você diz o preço. A gente escreve e manda.' },
      { text: 'O formulário do seguro', detail: 'A gente preenche o que dá e pergunta o resto.' },
      { text: 'O site está desatualizado', detail: 'Texto novo, visual novo, no ar de novo.', to: 'zyon' },
      { text: 'Contratar duas pessoas', detail: 'O anúncio, as ligações, as entrevistas e o dia de teste.', to: 'cleaning' },
      { text: 'Horas da folha', detail: 'Somadas toda semana, prontas para pagar.', to: 'cleaning' },
      { text: 'Um painel que eu use mesmo', detail: 'A gente faz uma página só com o que você precisa.', to: 'cleaning' },
    ],
  },
  {
    tab: 'IA',
    topic: 'ai',
    lines: ['Todo mundo tem', 'dúvida sobre IA.', 'A gente resolve.'],
    pile: [
      { text: 'Qual IA serve para mim?', detail: 'Muitas vezes uma basta. A gente diz qual.' },
      { text: 'Essa resposta está certa?', detail: 'A gente confere na fonte.' },
      { text: 'Configurar no meu celular', detail: 'Juntos, com o seu tipo de trabalho.' },
      { text: 'Posso colar isso aqui?', detail: 'A gente diz o que deve ficar de fora.' },
      { text: 'Usar para mais que o Google', detail: 'Traz uma tarefa de verdade. A gente faz com você.' },
      { text: 'Transformar áudio em texto', detail: 'A gente fez uma ferramenta para isso, em três línguas.' },
      { text: 'Uma tarefa toda semana', detail: 'A gente configura, e uma pessoa confere o resultado.' },
      { text: 'Vale a pena pagar?', detail: 'A gente olha como você usaria antes de você pagar.' },
    ],
  },
]

export const hero: HubCopy['hero'] = {
  scenes: [mixedScene('Tudo', ['Todo mundo tem', 'algo parado.', 'A gente resolve.'], scenes), ...scenes],
  intro: 'As horas que você perde e as chances que passam quase sempre são falta de alguém que simplesmente resolva. Somos o Charles e o Vitor, duas pessoas de verdade que resolvem.',
  languages: 'Falamos português, inglês e espanhol. Qualquer outro idioma também dá certo, com uma ferramenta de tradução no meio.',
  tellUs: 'Conta o que você precisa',
  seeWork: 'Veja o que já fizemos',
  scenesLabel: 'Mostrar tarefas de',
  hint: 'Marque a caixinha para pôr na sua lista. Toque na frase para ver o que a gente faria.',
}
