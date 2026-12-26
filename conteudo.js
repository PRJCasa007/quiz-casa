// ENTRE NÓS — conteúdo do jogo
// Entrega 1: introdução, regras, abertura de fase, desafios com narrativa e Fase 1.
// Respostas certas: preencha aqui ou deixe "?" e confira de cabeça (o repositório é público).
const R = {
  q1: "?",   // comida favorita dele
  q2: "?",   // hobby preferido dele
  q3: "?",   // o que nunca fizemos juntos
  q4: "?",   // comida do início
  q5: "?",   // dia do primeiro beijo
  q6: "?",   // cor da roupa
  q7: "?",   // local da primeira vez
  q8: "?",   // parte do corpo
  q9: "?",   // cor da calcinha
  q10: "?",  // situação inusitada
  q11: "?"   // posição que nunca fizemos
};

// Abertura de cada fase (as fases 2 a 5 já têm o texto pronto; entram nas rodadas quando montarmos o conteúdo delas)
export const FASES = [
  {
    n: 1, nome: "Quebrando o Gelo", rotulo: "Fase 1",
    narrativa: "Antes de elevarmos a temperatura, preciso descobrir o quanto você realmente me conhece. Preferências, curiosidades, memórias que só nós dois guardamos. Afinal, algumas descobertas podem ser surpreendentes..."
  },
  {
    n: 2, nome: "A Escalada do Desejo", rotulo: "Fase 2",
    narrativa: "Você sabe muito mais sobre mim do que eu imaginava. Porém, nesta noite, eu não quero ser o centro das atenções. Vamos explorar o que realmente desperta seus sentidos. Agora não existem mais respostas certas, apenas responda com sinceridade... o jogo está prestando atenção em cada detalhe."
  },
  {
    n: 3, nome: "Conexão", rotulo: "Fase 3",
    narrativa: "Chega de adivinhar de longe. Esta fase é feita de proximidade: mãos, respiração, ritmo. Quem conduz quem? Descubra devagar."
  },
  {
    n: 4, nome: "Sedução", rotulo: "Fase 4",
    narrativa: "A paciência vai ser testada. Aqui, cada olhar demora um segundo a mais, e cada pausa diz mais do que a pergunta. A noite sabe aonde quer chegar."
  },
  {
    n: 5, nome: "A Decisão Final", rotulo: "Fase 5",
    narrativa: "Tudo o que veio antes foi caminho. Agora a escolha é sua, e só sua. Sem pressão, sem pressa, com a coragem que você já mostrou."
  }
];

// ---------- Construtores ----------
const cena = (o) => ({
  fase: o.fase, nome: o.nome, tipo: "cena", auto: true,
  rotulo: o.rotulo || null, titulo: o.titulo || null, narrativa: o.narrativa || null, cta: o.cta || null,
  modo: o.modo || null, img: o.img || null,
  publico: "", revelacao: "",
  secreto: {
    instrucao: o.instrucao || "Aparece sozinha na tela dela. Dê um tempo para ela ler (ou leia em voz baixa) e toque em AVANÇAR.",
    material: o.material || "Nenhum",
    preparo: o.preparo || "Nenhum",
    tempo: o.tempo || "1 min",
    obs: o.obs || ""
  }
});

const introFase = (n) => {
  const f = FASES.find((x) => x.n === n);
  return cena({
    fase: n, nome: "Abertura da Fase " + n,
    rotulo: f.rotulo, titulo: f.nome, narrativa: f.narrativa, img: "fase" + n,
    tempo: "1 min"
  });
};

const pergunta = (num, titulo, narrativa, texto, opcoes, certa, obs = "") => ({
  fase: 1, nome: num + ". " + titulo, tipo: "pergunta",
  rotulo: "Pergunta " + num + " de 12",
  titulo, narrativa, publico: texto, opcoes, revelacao: "",
  secreto: {
    instrucao: "Toque em MOSTRAR. Ela responde em voz alta: marque 'Ela escolheu' para destacar na tela dela e depois 'Revelar a certa'. REGISTRAR: Acertou (+15), ou 0 se errar, sem punição.",
    material: "Nenhum",
    preparo: "Resposta certa: " + certa,
    tempo: "1 min",
    obs
  }
});

