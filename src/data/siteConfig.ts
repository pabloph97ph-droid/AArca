export interface SocialLinkConfig {
  id: string;
  label: string;
  url: string;
}

export interface SiteConfig {
  brandName: string;
  signature: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  heroImage: string;
  interiorHallImage: string;
  socialLinks: SocialLinkConfig[];
  institutionalInfo: {
    summary: string;
    nature: string;
    locationNote: string;
  };
  privacyPolicy: {
    title: string;
    paragraphs: string[];
  };
}

/**
 * Estrutura central de configuração do Movimento ARCA.
 * Para exibir redes sociais no rodapé, preencha o campo `url` correspondente.
 * Links com `url` vazio permanecem ocultos automaticamente.
 */
export const SITE_CONFIG: SiteConfig = {
  brandName: 'MOVIMENTO ARCA',
  signature: 'Consciência, Travessia e Expansão.',
  whatsappNumber: '5511914966246',
  whatsappDisplay: '+55 11 91496-6246',
  heroImage: '/src/assets/images/arca_arrival_hero_1796167713229.jpg',
  interiorHallImage: '/src/assets/images/arca_interior_hall_1796167713967.jpg',
  socialLinks: [
    { id: 'instagram', label: 'Instagram', url: '' },
    { id: 'youtube', label: 'YouTube', url: '' },
    { id: 'linkedin', label: 'LinkedIn', url: '' },
  ],
  institutionalInfo: {
    summary:
      'Movimento de desenvolvimento humano, educação, conexões e negócios.',
    nature:
      'Não somos uma instituição religiosa. Não somos apenas uma escola. Não somos uma página de vendas. Somos um movimento e um ecossistema em construção.',
    locationNote: 'Atendimento e recepção de novos integrantes via WhatsApp oficial.',
  },
  privacyPolicy: {
    title: 'Política de Privacidade e Uso de Informações',
    paragraphs: [
      'O Movimento ARCA respeita a sua privacidade e trata com seriedade todas as informações compartilhadas voluntariamente durante o questionário de entrada.',
      'Os dados informados (como nome, WhatsApp, e-mail, cidade e interesses de desenvolvimento) não são armazenados em bancos de dados externos nem comercializados com terceiros por este portal.',
      'Ao finalizar o questionário e autorizar o contato, suas respostas são organizadas localmente no seu próprio navegador e encaminhadas diretamente para o WhatsApp oficial do Movimento ARCA (+55 11 91496-6246), mediante sua confirmação final de envio no aplicativo.',
      'Utilizamos essas informações exclusivamente para acolhimento, direcionamento às trilhas e programas gratuitos de interesse e envio de convite para os espaços da comunidade.',
      'Você pode optar por não preencher as perguntas opcionais ou solicitar a interrupção de contato a qualquer momento diretamente pelo WhatsApp oficial.',
    ],
  },
};
