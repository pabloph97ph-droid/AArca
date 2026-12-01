export interface FreeProgramItem {
  id: string;
  title: string;
  universes: string;
  description: string;
}

export interface CommunityAgendaEntry {
  id: string;
  title: string;
  universe: string;
  statusLabel: string;
  notes: string;
}

export interface CommunityFront {
  id: string;
  title: string;
  audience: string;
  description: string;
  ctaLabel: string;
  originLabel: string;
  intention: string;
}

export const FREE_PROGRAMS: FreeProgramItem[] = [
  {
    id: 'lives-educativas',
    title: 'Lives educativas',
    universes: 'Transversal · Todos os Universos',
    description:
      'Encontros abertos ao vivo dedicados a expandir repertório, esclarecer dúvidas e apresentar visões práticas sobre desenvolvimento humano e negócios.',
  },
  {
    id: 'aulas-ingles',
    title: 'Aulas de inglês',
    universes: 'Expansão',
    description:
      'Sessões introdutórias e encontros de prática pelo projeto Jumper para destravar a compreensão e a comunicação no idioma.',
  },
  {
    id: 'entrevistas-empresarios',
    title: 'Entrevistas com empresários e especialistas',
    universes: 'New Money · Expansão',
    description:
      'Conversas francas sobre trajetória, decisões difíceis, construção de negócios e aprendizados de campo.',
  },
  {
    id: 'desafios-habitos',
    title: 'Desafios de hábitos saudáveis',
    universes: 'Vital',
    description:
      'Iniciativas coletivas em construção focadas em movimento diário, descanso, alimentação consciente e clareza mental.',
  },
  {
    id: 'clube-do-livro',
    title: 'Clube do Livro',
    universes: 'Consciência',
    description:
      'Leitura guiada e debate aprofundado sobre livros que provocam reflexão, senso crítico e amadurecimento.',
  },
  {
    id: 'conversas-familia',
    title: 'Conversas sobre família',
    universes: 'Raízes',
    description:
      'Diálogos acolhedores sobre infância, educação, valores e fortalecimento dos vínculos familiares.',
  },
  {
    id: 'meditacao-reflexao',
    title: 'Meditação e reflexão',
    universes: 'Consciência',
    description:
      'Espaços regulares de silêncio, atenção e investigação interior para sair do piloto automático.',
  },
  {
    id: 'ia-negocios',
    title: 'Inteligência artificial e negócios',
    universes: 'Legado · New Money',
    description:
      'Demonstrações e estudos aplicados sobre como utilizar tecnologia e automação de forma prática nas empresas.',
  },
  {
    id: 'desenvolvimento-projetos',
    title: 'Desenvolvimento de projetos',
    universes: 'Legado · Todos os Universos',
    description:
      'Acompanhamento de ideias em amadurecimento para transformar aprendizado em iniciativas reais de impacto.',
  },
];

/**
 * Área de agenda editável da Comunidade ARCA.
 * Mantenha eventos não confirmados fora desta lista. Quando houver datas oficiais,
 * basta inserir objetos neste array.
 */
export const COMMUNITY_AGENDA: CommunityAgendaEntry[] = [];

export const COMMUNITY_FRONTS: CommunityFront[] = [
  {
    id: 'comunidade-arca',
    title: 'COMUNIDADE ARCA',
    audience: 'Público geral e participantes dos programas',
    description:
      'Porta de entrada para quem deseja acompanhar aulas gratuitas, lives, clube do livro, conversas e construir uma jornada consistente de desenvolvimento.',
    ctaLabel: 'Solicitar entrada na Comunidade',
    originLabel: 'Comunidade — Comunidade ARCA',
    intention:
      'Quero participar da Comunidade ARCA e acompanhar os programas gratuitos.',
  },
  {
    id: 'multiplicadores-arca',
    title: 'MULTIPLICADORES ARCA',
    audience: 'Empresários, mentores, professores e especialistas',
    description:
      'Frente dedicada a quem já construiu experiência prática e deseja compartilhar conhecimento, ministrar encontros, orientar iniciantes e fortalecer o ecossistema.',
    ctaLabel: 'Quero atuar como Multiplicador',
    originLabel: 'Comunidade — Multiplicadores ARCA',
    intention:
      'Quero contribuir com o Movimento ARCA como Multiplicador e compartilhar conhecimento.',
  },
  {
    id: 'frente-new-money',
    title: 'NEW MONEY',
    audience: 'Interessados em trabalho digital, IA e renda online',
    description:
      'Núcleo focado em conexões empreendedoras, aplicação de inteligência artificial, negócios digitais e novas possibilidades de geração de valor.',
    ctaLabel: 'Quero entrar na frente New Money',
    originLabel: 'Comunidade — Frente New Money',
    intention:
      'Quero participar da frente New Money voltada a trabalho digital, IA e novas conexões.',
  },
];