// Etapa de cartas no fim de cada fase (o fluxo é controlado pelo painel)
// Perguntas de perfil (Fase 2): A soma ponto oculto para a Rainha, B para a Submissa. A 9 não pontua.
const IMG_PERFIL = { 1: "velas", 2: "espelho", 3: "luz", 4: "quarto", 5: "olhar", 6: "seda", 7: "seda", 8: "escuro", 9: "luz" };
const perfilPergunta = (num, titulo, narrativa, texto, opcoes, pontua = true, icones = null) => ({
  fase: 2, nome: num + ". " + titulo, tipo: "pergunta", perfil: true, pontua, numPerfil: num, img: IMG_PERFIL[num],
  rotulo: "Pergunta " + num + " de 9",
  titulo, narrativa, publico: texto, opcoes, icones, revelacao: "",
  secreto: {
    instrucao: "Toque em MOSTRAR. Ela responde em voz alta: toque em 'Ela escolheu A' ou 'B' no painel Perfil. A pontuação é oculta, não aparece para ela." + (pontua ? "" : " Esta pergunta é só narrativa: não pontua."),
    material: "Nenhum",
    preparo: pontua ? "A = Rainha · B = Submissa" : "Fechamento narrativo: não pontua. A escolha fica registrada para as próximas fases.",
    tempo: "1 min",
    obs: "Não há resposta certa. Sem pontos para ela."
  }
});

const cartasRodada = (n) => ({
  fase: n, nome: "Escolha das cartas", tipo: "cartas",
  publico: "", revelacao: "",
  secreto: {
    instrucao: "Ela escolhe uma carta em voz alta e você toca na que ela disser. O painel 'Cartas' conduz o resto: sorteio, aceitar/pular/desistir, conclusão e, na Preta, a escolha da vantagem. Só toque em AVANÇAR quando a etapa estiver concluída.",
    material: "Nenhum",
    preparo: "Para a carta Vermelha, avise antes de qualquer aproximação ou toque.",
    tempo: "5 min",
    obs: "Cada etapa dá direito a UMA desistência."
  }
});

