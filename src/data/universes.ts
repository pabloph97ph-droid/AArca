export type UniverseId =
  | 'expansao'
  | 'vital'
  | 'new-money'
  | 'consciencia'
  | 'raizes'
  | 'legado';

export interface UniverseProject {
  id: string;
  title: string;
  description: string;
  statusNote?: string;
  customIntention: string;
}

export interface UniverseProfessional {
  id: string;
  name: string;
  specialty: string;
  photoUrl?: string;
  bio?: string;
}

export interface UniverseAgendaItem {
  id: string;
  title: string;
  schedule: string;
  format: string;
}

export interface EditableResourceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  status: 'em_preparacao' | 'aberto_interesse';
}

export interface UniverseData {
  id: UniverseId;
  name: string;
  stainedGlassSubtitle: string;
  headline: string;
  paragraphs: string[];
  practicalHeading: string;
  practicalSubheading: string;
  practicalNote?: string;
  ctaLabel: string;
  defaultIntention: string;
  theme: {
    accentHex: string;
    glowRgba: string;
    secondaryHex: string;
    borderTint: string;
    atmosphereLabel: string;
  };
  visual: {
    type: 'image' | 'procedural';
    imageUrl?: string;
    proceduralKey?: 'new-money' | 'raizes';
    alt: string;
  };
  projects: UniverseProject[];
  /**
   * Espaço editável para profissionais participantes.
   * Mantenha vazio até que profissionais reais autorizem a publicação de nome, foto e especialidade.
   */
  professionals: UniverseProfessional[];
  /**
   * Espaço editável para agenda confirmada desta trilha.
   * Não publique datas ou horários não confirmados.
   */
  agenda: UniverseAgendaItem[];
  /**
   * Estrutura editável para materiais, livros e recursos futuros (ex.: Raízes).
   */
  editableResources?: EditableResourceItem[];
}

