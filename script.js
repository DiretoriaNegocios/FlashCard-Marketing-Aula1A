// script.js – dados e lógica completa dos flashcards

(function() {
  // ===== DADOS =====
  const flashcards = [
    { question: "Segundo Kotler e Armstrong (2007), qual é a definição de marketing?", answer: "Um processo administrativo e social pelo qual indivíduos e organizações obtêm o que necessitam e desejam por meio da criação e troca de valor." },
    { question: "O que caracteriza as 'necessidades' humanas no contexto do marketing?", answer: "São requisitos básicos essenciais para a sobrevivência e bem-estar, como alimentação, vestuário e segurança." },
    { question: "Como as necessidades se transformam em 'desejos'?", answer: "As necessidades são moldadas pela cultura e pelas características individuais da personalidade." },
    { question: "Qual é o elemento essencial que define a 'demanda' em relação ao desejo?", answer: "A capacidade de compra ou o poder aquisitivo para adquirir o produto desejado." },
    { question: "Verdadeiro ou Falso: Segundo a literatura clássica, o marketing possui a capacidade de criar necessidades humanas.", answer: "Falso, o marketing identifica necessidades pré-existentes e direciona os desejos para objetos específicos." },
    { question: "Apresente a equação fundamental que define o valor ou satisfação para o consumidor.", answer: "Valor (Satisfação) = Benefícios - Custos." },
    { question: "Cite três exemplos de benefícios percebidos pelo cliente em uma transação de marketing.", answer: "Emoção, prazer e solução de problemas técnicos." },
    { question: "Além do custo monetário, quais outros três tipos de custos o consumidor avalia?", answer: "Custos temporais, custos emocionais e custos físicos." },
    { question: "Como se define 'Mercado' segundo Kotler e Fox (1994)?", answer: "Um grupo de pessoas que possui interesse real ou potencial por um produto e a capacidade de pagar pelo mesmo." },
    { question: "Quais são as quatro condições fundamentais para que ocorra uma troca de marketing?", answer: "Existência de duas partes, oferta de algo de valor, liberdade para aceitar ou rejeitar e capacidade de comunicação." },
    { question: "A 'Lei de Say', que defende que o produto se vende por si só, está vinculada a qual orientação de marketing?", answer: "Orientação para o produto." },
    { question: "Qual é o foco principal de uma empresa que segue a 'Orientação para Vendas'?", answer: "Obtenção de lucro por meio do alto volume de vendas e do uso intensivo de promoções e propaganda." },
    { question: "O que caracteriza a 'Orientação para o Relacionamento' no marketing moderno?", answer: "A adoção de uma perspectiva de fora para dentro, focando na satisfação das necessidades e desejos do cliente." },
    { question: "No modelo de orientação para o relacionamento, o que é o 'Marketing Interno'?", answer: "Ações voltadas para o engajamento e alinhamento dos próprios funcionários da organização." },
    { question: "Defina o conceito de microambiente de marketing.", answer: "Conjunto de atores e forças próximos à empresa que afetam sua capacidade de servir seus clientes." },
    { question: "Quais atores compõem o ambiente interno da empresa no microambiente?", answer: "Alta administração e departamentos como financeiro, compras, produção e contabilidade." },
    { question: "Qual é a função dos 'intermediários de marketing' no microambiente?", answer: "Ajudar a empresa a promover, vender e distribuir seus bens aos compradores finais." },
    { question: "Quais são as quatro categorias de mercados de clientes citadas no microambiente?", answer: "Mercados de consumidores, de organizações, de governos e internacionais." },
    { question: "No microambiente, o que representam os 'Públicos'?", answer: "Qualquer grupo que tenha interesse real ou potencial ou que cause impacto na capacidade da empresa de atingir seus objetivos." },
    { question: "Cite três dos sete tipos de públicos identificados por Kotler e Armstrong.", answer: "Públicos financeiros, públicos de mídia e públicos governamentais." },
    { question: "Como se define o macroambiente de marketing?", answer: "Forças sociais maiores e geralmente incontroláveis que afetam todos os atores do microambiente." },
    { question: "Quais variáveis são analisadas no ambiente demográfico?", answer: "Tamanho da população, densidade, localização, idade, gênero e ocupação." },
    { question: "O que estuda o ambiente econômico de marketing?", answer: "Fatores que afetam o poder de compra e os padrões de gastos dos consumidores, como inflação e renda." },
    { question: "Quais são as principais preocupações do ambiente natural no marketing atual?", answer: "Escassez de matérias-primas, aumento da poluição e intervenção governamental na gestão de recursos." },
    { question: "Como o ambiente tecnológico impacta as estratégias de marketing?", answer: "Cria novos mercados e oportunidades por meio da inovação, como a internet das coisas e a tecnologia 5G." },
    { question: "O que constitui o ambiente político-legal?", answer: "Leis, órgãos governamentais e grupos de pressão que influenciam ou limitam as organizações." },
    { question: "O que é analisado no ambiente cultural do marketing?", answer: "Instituições e forças que afetam os valores básicos, as percepções e as preferências de uma sociedade." },
    { question: "Qual é o objetivo primordial da análise dos ambientes micro e macro?", answer: "Avaliar mudanças constantes para traçar estratégias que conduzam à maior produtividade organizacional." },
    { question: "Na orientação para o relacionamento, como são vistos os clientes?", answer: "Como parceiros de negócio, com foco em ativos de longo prazo e satisfação contínua." },
    { question: "Termo: Princípio do Público de Interesse (Stakeholder).", answer: "Definição: Considerar as necessidades de todos os grupos interessados no produto, não apenas os clientes finais." },
    { question: "A análise da estrutura etária da população pertence a qual ambiente?", answer: "Ambiente demográfico." },
    { question: "A regulação de preços e as taxas de juros são fatores de qual ambiente?", answer: "Ambiente econômico." },
    { question: "O reconhecimento da marca e o afeto são exemplos de necessidades de qual tipo?", answer: "Necessidades sociais ou de estima (pertencimento)." },
    { question: "No cálculo do valor, o que representam os 'trade-offs' ou compensações?", answer: "O balanço entre o que o cliente recebe em benefícios e o que ele entrega em custos." },
    { question: "Qual é o foco da 'Orientação para o Produto' em termos de fabricação?", answer: "Concentrar-se na fabricação de produtos de alta qualidade e no seu aperfeiçoamento contínuo ao longo do tempo." },
    { question: "Empresas com excesso de capacidade produtiva tendem a adotar qual orientação?", answer: "Orientação para vendas." },
    { question: "O conceito de 'Marketing Direto' visa cultivar que tipo de relacionamento?", answer: "Relacionamentos duradouros e individualizados com consumidores cuidadosamente definidos como alvo." },
    { question: "Cite uma aplicação de marketing que não envolva bens físicos.", answer: "Marketing de serviços, experiências, pessoas, lugares ou ideias." },
    { question: "O ambiente político pode beneficiar uma organização? Justifique.", answer: "Sim, através de processos legislativos e incentivos que facilitem a operação da empresa em determinadas regiões." },
    { question: "Por que o marketing é considerado uma função interfuncional?", answer: "Porque envolve equipes diversificadas e integra todos os departamentos da empresa para criar valor ao cliente." },
    { question: "A distribuição geográfica da população é um fator do macroambiente _____.", answer: "Demográfico." },
    { question: "O estudo das tendências de saúde e boa forma da sociedade pertence ao ambiente _____.", answer: "Cultural." },
    { question: "Qual é a principal diferença entre compradores e consumidores no microambiente?", answer: "Compradores realizam a transação financeira, enquanto consumidores são os usuários finais do produto ou serviço." },
    { question: "O que são 'necessidades declaradas'?", answer: "São as necessidades que o cliente expressa de forma explícita ao buscar um produto." },
    { question: "Defina o 'Ambiente Tecnológico' conforme Kotler e Armstrong (2007).", answer: "Forças que criam novas tecnologias e, por consequência, novos produtos e oportunidades de mercado." },
    { question: "Quais são os quatro componentes dos custos totais do cliente?", answer: "Monetários, temporais, emocionais e físicos." },
    { question: "Quais são os cinco componentes dos benefícios totais do cliente?", answer: "Emoção, prazer, alegria, contentamento e felicidade." },
    { question: "O marketing é definido apenas como ações de vendas e propaganda?", answer: "Não, essas são apenas funções parciais de um processo muito mais amplo de criação de valor e relacionamento." },
    { question: "A 'capacidade de pagar' é o divisor de águas entre quais dois conceitos da tríade do consumo?", answer: "Desejo e demanda." },
    { question: "A filosofia de marketing que adota uma perspectiva de 'dentro para fora' é a de _____.", answer: "Vendas." },
    { question: "No ambiente político, o que são os 'grupos de pressão'?", answer: "Organizações ou associações que buscam influenciar as decisões governamentais em favor de certas causas ou setores." },
    { question: "O que caracteriza o 'valor superior' ao cliente em relação à concorrência?", answer: "Oferecer uma combinação de benefícios que exceda os custos de forma mais eficaz do que os competidores." },
    { question: "As agências de serviços de marketing e intermediários financeiros são parte de qual ator do microambiente?", answer: "Intermediários." },
    { question: "Qual é a importância do 'feedback' no processo de valor do marketing?", answer: "Permitir o ajuste das estratégias para garantir que a satisfação do cliente seja mantida ou superada." },
    { question: "As normas técnicas e de segurança do produto são influências de qual ambiente?", answer: "Ambiente político-legal." },
    { question: "A mudança do padrão de compra do consumidor devido a problemas de poluição reflete o ambiente _____.", answer: "Natural." },
    { question: "O que significa dizer que os mercados são heterogêneos?", answer: "Significa que são compostos por diversos perfis de clientes com necessidades, desejos e comportamentos distintos." },
    { question: "Na orientação para o relacionamento, o marketing busca maximizar o valor do cliente para a empresa a _____ prazo.", answer: "Longo." },
    { question: "Qual ator do microambiente é formado por bancos e acionistas?", answer: "Públicos financeiros." },
    { question: "O que estuda a variável de 'composição familiar' no ambiente demográfico?", answer: "As mudanças nas estruturas das famílias, como o aumento de lares com apenas uma pessoa ou sem filhos." }
  ];

  // ===== ELEMENTOS DOM =====
  const cardInner = document.getElementById('cardInner');
  const questionText = document.getElementById('questionText');
  const answerText = document.getElementById('answerText');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const flipBtn = document.getElementById('flipBtn');
  const cardCounter = document.getElementById('cardCounter');
  const progressFill = document.getElementById('progressFill');
  const dotNav = document.getElementById('dotNav');

  let currentIndex = 0;
  let isFlipped = false;

  // ===== FUNÇÕES =====
  function renderCard(index) {
    const card = flashcards[index];
    if (!card) return;

    questionText.textContent = card.question;
    answerText.textContent = card.answer;

    const total = flashcards.length;
    cardCounter.textContent = `${index + 1} / ${total}`;
    progressFill.style.width = `${((index + 1) / total) * 100}%`;

    updateDots(index);

    if (isFlipped) {
      cardInner.classList.remove('flipped');
      isFlipped = false;
    }

    prevBtn.disabled = (index === 0);
    nextBtn.disabled = (index === total - 1);
  }

  function buildDots() {
    dotNav.innerHTML = '';
    flashcards.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = 'dot';
      dot.setAttribute('aria-label', `Ir para pergunta ${idx + 1}`);
      dot.dataset.index = idx;
      dot.addEventListener('click', () => {
        currentIndex = idx;
        renderCard(currentIndex);
      });
      dotNav.appendChild(dot);
    });
  }

  function updateDots(activeIndex) {
    const dots = dotNav.querySelectorAll('.dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === activeIndex);
    });
  }

  function goToPrev() {
    if (currentIndex > 0) {
      currentIndex--;
      renderCard(currentIndex);
    }
  }

  function goToNext() {
    if (currentIndex < flashcards.length - 1) {
      currentIndex++;
      renderCard(currentIndex);
    }
  }

  function flipCard() {
    cardInner.classList.toggle('flipped');
    isFlipped = !isFlipped;
  }

  // ===== EVENTOS =====
  prevBtn.addEventListener('click', goToPrev);
  nextBtn.addEventListener('click', goToNext);
  flipBtn.addEventListener('click', flipCard);

  document.getElementById('flashcard').addEventListener('click', (e) => {
    if (e.target.closest('.ctrl-btn')) return;
    flipCard();
  });

  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    } else if (e.key === ' ' || e.key === 'Spacebar') {
      e.preventDefault();
      flipCard();
    }
  });

  // ===== INICIALIZA =====
  buildDots();
  renderCard(0);
})();