export const RODADAS = [
  // ---------- Abertura (só avança quando o mestre tocar em AVANÇAR) ----------
  cena({
    fase: 1, nome: "Abertura",
    titulo: "ENTRE NÓS", narrativa: "Uma experiência feita para dois.",
    modo: "abertura", img: "abertura",
    instrucao: "Tela de abertura. Ela fica olhando o título enquanto vocês se preparam. Quando quiser começar, toque em AVANÇAR.",
    tempo: "1 min"
  }),

  // ---------- Introdução do jogo ----------
  cena({
    fase: 1, nome: "Boas-vindas",
    rotulo: "Entre nós", titulo: "Bem-vinda",
    narrativa: "Há noites que simplesmente acontecem. Outras são desenhadas, detalhe por detalhe. Esta foi desenhada para você, e você ainda não sabe quase nada sobre ela.",
    instrucao: "Esta tela aparece assim que você toca em INICIAR, então ela já deve estar com o headset. Antes: brinde com dose pequena (ou a versão sem álcool, igual na aparência), ela sentada, ambiente livre de objetos perigosos. Lembre a palavra de segurança e o sinal físico, e use TUDO BEM? antes de começar.",
    material: "2 doses pequenas (uma sem álcool) e água",
    preparo: "Checklist de segurança marcado. Palavra de segurança e sinal combinados.",
    tempo: "3 min",
    obs: "Álcool sempre opcional. Sem álcool vale igual."
  }),
  cena({
    fase: 1, nome: "Regra 1: a voz",
    rotulo: "As regras · 1 de 4", titulo: "Sua voz é o controle",
    narrativa: "Você não precisa tocar em nada. Escolha em voz alta, e eu cuido do resto. Cada palavra sua move o jogo.",
    instrucao: "Se quiser, repita a regra em voz alta e devagar."
  }),
  cena({
    fase: 1, nome: "Regra 2: os pontos",
    rotulo: "As regras · 2 de 4", titulo: "Os pontos são segredo",
    narrativa: "Cada resposta rende pontos. Quantos você tem? Isso fica comigo, até o dia em que você mereça saber."
  }),
  cena({
    fase: 1, nome: "Regra 3: as cartas",
    rotulo: "As regras · 3 de 4", titulo: "As cartas decidem",
    narrativa: "Ao fim de cada fase, três cartas esperam por você: a Dourada, a Vermelha e a Preta. Cada uma pede algo diferente. Só uma delas esconde um poder."
  }),
  cena({
    fase: 1, nome: "Regra 4: a liberdade",
    rotulo: "As regras · 4 de 4", titulo: "Você sempre pode parar",
    narrativa: "Passar, pausar ou parar: tudo é permitido, sem explicação e sem castigo. A palavra combinada interrompe tudo na hora.",
    instrucao: "Diga a palavra de segurança em voz alta agora, para ela lembrar, e confirme o sinal físico."
  }),
  cena({
    fase: 1, nome: "O convite",
    rotulo: "Quando quiser", titulo: "Pronta?",
    narrativa: "Respire fundo. Depois da primeira pergunta, a noite já não será a mesma.",
    cta: "Diga: estou pronta",
    instrucao: "Espere ela dizer que está pronta. Só então toque em AVANÇAR."
  }),

  // ---------- Fase 1 ----------
  introFase(1),

  pergunta(1, "O Cardápio Secreto",
    "Dizem que o caminho para o coração passa pelo estômago. Vamos ver se você conhece o mapa.",
    "Qual destas comidas está entre as favoritas dele?",
    ["Churrasco", "Strogonoff", "Dobradinha"], R.q1),

  pergunta(2, "O Passatempo",
    "Todo mundo tem um lugar onde se desliga do mundo. Você sabe qual é o dele?",
    "Qual é a atividade preferida dele?",
    ["Tocar violão", "Assistir filmes", "Jogar bola"], R.q2),

  pergunta(3, "Lacunas da Nossa História",
    "Sete anos dão para muita coisa, mas não para tudo. Uma destas ainda ficou de fora.",
    "Qual destas coisas nós nunca fizemos juntos?",
    ["Academia", "Cinema", "Corrida ou trilha"], R.q3),

  pergunta(4, "Primeiros Encontros",
    "No começo, o programa era o de menos. O que importava era a companhia, e o que vinha no prato.",
    "No início do relacionamento, qual comida nós comíamos com mais frequência quando saíamos?",
    ["Hambúrguer", "Cachorro-quente", "Pizza"], R.q4),

  pergunta(5, "O Primeiro Beijo",
    "Algumas datas não aparecem no calendário, mas ficam gravadas na pele.",
    "Em que dia da semana nos beijamos pela primeira vez?",
    ["Sábado", "Domingo"], R.q5),

  pergunta(6, "O Figurino",
    "Cada detalhe daquele dia ficou guardado. Inclusive o que você vestia.",
    "Que cor de roupa você estava usando nesse dia?",
    ["Azul", "Bege", "Amarela"], R.q6),

  // ---------- Bebida Misteriosa ----------
  {
    fase: 1, nome: "BEBIDA MISTERIOSA", tipo: "pergunta", letras: false,
    rotulo: "Desafio especial", titulo: "A Bebida Misteriosa", pts: "+25 PONTOS",
    narrativa: "Sobre a mesa, um copo sem rótulo. Ninguém diz o que há dentro, só que a noite muda depois do primeiro gole. Talvez seja doce. Talvez queime. Talvez não seja nada do que você imagina.",
    publico: "Você aceita a Bebida Misteriosa?",
    opcoes: ["ACEITAR", "RECUSAR"],
    img: "taca", lado: true,
    revelacao: "Que sabor é esse?",
    secreto: {
      instrucao: "1) Toque em ESCURECER TELA e mande a mensagem misteriosa. 2) MOSTRAR (os +25 aparecem para ela: é a única exceção à regra dos pontos escondidos). 3) Marque 'Ela escolheu'. Se aceitar: TIRAR O HEADSET, olhos fechados, ela prova, pergunte 'que sabor é esse?' (sem certo ou errado), água, recolocar o headset. 4) REGISTRAR: 'Aceitou a Bebida Misteriosa'. Se recusar: 'Pulou' (0), sem insistir.",
      material: "2 bebidas parecidas (uma sem álcool, a outra bem leve), copo opaco ou canudo, água",
      preparo: "Você sabe qual é qual. Quem não quiser álcool fica com a versão sem, e vale igual.",
      tempo: "4 min",
      obs: "Ao recolocar o headset, deixe 10 segundos de tela escura para virar o clima."
    }
  },

  cena({
    fase: 1, nome: "Interlúdio",
    rotulo: "Interlúdio", titulo: "A temperatura sobe",
    narrativa: "Até aqui, as lembranças se contavam em voz alta. As próximas se contam mais baixo... e mais perto.",
    instrucao: "Daqui em diante, fale mais baixo e mais devagar.",
    tempo: "1 min"
  }),

  pergunta(7, "A Primeira Vez",
    "Existe uma noite que só vocês dois conhecem por inteiro. Até o cenário faz parte da memória.",
    "Em qual destes locais nós transamos pela primeira vez?",
    ["Motel", "Quarto dele", "Seu quarto"], R.q7,
    "Fale mais baixo e devagar."),

  pergunta(8, "O Mapa do Desejo",
    "Todo corpo tem um mapa. O dele tem um ponto que ele nunca consegue disfarçar.",
    "Qual parte do seu corpo ele mais gosta?",
    ["Bunda", "Boca", "Cabelo"], R.q8),

  pergunta(9, "Por Baixo das Roupas",
    "Nem tudo o que importava aparecia. Naquela noite, havia um segredo por baixo do que você vestia.",
    "Qual era a cor da sua calcinha no dia em que transamos pela primeira vez?",
    ["Vermelha", "Azul", "Branca"], R.q9),

  pergunta(10, "Noites Inesperadas",
    "Nem toda noite segue o roteiro. Algumas viram história para contar, e rir, depois.",
    "Qual destas situações inusitadas já aconteceu em uma noite nossa?",
    ["Quebramos um móvel durante as preliminares", "Dormimos no meio do sexo", "Tivemos que nos esconder para não sermos vistos"], R.q10,
    "Boa para rirem juntos. Conte a sua lembrança em uma frase."),

  pergunta(11, "O Que Ainda Falta",
    "O mapa é grande, e nem todo território foi visitado.",
    "Qual destas posições nós nunca fizemos juntos?",
    ["Carrinho de mão", "Cavalgada invertida", "69"], R.q11,
    "Pergunta de risada. Fale baixo e sorria, sem pressa."),

  {
    fase: 1, nome: "12. A Porta Entreaberta", tipo: "pergunta",
    rotulo: "Pergunta 12 de 12", titulo: "A Porta Entreaberta",
    narrativa: "Existem coisas que ficam em silêncio por falta de convite. Esta pergunta é o convite.",
    publico: "Qual destes cenários nunca exploramos e você toparia testar comigo?",
    opcoes: [
      "Venda nos olhos para aumentar a sensação do toque",
      "Gelo ou óleo de massagem quente pelo corpo todo",
      "Tudo na frente do espelho com a luz acesa"
    ],
    revelacao: "",
    secreto: {
      instrucao: "Diga em voz alta ANTES de mostrar: 'Se nenhuma, pode dizer nenhuma por enquanto, ou passar.' Depois: marque 'Ela escolheu' e REGISTRAR, Respondeu (+10) para qualquer resposta, inclusive 'nenhuma'. Nunca 'Acertou'. Sem comentário de aprovação ou desaprovação.",
      material: "Nenhum",
      preparo: "Anote a resposta (A, B, C ou nenhuma). Ela orienta a Fase 4. Nada é combinado aqui, só um termômetro.",
      tempo: "2 min",
      obs: "Se ela escolher uma, agradeça e diga que vão conversar depois, com calma. Não transforme em compromisso nesta noite."
    }
  },

  cena({
    fase: 1, nome: "Encerramento da Fase 1",
    rotulo: "Fase 1 concluída", titulo: "Gelo quebrado",
    narrativa: "Você me conhece mais do que admite, e ainda guarda mais do que mostrou. Respire. Daqui em diante, o jogo deixa de perguntar e começa a provocar.",
    instrucao: "Deixe ela ler e toque em AVANÇAR: vêm as cartas (com o headset ainda no rosto).",
    tempo: "1 min"
  }),

  cena({
    fase: 1, nome: "As Cartas: apresentação",
    rotulo: "Um novo momento", titulo: "As Cartas",
    narrativa: "Você chegou até aqui. Agora o jogo muda de ritmo. Ao final de cada fase, três cartas vão aparecer diante de você, e você tem o direito de escolher UMA. Cada uma guarda um tipo de desafio e uma recompensa diferentes. Vou te explicar cada uma, com calma, antes de você decidir. Nada aqui é obrigatório: você pode pular, pode desistir, pode parar quando quiser.",
    instrucao: "Deixe ela ler (ou leia em voz baixa) e toque em AVANÇAR: vêm as explicações de cada carta, uma por vez.",
    tempo: "1 min"
  }),

  cena({
    fase: 1, nome: "As Cartas: Dourada",
    rotulo: "Primeira carta", titulo: "A Dourada: Conexão",
    narrativa: "A carta da proximidade que não precisa de toque. Seus desafios são feitos de conversa, elogios, lembranças, sentimentos e demonstrações de carinho. Nenhum contato físico é exigido. Se o desafio sorteado não te agradar, você pode pular e outro será sorteado. Recompensa: +15 pontos.",
    instrucao: "Leia em voz baixa se ela precisar. Toque em AVANÇAR.",
    tempo: "30 s"
  }),

  cena({
    fase: 1, nome: "As Cartas: Vermelha",
    rotulo: "Segunda carta", titulo: "A Vermelha: Provocação",
    narrativa: "Aqui o clima esquenta. Os desafios podem envolver falas sugestivas, interpretações, provocações e interações físicas, sempre consensuais: nada acontece sem o seu aceite. Você pode pular apenas uma vez; depois disso, o desafio sorteado vale, ou você usa o seu direito de desistir. Recompensa: +30 pontos, o dobro da Dourada.",
    instrucao: "Avise antes de qualquer aproximação ou toque. Toque em AVANÇAR.",
    tempo: "30 s"
  }),

  cena({
    fase: 1, nome: "As Cartas: Preta",
    rotulo: "Terceira carta", titulo: "A Preta: Lado Proibido",
    narrativa: "A mais misteriosa. Ela te leva por revelações, dilemas e descobertas sobre os desejos e os pensamentos do casal. Diferentemente da Dourada e da Vermelha, ela não concede pontos. A recompensa é outra: você segue para a próxima fase com uma vantagem estratégica, uma só, escolhida por você. Ela vale apenas na fase seguinte e não se acumula.",
    instrucao: "Toque em AVANÇAR.",
    tempo: "45 s"
  }),

  cena({
    fase: 1, nome: "As Cartas: seu direito",
    rotulo: "Antes de escolher", titulo: "A escolha é sua",
    narrativa: "Você escolhe uma carta, e só você decide qual. Se depois de escolher mudar de ideia, pode desistir uma vez, e a carta sai do jogo; então escolha entre as outras duas. Desistir da Preta significa abrir mão da vantagem. Pausar, a palavra de segurança e o seu direito de dizer não valem o tempo todo, sem nenhuma consequência. Quando estiver pronta, diga qual carta você escolhe.",
    instrucao: "Toque em AVANÇAR: aparecem as três cartas e ela diz em voz alta qual escolhe.",
    tempo: "30 s"
  }),

  cartasRodada(1),

  cena({
    fase: 1, nome: "Intervalo da Fase 1",
    rotulo: "Intervalo", titulo: "Respire",
    narrativa: "Pode tirar o headset. Um brinde, um gole, um olhar. Nos vemos na próxima fase.",
    instrucao: "TIRAR O HEADSET. Pausa com brinde opcional (dose pequena ou sem álcool, com água). Pergunte como ela está. Só recoloque o headset se ela quiser, depois TUDO BEM? e AVANÇAR.",
    material: "Bebida opcional e água",
    preparo: "Se ela já estiver mais alta do que o planejado, só água.",
    tempo: "3 min",
    obs: "No máximo duas doses pequenas na fase."
  }),

  // ---------- Fase 2: A Escalada do Desejo ----------
  introFase(2),

  perfilPergunta(1, "O Cenário do Desejo",
    "Toda noite inesquecível começa com um lugar. Feche os olhos, o que eles já estão vendo?",
    "Se você pudesse escolher o cenário para um encontro inesquecível, qual seria a sua escolha?",
    [
      "Um restaurante sofisticado, com jantar à luz de velas, um bom vinho e um ambiente elegante.",
      "Uma praia, com os pés na areia, uma bebida gelada e um clima descontraído que convida a esquecer o resto do mundo."
    ]),

  perfilPergunta(2, "A Roupa Certa",
    "Há roupas que vestem o corpo, e outras que vestem a intenção.",
    "Você recebeu um convite para uma noite especial e deseja vestir uma roupa para se sentir irresistível. Qual estilo você escolhe?",
    [
      "Um visual elegante e sofisticado, com acessórios marcantes e detalhes que façam você se sentir confiante e poderosa.",
      "Um visual ousado e provocante, com peças mais curtas e detalhes que valorizem seu corpo e realcem sua sensualidade."
    ]),

  perfilPergunta(3, "Fora da Rotina",
    "A rotina é confortável, mas nunca foi o lugar onde o desejo mora.",
    "Vocês decidem fazer algo diferente juntos, experimentar coisas novas ou sair completamente da rotina. Você prefere:",
    [
      "Saber antecipadamente o que está sendo planejado e participar das escolhas, para que tudo aconteça do jeito que você gosta.",
      "Estar aberta à experiência, deixar as coisas acontecerem e ser surpreendida sem saber o que está por vir."
    ]),

  perfilPergunta(4, "A Porta do Quarto",
    "Agora a conversa ficou mais perto de casa. Mais perto da cama.",
    "Imagine abrir a porta do quarto para uma noite especial a dois. Qual cenário te atrai mais à primeira vista?",
    [
      "Um clima romântico e acolhedor: iluminação suave e aconchegante, pétalas espalhadas pela cama e uma garrafa de champanhe gelado esperando por vocês.",
      "Uma atmosfera intensa e provocante: luz vermelha marcante, alguns acessórios sensuais sobre a cama e um clima cheio de mistério e desejo, indicando que naquela noite não haverá limites."
    ]),

  perfilPergunta(5, "O Olhar Dele",
    "Existe um instante em que ele te vê. E a primeira reação diz tudo.",
    "Você preparou um traje sexy para provocar seu parceiro. Ao te ver, qual reação e estilo de fala dele te dá mais tesão ouvir na hora?",
    [
      "Elogios e frases de admiração, exaltando o quanto você está linda, irresistível e gostosa, te olhando de cima a baixo, com tom de fascínio e desejo, hipnotizado por cada detalhe do seu corpo.",
      "Linguagem safada e sem filtros, falando sacanagem no seu ouvido com palavras provocantes e cheias de desejo pelo seu corpo, dizendo sem pudor o que ele deseja fazer com você."
    ]),

  perfilPergunta(6, "O Primeiro Movimento",
    "Alguém precisa dar o primeiro passo. A pergunta é: quem você quer que seja?",
    "Se você pudesse escolher o momento perfeito para entrar no clima da noite, seria:",
    [
      "Ficar totalmente relaxada enquanto o parceiro se dedica a cuidar de você com massagens, carinhos e atenção exclusiva.",
      "Dedicar-se a encantar e provocar o parceiro, usando todo o seu charme e atenção para deixá-lo completamente envolvido."
    ]),

  perfilPergunta(7, "Quando o Beijo Esquenta",
    "O clima já mudou. A respiração também. E o corpo começa a pedir.",
    "Quando os beijos ficam mais intensos e o clima começa a esquentar, você prefere:",
    [
      "Toques suaves, com as pontas dos dedos deslizando pelo seu corpo, beijos lentos alternados com selinhos, olhares fixos e sussurros quentes ao pé do ouvido.",
      "Mãos que apertam seu corpo com firmeza, puxam sua cintura para colar você ao corpo dele e pressioná-la contra a parede, acompanhadas de beijos intensos e mordidas leves."
    ]),

  perfilPergunta(8, "Entre os Sentidos",
    "Agora, sem rodeios. O prazer tem seus próprios caminhos.",
    "Durante o sexo, quando o prazer vai aumentando, você prefere:",
    [
      "Ver tudo acontecendo, olhar nos olhos e acompanhar cada ângulo, expressão e movimento dos dois juntos.",
      "Fechar os olhos e concentrar sua atenção nos sons, toques e sensações do corpo."
    ]),

  perfilPergunta(9, "As Duas Portas",
    "O jogo está quase te entregando algo. Antes, uma última escolha.",
    "Estamos chegando ao final da Fase 2. O clima até aqui está subindo e, bem à sua frente, se abrem duas portas que revelam caminhos distintos. Qual você escolhe?",
    [
      "Um caminho seguro, que você já conhece bem, podendo avançar sem pressa e aproveitar cada detalhe com total entrega.",
      "Um caminho novo e desconhecido, deixando a curiosidade te guiar e abrindo espaço para experiências diferentes do que já vivemos."
    ], false, ["porta", "portaAberta"]),

  {
    fase: 2, nome: "O Veredito do Desejo", tipo: "veredito",
    publico: "", revelacao: "",
    secreto: {
      instrucao: "O painel 'Veredito' conduz: 1) ela lê a análise; 2) toque em MOSTRAR A ESCOLHA; 3) ela diz em voz alta qual papel quer e você toca no botão correspondente. O resultado é só um espelho: a escolha dela é livre. Depois toque em AVANÇAR para as cartas.",
      material: "O traje do papel escolhido (Rainha ou Submissa), para depois do intervalo.",
      preparo: "Combinem antes os limites do papel de Submissa: é um jogo, a palavra de segurança vale sempre.",
      tempo: "3 min",
      obs: "Pontuação oculta aparece só no seu painel."
    }
  },

  cartasRodada(2),

  cena({
    fase: 2, nome: "Intervalo da Fase 2",
    rotulo: "Intervalo", titulo: "O presente espera",
    narrativa: "Pode tirar o headset. Seu papel foi escolhido, e o seu presente já está esperando. Vista o seu personagem com calma. Volte quando estiver pronta.",
    instrucao: "TIRAR O HEADSET. Entregue o traje do papel escolhido. Brinde opcional, sem álcool vale igual. Só recoloque o headset se ela quiser, depois TUDO BEM? e AVANÇAR.",
    material: "Traje temático do papel escolhido; bebida opcional e água",
    preparo: "Deixe o presente separado antes de começar a fase.",
    tempo: "5 min",
    obs: "No máximo duas doses pequenas na fase."
  })
];

