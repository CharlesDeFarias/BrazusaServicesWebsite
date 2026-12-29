import type { HubCopy } from '../types'

// Tapping a group shows what people say about it; tapping one of those shows what we'd do.
export const asks: HubCopy['asks'] = {
  title: 'O que está pesando aí?',
  intro: 'Escolha a mais parecida. A gente mostra o que faria e onde olhar nesta página.',
  groups: [
    {
      title: 'Minha vida fica sempre para depois',
      topic: 'life',
      items: [
        {
          text: 'Tenho uma decisão grande para tomar e nenhum tempo para pesquisar.',
          steps: [
            'Conta o que você está decidindo e o que te preocupa.',
            'A gente pesquisa preços, regras, avaliações e o que pode dar errado.',
            'Você recebe uma página com as opções lado a lado. Quem escolhe é você.',
          ],
        },
        {
          text: 'Eu sempre fico por último.',
          steps: [
            'Conta aquela coisa que você vive adiando.',
            'A gente acha o lugar, o horário e o preço.',
            'Vai para a sua agenda, e depois a gente pergunta como foi.',
          ],
        },
      ],
    },
    {
      title: 'Escola, minha ou do meu filho',
      topic: 'school',
      items: [
        {
          text: 'Meu filho quer fazer faculdade e não sei por onde começar.',
          steps: [
            'Manda a lista de faculdades, se já tiver uma.',
            'A gente junta todos os prazos, formulários e documentos num lugar só.',
            'Seu filho escreve as redações. A gente cuida para o resto não atrasar.',
          ],
        },
        {
          text: 'Tem prova e eu não sei como estudar.',
          steps: [
            'Manda as provas antigas e as suas anotações.',
            'A gente faz um plano, um assunto por dia.',
            'Você treina até as difíceis parecerem normais.',
          ],
        },
      ],
    },
    {
      title: 'Minha família precisa de mim para tudo',
      topic: 'family',
      items: [
        {
          text: 'Meus pais estão no Brasil e tudo passa por mim.',
          steps: [
            'A gente faz uma lista só: médicos, contas, celulares, para quem ligar.',
            'A gente marca, liga e acompanha, em português.',
            'Você recebe um resumo do que foi feito, e para de passar tudo por você.',
          ],
        },
        {
          text: 'Alguém precisa ir em toda consulta.',
          steps: [
            'Conta quem, quando e onde.',
            'A gente marca, anota as perguntas e pode ir junto para traduzir.',
            'Depois você recebe um resumo simples.',
          ],
        },
      ],
    },
    {
      title: 'As cartas, as contas, a casa',
      topic: 'home',
      items: [
        {
          text: 'Chegou uma carta e não entendi o que estão pedindo.',
          steps: [
            'Manda uma foto dela.',
            'A gente explica o que diz, o que estão pedindo e até quando.',
            'A gente ajuda você a responder. Se precisar de advogado ou contador, a gente avisa.',
          ],
        },
        {
          text: 'Pago por coisa que nem uso.',
          steps: [
            'A gente olha com você as assinaturas e as contas do mês.',
            'Você recebe uma lista: manter, cancelar ou achar mais barato.',
            'Você decide, e a gente ajuda a cancelar.',
          ],
        },
        {
          text: 'Nada nesta casa conecta com nada.',
          steps: [
            'Conta o que você tem. Foto das caixas e dos cabos ajuda.',
            'A gente põe o Wi-Fi, a TV, a impressora e os celulares para funcionar juntos.',
            'As senhas ficam anotadas num lugar que você consegue achar.',
          ],
        },
      ],
    },
    {
      title: 'Meu negócio manda em mim',
      topic: 'business',
      items: [
        {
          text: 'Ainda faço invoice de noite.',
          steps: [
            'Mostra como você faz hoje, mesmo que seja foto do caderno.',
            'A gente monta os invoices e manda do jeito que seus clientes já conhecem.',
            'A gente acompanha quem pagou e quem precisa de um lembrete.',
          ],
        },
        {
          text: 'Preciso de mais clientes e não tenho site.',
          steps: [
            'Conta o que você faz e onde trabalha. Um áudio já basta.',
            'A gente escreve, desenha e coloca no ar.',
            'A gente cadastra no Google, para quem está perto te achar e ligar.',
          ],
        },
        {
          text: 'Estou perdido nas minhas planilhas e aplicativos.',
          steps: [
            'Mostra a bagunça. A gente já viu pior.',
            'A gente descobre o que você olha todo dia e o que ninguém usa.',
            'A gente faz uma página simples só para isso.',
          ],
        },
      ],
    },
    {
      title: 'O trabalho vai comigo para casa',
      topic: 'job',
      items: [
        {
          text: 'Passo o domingo colocando o trabalho em dia.',
          steps: [
            'Mostra o que toma o seu tempo: e-mail, relatórios, agenda, retornos.',
            'A gente assume o que dá para passar, seguindo as regras da sua empresa.',
            'Toda semana você recebe uma lista curta: feito, esperando, precisa de você.',
          ],
        },
        {
          text: 'Mais ninguém sabe fazer o meu trabalho.',
          steps: [
            'Você fala, a gente escreve.',
            'Vira um guia que outra pessoa consegue seguir.',
            'Você consegue tirar um dia de folga.',
          ],
        },
      ],
    },
    {
      title: 'Uma coisa que eu quero criar',
      topic: 'creative',
      items: [
        {
          text: 'Tenho uma ideia e nenhum lugar para ela.',
          steps: [
            'Manda por áudio, em qualquer ordem.',
            'A gente organiza e mantém as suas palavras.',
            'Você sai com o próximo passo.',
          ],
        },
        {
          text: 'Comecei e nunca terminei.',
          steps: [
            'Mostra o que já existe.',
            'A gente acha onde travou e conversa sobre isso.',
            'A gente escolhe um passo para esta semana e pergunta como foi.',
          ],
        },
      ],
    },
    {
      title: 'IA, e por onde começar',
      topic: 'ai',
      items: [
        {
          text: 'Todo mundo fala de IA e eu não sei por onde começar.',
          steps: [
            'Conta como é o seu dia. A gente acha os dois ou três lugares onde ela ajuda.',
            'A gente usa por você, ou configura e te mostra.',
            'Você recebe o resultado, conferido por uma pessoa.',
          ],
        },
        {
          text: 'Eu pergunto umas coisas para ela e só.',
          steps: [
            'Traz uma tarefa que você faz toda semana.',
            'A gente faz junto com a IA, uma vez, do começo ao fim.',
            'O passo a passo fica com você, para usar de novo.',
          ],
        },
      ],
    },
  ],
  other: 'É outra coisa.',
}
