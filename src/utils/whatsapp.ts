export interface QuizContext {
  origin: string;
  trail?: string;
  project?: string;
  intention?: string;
}

export interface QuizAnswers {
  name: string;
  whatsapp: string;
  email: string;
  city: string;
  occupation: string;
  goal: string;
  interestReason: string;
  authorized: boolean;
}

export const INITIAL_QUIZ_ANSWERS: QuizAnswers = {
  name: '',
  whatsapp: '',
  email: '',
  city: '',
  occupation: '',
  goal: '',
  interestReason: '',
  authorized: false,
};

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

const TRAIL_INTENTIONS: Record<string, string> = {
  EXPANSÃO: 'Quero expandir minha vida.',
  VITAL: 'Quero vitalidade em minha vida.',
  'NEW MONEY': 'Quero construir novas conexões e oportunidades.',
  CONSCIÊNCIA: 'Quero ampliar minha consciência.',
  RAÍZES: 'Quero fortalecer minhas raízes.',
  LEGADO: 'Quero construir meu legado.',
};

export function resolveDynamicIntention(context: QuizContext): string {
  if (context.intention && context.intention.trim().length > 0) {
    return context.intention.trim();
  }

  if (context.trail) {
    const normalized = context.trail.trim().toUpperCase();
    if (TRAIL_INTENTIONS[normalized]) {
      return TRAIL_INTENTIONS[normalized];
    }
  }

  return 'Quero desenvolver minha vida em todas as áreas.';
}

export function validateQuizStep(
  stepIndex: number,
  answers: QuizAnswers
): ValidationResult {
  switch (stepIndex) {
    case 0: {
      const cleaned = answers.name.trim();
      if (cleaned.length < 2) {
        return {
          valid: false,
          error: 'Informe como podemos chamar você (mínimo 2 caracteres).',
        };
      }
      return { valid: true };
    }
    case 1: {
      const digits = answers.whatsapp.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) {
        return {
          valid: false,
          error: 'Informe um número de WhatsApp válido com DDD (ex.: 11 99999-9999).',
        };
      }
      return { valid: true };
    }
    case 2: {
      const email = answers.email.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailPattern.test(email)) {
        return {
          valid: false,
          error: 'Informe um endereço de e-mail válido.',
        };
      }
      return { valid: true };
    }
    case 3: {
      const city = answers.city.trim();
      if (city.length < 2) {
        return {
          valid: false,
          error: 'Informe a cidade em que você mora.',
        };
      }
      return { valid: true };
    }
    case 4:
    case 5:
    case 6:
      return { valid: true };
    case 7: {
      if (!answers.authorized) {
        return {
          valid: false,
          error:
            'É necessário autorizar o contato para encaminhar sua solicitação pelo WhatsApp.',
        };
      }
      return { valid: true };
    }
    default:
      return { valid: true };
  }
}

export function formatWhatsAppMessage(
  answers: QuizAnswers,
  context: QuizContext
): string {
  const intention = resolveDynamicIntention(context);
  const origin = context.origin.trim() || 'Página inicial';
  const trail = context.trail?.trim() || 'Todas as trilhas';
  const project = context.project?.trim() || 'Não especificado';

  const occupation = answers.occupation.trim() || 'Não informado';
  const goal = answers.goal.trim() || 'Não informado';
  const interestReason = answers.interestReason.trim() || 'Não informado';

  return [
    'Olá! Quero conhecer o Movimento ARCA.',
    '',
    `Nome: ${answers.name.trim()}`,
    `WhatsApp: ${answers.whatsapp.trim()}`,
    `E-mail: ${answers.email.trim()}`,
    `Cidade: ${answers.city.trim()}`,
    `Ocupação atual: ${occupation}`,
    `O que desejo desenvolver: ${goal}`,
    `O que despertou meu interesse: ${interestReason}`,
    '',
    `Origem do contato: ${origin}`,
    `Trilha: ${trail}`,
    `Projeto selecionado: ${project}`,
    '',
    'Minha intenção:',
    intention,
  ].join('\n');
}

export function buildWhatsAppUrl(
  phoneInternational: string,
  answers: QuizAnswers,
  context: QuizContext
): string {
  const digits = phoneInternational.replace(/\D/g, '');
  const text = formatWhatsAppMessage(answers, context);
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