// ---------- Veredito da Fase 2 ----------
export const VEREDITO = {
  rotulo: "O Veredito do Desejo", titulo: "Seu presente surpresa",
  analise: {
    rainha: "Suas respostas revelaram alguém que aprecia a adoração, o controle sutil e o prazer de ser o centro absoluto das atenções. Pelo seu perfil, o jogo aponta para você como RAINHA.",
    submissa: "Suas respostas revelaram alguém que se entrega à intensidade, à provocação sem filtros e à adrenalina de perder o controle. Pelo seu perfil, o jogo aponta para você como SUBMISSA.",
    empate: "Suas respostas mostraram um equilíbrio irresistível entre o desejo de ser adorada e a vontade de se entregar sem limites. Você transitou perfeitamente entre RAINHA e SUBMISSA."
  },
  convite: "No entanto, nesta noite, a palavra final é sempre sua. Você acaba de desbloquear um presente especial que definirá seu traje e o rumo das próximas dinâmicas. Escolha qual papel deseja viver agora:",
  opcoes: [
    "A RAINHA · O Poder e a Adoração. Você assume o trono da noite. Ganha um traje temático exclusivo e será mimada, elogiada e servida em cada detalhe. Você dita o ritmo, recebe toda a atenção e faz seus desejos serem cumpridos.",
    "A SUBMISSA · A Entrega e a Intensidade. Você abre mão do controle para viver a pura intensidade. Ganha um traje temático provocante e será conduzida com pegada firme, linguagem sem filtros e dinâmicas onde sua única tarefa é obedecer e sentir."
  ],
  perfis: {
    rainha: { nome: "A Rainha", sub: "O Poder e a Adoração", desc: "Você assume o trono da noite. Ganha um traje temático exclusivo e será mimada, elogiada e servida em cada detalhe. Você dita o ritmo, recebe toda a atenção e faz seus desejos serem cumpridos." },
    submissa: { nome: "A Submissa", sub: "A Entrega e a Intensidade", desc: "Você abre mão do controle para viver a pura intensidade. Ganha um traje temático provocante e será conduzida com pegada firme, linguagem sem filtros e dinâmicas onde sua única tarefa é obedecer e sentir." }
  },
  botoes: ["ESCOLHER SER A RAINHA", "ESCOLHER SER A SUBMISSA"],
  icones: ["coroa", "coleira"],
  arte: { rainha: "coroa", submissa: "coleira", empate: "coroa+coleira" },
  confirmacao: {
    rainha: "Papel confirmado! Prepare-se para receber seu presente e vestir seu novo personagem: A Rainha.",
    submissa: "Papel confirmado! Prepare-se para receber seu presente e vestir seu novo personagem: A Submissa."
  }
};