export const UNIVERSES: UniverseData[] = [
  {
    id: 'expansao',
    name: 'EXPANSÃO',
    stainedGlassSubtitle: 'Horizontes, Comunicação e Cultura Global',
    headline: 'O MUNDO É MAIOR DO QUE AS INFORMAÇÕES QUE CHEGAM ATÉ VOCÊ.',
    paragraphs: [
      'Expandir é ultrapassar as fronteiras daquilo que conhecemos.',
      'É desenvolver nossa comunicação, acessar novas fontes de informação, conhecer outras culturas e compreender as possibilidades que existem além da nossa realidade atual.',
      'A comunicação transforma relações, amplia oportunidades profissionais e permite construir conexões que antes pareciam distantes.',
      'Queremos despertar a liberdade de conhecer, comunicar, perguntar, explorar e descobrir novos caminhos.',
    ],
    practicalHeading: 'COLOQUE ESSE CONHECIMENTO EM MOVIMENTO.',
    practicalSubheading: 'PROJETOS E INICIATIVAS',
    practicalNote:
      'Temas como passaportes, vistos e viagens são conduzidos como frentes de exploração, orientação inicial e conexão com parceiros conforme a demanda dos participantes.',
    ctaLabel: 'QUERO EXPANDIR MINHA VIDA',
    defaultIntention: 'Quero expandir minha vida.',
    theme: {
      accentHex: '#4E86B8',
      glowRgba: 'rgba(78, 134, 184, 0.38)',
      secondaryHex: '#C8A055',
      borderTint: 'rgba(115, 168, 214, 0.35)',
      atmosphereLabel: 'Oceano, bússolas, mapas abertos e luz azul-dourada',
    },
    visual: {
      type: 'image',
      imageUrl: '/src/assets/images/vitral_expansao_1796167715330.jpg',
      alt: 'Vitral monumental representando embarcação ao amanhecer, bússola dourada e mapas náuticos abertos sobre o oceano',
    },
    projects: [
      {
        id: 'jumper-ingles',
        title: 'Aprender inglês — Jumper',
        description:
          'Desenvolvimento prático do idioma inglês para ampliar repertório cultural, profissional e acesso direto a fontes internacionais de conhecimento.',
        customIntention: 'Quero conhecer e participar do programa Jumper de inglês.',
      },
      {
        id: 'comunicacao-expressao',
        title: 'Comunicação e expressão',
        description:
          'Aperfeiçoamento da clareza, oratória, escuta ativa e presença comunicativa para relações pessoais e ambientes profissionais.',
        customIntention: 'Quero desenvolver minha comunicação e expressão na ARCA.',
      },
      {
        id: 'passaportes-vistos',
        title: 'Passaportes e vistos',
        description:
          'Espaço de exploração, troca de experiências, orientação informativa e conexão com parceiros para quem planeja ampliar sua mobilidade internacional.',
        statusNote: 'Exploração e orientação com parceiros',
        customIntention:
          'Tenho interesse em orientação e conexões sobre passaportes e vistos.',
      },
      {
        id: 'viagens-internacionais',
        title: 'Viagens e experiências internacionais',
        description:
          'Diálogos, intercâmbio de vivências e roteiros de exploração cultural para expandir referências além das fronteiras habituais.',
        statusNote: 'Exploração e conexões em desenvolvimento',
        customIntention:
          'Quero saber mais sobre viagens e experiências internacionais na ARCA.',
      },
      {
        id: 'entrevistas-conexoes-globais',
        title: 'Entrevistas e conexões globais',
        description:
          'Conversas com pessoas que vivem, trabalham ou empreendem em diferentes países, compartilhando caminhos reais de adaptação e aprendizado.',
        customIntention:
          'Quero acompanhar e participar das entrevistas e conexões globais.',
      },
    ],
    professionals: [],
    agenda: [],
  },
  {
    id: 'vital',
    name: 'VITAL',
    stainedGlassSubtitle: 'Corpo, Mente e Hábitos Conscientes',
    headline: 'DE QUE ADIANTA CONQUISTAR O MUNDO SE NÃO TEMOS VITALIDADE PARA VIVÊ-LO?',
    paragraphs: [
      'O corpo e a mente são fundamentos da nossa existência.',
      'Nossa alimentação, nosso movimento, nosso descanso e nossos hábitos influenciam diretamente a maneira como vivemos.',
      'Queremos investigar, aprender e desenvolver hábitos mais conscientes, transformando conhecimento em experiências práticas e compartilhadas.',
      'Vital é um espaço para conversar sobre saúde integral, alimentação, exercício, comportamento e qualidade de vida.',
    ],
    practicalHeading: 'EXPLORE AS POSSIBILIDADES.',
    practicalSubheading: 'PROJETOS E INICIATIVAS',
    practicalNote:
      'Os encontros e desafios do universo Vital têm caráter educativo e comunitário sobre rotina e hábitos conscientes, não substituindo acompanhamento médico ou nutricional individualizado.',
    ctaLabel: 'QUERO VITALIDADE EM MINHA VIDA',
    defaultIntention: 'Quero vitalidade em minha vida.',
    theme: {
      accentHex: '#3D8B62',
      glowRgba: 'rgba(61, 139, 98, 0.36)',
      secondaryHex: '#D1A95A',
      borderTint: 'rgba(84, 168, 122, 0.34)',
      atmosphereLabel: 'Florestas exuberantes, cachoeiras e luz verde-dourada',
    },
    visual: {
      type: 'image',
      imageUrl: '/src/assets/images/vitral_vital_1796167715343.jpg',
      alt: 'Vitral monumental com floresta verdejante, cachoeira luminosa e raios de sol dourados',
    },
    projects: [
      {
        id: 'desafio-vital-15-dias',
        title: 'Desafio Vital de 15 dias',
        description:
          'Iniciativa em desenvolvimento voltada à construção coletiva de rotina equilibrada, movimento, descanso e alimentação consciente, aberta para manifestações de interesse.',
        statusNote: 'Em desenvolvimento · Aberto a manifestações de interesse',
        customIntention:
          'Quero manifestar interesse no Desafio Vital de 15 dias.',
      },
      {
        id: 'alimentacao-consciente',
        title: 'Alimentação consciente',
        description:
          'Conversas e aprendizados práticos sobre escolhas alimentares equilibradas, relação com a comida e organização sustentável do dia a dia.',
        customIntention:
          'Quero aprender e participar das iniciativas de alimentação consciente.',
      },
      {
        id: 'movimento-exercicio',
        title: 'Movimento e exercício',
        description:
          'Estímulo à constância na prática física, mobilidade, força e vitalidade cotidiana respeitando o ritmo de cada pessoa.',
        customIntention:
          'Quero participar dos projetos de movimento e exercício do universo Vital.',
      },
      {
        id: 'saude-integral',
        title: 'Saúde integral',
        description:
          'Visão integrada entre sono, energia diária, ambiente, prevenção de desgaste e hábitos que sustentam qualidade de vida ao longo do tempo.',
        customIntention:
          'Quero explorar os conteúdos e encontros sobre saúde integral.',
      },
      {
        id: 'mente-cerebro-comportamento',
        title: 'Mente, cérebro e comportamento',
        description:
          'Investigação educativa sobre atenção, formação de hábitos, gestão do estresse e clareza mental no cotidiano.',
        customIntention:
          'Tenho interesse nos encontros sobre mente, cérebro e comportamento.',
      },
    ],
    professionals: [],
    agenda: [],
  },
  {
    id: 'new-money',
    name: 'NEW MONEY',
    stainedGlassSubtitle: 'Negócios, Valor e Conexões Reais',
    headline: 'E SE SUAS PRÓXIMAS OPORTUNIDADES ESTIVEREM NAS CONEXÕES QUE VOCÊ AINDA NÃO CONSTRUIU?',
    paragraphs: [
      'O dinheiro também nasce da capacidade de gerar valor, desenvolver conhecimentos, comunicar ideias e construir relações.',
      'New Money é um espaço de encontro entre empresários, profissionais e pessoas interessadas em desenvolver novas possibilidades de renda e crescimento.',
      'Queremos conversar com pessoas que construíram negócios, aprender com suas experiências e aproximar quem deseja compartilhar conhecimento de quem precisa de oportunidades.',
      'Aqui, conexões podem se transformar em projetos, parcerias e novas possibilidades.',
    ],
    practicalHeading: 'COLOQUE ESSE CONHECIMENTO EM MOVIMENTO.',
    practicalSubheading: 'PROJETOS E INICIATIVAS',
    practicalNote:
      'Resultados financeiros e comerciais dependem de trabalho, aprendizado contínuo, execução e contexto de mercado; o espaço promove educação, networking e geração real de valor.',
    ctaLabel: 'QUERO CONSTRUIR NOVAS CONEXÕES E OPORTUNIDADES',
    defaultIntention: 'Quero construir novas conexões e oportunidades.',
    theme: {
      accentHex: '#9E2A3F',
      glowRgba: 'rgba(158, 42, 63, 0.42)',
      secondaryHex: '#D4A857',
      borderTint: 'rgba(200, 160, 85, 0.36)',
      atmosphereLabel: 'Cidades monumentais, pontes, caminhos interligados, dourado e bordô',
    },
    visual: {
      type: 'procedural',
      proceduralKey: 'new-money',
      alt: 'Vitral monumental em bordô e dourado representando pontes de pedra, torres renascentistas e caminhos iluminados interligados',
    },
    projects: [
      {
        id: 'podcast-new-money',
        title: 'Participar do podcast New Money',
        description:
          'Espaço de entrevistas com empresários, criadores e profissionais para compartilhar trajetórias reais, erros, aprendizados e visão de negócios.',
        customIntention:
          'Tenho interesse em participar ou sugerir pauta para o podcast New Money.',
      },
      {
        id: 'apresentar-meu-negocio',
        title: 'Apresentar meu negócio',
        description:
          'Oportunidade para apresentar sua empresa, serviço ou projeto ao ecossistema da ARCA em busca de visibilidade, troca estratégica e sinergias.',
        customIntention:
          'Quero apresentar meu negócio dentro da frente New Money.',
      },
      {
        id: 'renda-online',
        title: 'Desenvolver renda online',
        description:
          'Aprendizado estruturado sobre modelos de trabalho digital, oferta de serviços, habilidades demandadas e construção responsável de fontes de renda pela internet.',
        customIntention:
          'Quero desenvolver novas possibilidades de renda pela internet.',
      },
      {
        id: 'regularizacao-dividas',
        title: 'Regularização de dívidas',
        description:
          'Educação financeira prática e conexão com caminhos de organização para retomar clareza sobre passivos, fluxo financeiro e planejamento.',
        customIntention:
          'Quero conhecer iniciativas e orientações sobre regularização de dívidas.',
      },
      {
        id: 'networking-empresarial',
        title: 'Networking empresarial',
        description:
          'Rodas de conversa e encontros entre empreendedores e especialistas para fortalecer relações de confiança e colaboração mútua.',
        customIntention:
          'Quero participar dos encontros de networking empresarial da ARCA.',
      },
      {
        id: 'parcerias-comerciais',
        title: 'Parcerias e oportunidades comerciais',
        description:
          'Ambiente voltado à criação de alianças comerciais éticas, projetos conjuntos e conexão entre quem oferta soluções e quem precisa delas.',
        customIntention:
          'Tenho interesse em explorar parcerias e oportunidades comerciais na ARCA.',
      },
    ],
    professionals: [],
    agenda: [],
  },
  {
    id: 'consciencia',
    name: 'CONSCIÊNCIA',
    stainedGlassSubtitle: 'Leitura, Reflexão e Investigação Interior',
    headline: 'QUANTO DA SUA VIDA É UMA ESCOLHA CONSCIENTE E QUANTO É APENAS UMA REPETIÇÃO?',
    paragraphs: [
      'Desenvolver consciência é aprender a observar nossos pensamentos, compreender nossos comportamentos e participar mais intencionalmente da construção da própria vida.',
      'Queremos abrir espaços para reflexão, leitura, escrita, meditação e investigação interior.',
      'Não buscamos respostas prontas para todas as perguntas. Buscamos desenvolver a capacidade de perguntar, compreender, interpretar e encontrar direção.',
    ],
    practicalHeading: 'EXPLORE AS POSSIBILIDADES.',
    practicalSubheading: 'PROJETOS E INICIATIVAS',
    ctaLabel: 'QUERO AMPLIAR MINHA CONSCIÊNCIA',
    defaultIntention: 'Quero ampliar minha consciência.',
    theme: {
      accentHex: '#7358B5',
      glowRgba: 'rgba(115, 88, 181, 0.38)',
      secondaryHex: '#E0B86A',
      borderTint: 'rgba(148, 126, 212, 0.34)',
      atmosphereLabel: 'Bibliotecas monumentais, estrelas, tons violeta e luz dourada contemplativa',
    },
    visual: {
      type: 'image',
      imageUrl: '/src/assets/images/vitral_consciencia_1796167715265.jpg',
      alt: 'Vitral monumental com biblioteca circular antiga sob cúpula estrelada em violeta e luz dourada de velas',
    },
    projects: [
      {
        id: 'clube-do-livro',
        title: 'Clube do Livro',
        description:
          'Leituras compartilhadas e diálogos estruturados sobre obras fundamentais para ampliar repertório humano, filosófico e prático.',
        customIntention: 'Quero participar do Clube do Livro do Movimento ARCA.',
      },
      {
        id: 'meditacao-reflexao',
        title: 'Meditação e reflexão',
        description:
          'Práticas de pausa, atenção plena e contemplação para reduzir o automatismo diário e cultivar presença nas decisões.',
        customIntention:
          'Quero participar dos encontros de meditação e reflexão.',
      },
      {
        id: 'extracao-conhecimento',
        title: 'Extração de conhecimento',
        description:
          'Métodos para sintetizar ideias, organizar estudos, conectar referências e transformar leitura passiva em aprendizado aplicável.',
        customIntention:
          'Tenho interesse nas oficinas de extração de conhecimento.',
      },
      {
        id: 'leitura-interpretacao',
        title: 'Leitura e interpretação',
        description:
          'Desenvolvimento da capacidade analítica e interpretativa diante de textos complexos, narrativas e contextos contemporâneos.',
        customIntention:
          'Quero desenvolver leitura e interpretação junto ao universo Consciência.',
      },
      {
        id: 'escrita-autoconhecimento',
        title: 'Escrita e autoconhecimento',
        description:
          'Exercícios de escrita reflexiva para dar clareza ao pensamento, revisar escolhas e acompanhar a própria travessia pessoal.',
        customIntention:
          'Quero participar das práticas de escrita e autoconhecimento.',
      },
    ],
    professionals: [],
    agenda: [],
  },
  {
    id: 'raizes',
    name: 'RAÍZES',
    stainedGlassSubtitle: 'Família, Infância e Fundamentos',
    headline: 'NENHUMA GRANDE CONSTRUÇÃO PERMANECE DE PÉ SEM FUNDAMENTOS FORTES.',
    paragraphs: [
      'Nossa história, nossa família, nossos relacionamentos e os valores que cultivamos influenciam profundamente quem somos e quem podemos nos tornar.',
      'Queremos desenvolver conversas que fortaleçam vínculos, estimulem responsabilidade e contribuam para relações mais conscientes.',
      'Raízes é um espaço para aprender sobre família, infância, educação, identidade e os fundamentos que sustentam uma vida.',
    ],
    practicalHeading: 'COLOQUE ESSE CONHECIMENTO EM MOVIMENTO.',
    practicalSubheading: 'PROJETOS E INICIATIVAS',
    practicalNote:
      'O acervo de materiais e iniciativas familiares está em curadoria contínua; abaixo mantemos uma estrutura editável para incorporar apenas recursos efetivamente disponíveis.',
    ctaLabel: 'QUERO FORTALECER MINHAS RAÍZES',
    defaultIntention: 'Quero fortalecer minhas raízes.',
    theme: {
      accentHex: '#B65A2E',
      glowRgba: 'rgba(182, 90, 46, 0.4)',
      secondaryHex: '#D89E4A',
      borderTint: 'rgba(208, 128, 72, 0.36)',
      atmosphereLabel: 'Árvores monumentais, raízes profundas, âmbar, madeira e vermelho acolhedor',
    },
    visual: {
      type: 'procedural',
      proceduralKey: 'raizes',
      alt: 'Vitral monumental em âmbar, madeira e vermelho profundo retratando uma árvore ancestral com raízes luminosas',
    },
    projects: [
      {
        id: 'conversas-familia-infancia',
        title: 'Conversas sobre família e infância',
        description:
          'Rodas de diálogo sobre vínculo familiar, presença, escuta, limites saudáveis e formação humana desde os primeiros anos.',
        customIntention:
          'Quero participar das conversas sobre família e infância.',
      },
      {
        id: 'livros-materiais-educacionais',
        title: 'Livros e materiais educacionais',
        description:
          'Curadoria e estruturação de títulos e guias de apoio voltados à educação, valores e desenvolvimento familiar.',
        statusNote: 'Acervo em organização editorial',
        customIntention:
          'Quero saber mais sobre os livros e materiais educacionais do universo Raízes.',
      },
      {
        id: 'recursos-aprendizagem',
        title: 'Recursos de aprendizagem',
        description:
          'Referências e ferramentas práticas para pais, educadores e famílias que buscam fortalecer o aprendizado no ambiente doméstico.',
        statusNote: 'Estrutura aberta a novas contribuições',
        customIntention:
          'Tenho interesse nos recursos de aprendizagem para famílias.',
      },
      {
        id: 'produtos-iniciativas-familias',
        title: 'Produtos e iniciativas para famílias',
        description:
          'Espaço destinado a reunir projetos, encontros e iniciativas cuidadosamente selecionadas para o cotidiano familiar, sem comercialização antecipada de itens não confirmados.',
        statusNote: 'Catálogo em estruturação',
        customIntention:
          'Quero acompanhar as próximas iniciativas e materiais para famílias.',
      },
    ],
    editableResources: [
      {
        id: 'acervo-raizes-01',
        title: 'Acervo Editorial de Livros e Guias Familiares',
        category: 'Estrutura Editável · Livros e Materiais',
        description:
          'Espaço reservado para inclusão direta dos livros e cadernos educacionais já existentes assim que disponibilizados pela curadoria do Movimento ARCA.',
        status: 'aberto_interesse',
      },
      {
        id: 'acervo-raizes-02',
        title: 'Ciclo de Encontros — Fundamentos da Educação e Vínculos',
        category: 'Estrutura Editável · Recursos de Aprendizagem',
        description:
          'Módulo em preparação para reunir gravações, roteiros de conversa em família e recomendações bibliográficas confirmadas.',
        status: 'em_preparacao',
      },
    ],
    professionals: [],
    agenda: [],
  },
  {
    id: 'legado',
    name: 'LEGADO',
    stainedGlassSubtitle: 'Criação, Tecnologia e Negócios Reais',
    headline: 'O QUE EXISTE DENTRO DE VOCÊ QUE AINDA NÃO FOI TRANSFORMADO EM VALOR PARA O MUNDO?',
    paragraphs: [
      'Conhecimentos, experiências, histórias e habilidades podem se transformar em projetos, produtos, empresas e contribuições capazes de alcançar outras pessoas.',
      'Legado é sobre dar forma àquilo que carregamos.',
      'É aprender a criar, comunicar, produzir, desenvolver negócios e utilizar as ferramentas disponíveis para ampliar nosso impacto.',
      'Queremos transformar ideias em projetos reais, conhecimento em produtos e experiências em valor.',
    ],
    practicalHeading: 'COLOQUE ESSE CONHECIMENTO EM MOVIMENTO.',
    practicalSubheading: 'PROJETOS E INICIATIVAS',
    practicalNote:
      'Aqui o conceito de legado ganha forma concreta: estruturamos negócios, produtos digitais, presença online e tecnologia aplicada para transformar saberes em entregas reais.',
    ctaLabel: 'QUERO CONSTRUIR MEU LEGADO',
    defaultIntention: 'Quero construir meu legado.',
    theme: {
      accentHex: '#C8A055',
      glowRgba: 'rgba(200, 160, 85, 0.42)',
      secondaryHex: '#7A1F31',
      borderTint: 'rgba(229, 196, 130, 0.42)',
      atmosphereLabel: 'Oficinas criativas, estética renascentista-futurista e luz dourada intensa',
    },
    visual: {
      type: 'image',
      imageUrl: '/src/assets/images/vitral_legado_1796167717022.jpg',
      alt: 'Vitral monumental retratando ateliê renascentista iluminado por feixe dourado e geometrias luminosas de criação',
    },
    projects: [
      {
        id: 'ia-para-empresas',
        title: 'Inteligência artificial para empresas',
        description:
          'Aplicação prática de inteligência artificial em atendimento, análise, operações e produtividade empresarial para negócios reais.',
        customIntention: 'Quero aplicar inteligência artificial no meu negócio.',
      },
      {
        id: 'automacao-negocios',
        title: 'Automação de negócios',
        description:
          'Desenho e integração de fluxos operacionais e comerciais para reduzir retrabalho e dar escala organizada às empresas.',
        customIntention:
          'Quero conhecer soluções e projetos de automação de negócios.',
      },
      {
        id: 'desenvolvimento-produtos-digitais',
        title: 'Desenvolvimento de produtos digitais',
        description:
          'Concepção, validação e lançamento de cursos, plataformas, aplicativos e soluções digitais estruturadas com clareza.',
        customIntention:
          'Quero desenvolver um produto digital com apoio da frente Legado.',
      },
      {
        id: 'sites-projetos-internet',
        title: 'Desenvolvimento de sites e projetos de internet',
        description:
          'Criação de portais, páginas institucionais e arquiteturas digitais de alto padrão voltadas à autoridade e conversão.',
        customIntention:
          'Quero desenvolver um site ou projeto de internet pela ARCA.',
      },
      {
        id: 'maquina-conteudo',
        title: 'Máquina de conteúdo',
        description:
          'Estrutura editorial e fluxo de produção contínua para transformar conhecimento técnico ou empresarial em comunicação consistente.',
        customIntention:
          'Quero estruturar uma máquina de conteúdo para minha marca ou projeto.',
      },
      {
        id: 'posicionamento-redes-sociais',
        title: 'Posicionamento e crescimento nas redes sociais',
        description:
          'Estratégia de narrativa, identidade visual e consistência nas plataformas digitais para ampliar alcance com autenticidade.',
        customIntention:
          'Quero melhorar meu posicionamento e crescimento nas redes sociais.',
      },
      {
        id: 'presenca-digital',
        title: 'Presença digital',
        description:
          'Consolidação coerente de marca, canais e pontos de contato para que empresas e especialistas sejam encontrados e compreendidos.',
        customIntention:
          'Quero fortalecer minha presença digital através da ARCA.',
      },
      {
        id: 'producao-livros',
        title: 'Produção de livros',
        description:
          'Acompanhamento de estruturação, escrita e publicação de obras que eternizam método, trajetória e visão de mundo.',
        customIntention:
          'Tenho interesse em transformar minha experiência na produção de um livro.',
      },
      {
        id: 'conhecimento-em-produtos',
        title: 'Transformação de conhecimento em produtos',
        description:
          'Metodologia prática para empacotar saberes acumulados em mentorias, formações, sistemas ou negócios sustentáveis.',
        customIntention:
          'Quero transformar meu conhecimento em produtos e negócios reais.',
      },
    ],
    professionals: [],
    agenda: [],
  },
];

export function getUniverseById(id: UniverseId): UniverseData {
  return UNIVERSES.find((u) => u.id === id) ?? UNIVERSES[0];
}