// ---------- Cartas ----------
export const PONTOS_CARTAS = { dourada: 15, vermelha: 30 };

// DOURADA: conexão, sem contato físico
export const BANCO_DOURADA = [
  { titulo: "O Elogio", narrativa: "Algumas palavras só precisam de coragem para sair.", texto: "Faça um elogio sincero ao seu parceiro." },
  { titulo: "O Dia Mais Feliz", narrativa: "Entre todos os dias, um brilha mais.", texto: "Conte qual foi o momento em que você mais se sentiu feliz ao lado dele." },
  { titulo: "A Admiração", narrativa: "O que a gente admira costuma ficar calado.", texto: "Revele algo que você sempre admirou no seu parceiro." },
  { titulo: "A Lembrança que Volta", narrativa: "Algumas memórias pedem uma segunda chance.", texto: "Conte uma lembrança dos dois que você gostaria de reviver." },
  { titulo: "O Primeiro Encanto", narrativa: "Todo começo tem um detalhe que não se esquece.", texto: "Conte o que mais te encantou nele quando vocês se conheceram." },
  { titulo: "O Sorriso", narrativa: "Existem gestos pequenos com um poder enorme.", texto: "Diga uma coisa que ele faz e que sempre te faz sorrir." },
  { titulo: "Daqui a Dez Anos", narrativa: "O futuro também se conta em voz alta.", texto: "Descreva um momento que você sonha viver com ele no futuro." },
  { titulo: "Obrigada", narrativa: "Há gratidões que ficam esperando a vez.", texto: "Agradeça a ele por algo que você nunca agradeceu." }
];

// VERMELHA: provocação (a nota é só para o controlador)
export const BANCO_VERMELHA = [
  { titulo: "O Sussurro", narrativa: "Algumas frases funcionam melhor quando só uma pessoa as ouve.", texto: "Sussurre uma frase provocante no ouvido do seu parceiro.", nota: "Avise antes de qualquer aproximação. Ele se aproxima e ela sussurra." },
  { titulo: "A Interpretação", narrativa: "Esta noite, você é atriz. O palco é o escuro.", texto: "Faça uma interpretação sensual, gemendo alto e chamando o nome do seu parceiro.", nota: "Sem pressão: se ela ficar tímida, aceite uma versão mais baixa e entre na brincadeira." },
  { titulo: "O Desejo Guardado", narrativa: "Todo desejo começa como um pensamento sem dono.", texto: "Conte algo que você gostaria de experimentar com seu parceiro.", nota: "" },
  { titulo: "O Lugar do Beijo", narrativa: "Às vezes basta descrever, sem mexer um dedo.", texto: "Diga onde você gostaria de ser beijada agora, sem se mexer.", nota: "" },
  { titulo: "A Lembrança Quente", narrativa: "A memória sabe exatamente onde guardou.", texto: "Conte a lembrança mais quente que você tem com ele.", nota: "" },
  { titulo: "Três Palavras", narrativa: "Poucas palavras, bem escolhidas, valem uma noite.", texto: "Diga três palavras que descrevem o que você quer dele esta noite.", nota: "" }
];

// PRETA: três modalidades, sorteadas pelo sistema. Não dá pontos; a recompensa é uma vantagem.
export const PRETA = {
  segredo: {
    nome: "O Segredo Nunca Revelado",
    intro: {
      titulo: "O Segredo Nunca Revelado",
      narrativa: "Há palavras que passam anos esperando a coragem certa. Esta noite, uma delas pode finalmente sair. Aproxime-se, e confie."
    },
    itens: [
      {
        titulo: "A Confissão",
        narrativa: "Aqui ninguém julga. Só escuta.",
        texto: "Existe algo que seu parceiro ainda não sabe sobre você. Conte uma coisa que ele não sabe e você nunca teve coragem de revelar."
      }
    ]
  },
  decisao: {
    nome: "A Decisão Proibida",
    intro: {
      titulo: "A Decisão Proibida",
      narrativa: "Toda escolha tem um preço, e algumas cobram mais do que você imagina. Duas portas. Nenhuma delas é inocente."
    },
    itens: [
      {
        titulo: "A Fantasia Compartilhada",
        texto: "Se essa fantasia pudesse ser realizada envolvendo uma terceira pessoa, qual situação você preferiria?",
        opcoes: [
          "Você realizaria essa experiência com outra mulher.",
          "Você realizaria essa experiência com outro homem."
        ],
        icones: ["mulher", "homem"]
      },
      {
        titulo: "A Terceira Pessoa",
        texto: "Se tivesse que passar uma noite inteira em uma situação de grande intimidade com alguém que não fosse seu parceiro, preferiria que essa pessoa fosse alguém:",
        opcoes: [
          "Completamente desconhecido.",
          "Alguém que você já conhece e considera atraente."
        ],
        icones: ["desconhecido", "conhecido"]
      },
      {
        titulo: "Superpoderes Proibidos",
        texto: "Se pudesse escolher um desses poderes, qual seria?",
        opcoes: [
          "Mente transparente: ler todos os desejos, fantasias e pensamentos íntimos do seu parceiro, mas ele também teria acesso a todos os seus.",
          "Memória revelada: ter acesso a todas as conversas, fotos, vídeos e arquivos que você e seu parceiro apagaram desde o início do relacionamento, mas ele também terá acesso a todo o conteúdo que você já apagou."
        ],
        icones: ["mente", "foto"]
      }
    ]
  },
  leitura: {
    nome: "Leitura de Pensamentos",
    intro: {
      titulo: "Leitura de Pensamentos",
      narrativa: "Ele guardou uma resposta antes de você entrar na sala. Será que você consegue ouvi-la sem que ele diga uma palavra?"
    },
    itens: [
      {
        titulo: "O Cenário Dele",
        texto: "Qual destes cenários ele escolheria para uma noite só de vocês dois?",
        opcoes: ["Um hotel de luxo à beira-mar", "Uma cabana isolada na montanha", "Nossa própria casa, com tudo preparado"]
      },
      {
        titulo: "O Olhar Dele",
        texto: "Qual destas peças ele mais gosta de ver em você?",
        opcoes: ["Lingerie preta de renda", "A camisa dele, e nada mais", "Um vestido justo e salto alto"]
      },
      {
        titulo: "O Ponto Fraco",
        texto: "O que mais o deixa sem controle?",
        opcoes: ["Um sussurro no ouvido", "Beijos no pescoço", "Ser provocado sem poder tocar"]
      },
      {
        titulo: "Quem Conduz",
        texto: "Se pudesse escolher, quem ele preferiria que conduzisse a noite?",
        opcoes: ["Ela, no comando", "Ele, no comando", "Revezando ao longo da noite"]
      }
    ]
  }
};

// Vantagens da Carta Preta (uma por etapa, valem só na fase seguinte)
export const VANTAGENS = [
  { id: "inversao", nome: "Inversão de Papéis", desc: "ele responde no seu lugar a uma pergunta da próxima fase" },
  { id: "futuro", nome: "Visão do Futuro", desc: "espie um desafio da próxima fase" },
  { id: "progresso", nome: "Visão de Progresso", desc: "veja sua pontuação durante a próxima fase" }
];

// Cartas atuais (o sistema novo de cartas entra na próxima entrega)
export const CARTAS = {
  dourada: [
    { titulo: "Elogio", texto: "Diga o que mais admira em mim" },
    { titulo: "Lembrança", texto: "Conte a lembrança mais feliz que temos" }
  ],
  vermelha: [
    { titulo: "Desafio (exemplo)", texto: "Sussurre algo que você gostaria de fazer comigo" }
  ],
  preta: [
    { titulo: "Surpresa (exemplo)", texto: "Tenho um presente para você" }
  ]
};
