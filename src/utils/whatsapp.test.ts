import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  formatWhatsAppMessage,
  INITIAL_QUIZ_ANSWERS,
  resolveDynamicIntention,
  validateQuizStep,
  type QuizAnswers,
} from './whatsapp';

const SAMPLE_ANSWERS: QuizAnswers = {
  name: 'Marina Costa',
  whatsapp: '(11) 98765-4321',
  email: 'marina@exemplo.com.br',
  city: 'São Paulo',
  occupation: 'Empreendedora',
  goal: 'Estruturar automação e novos produtos',
  interestReason: 'A proposta de comunidade e prática real',
  authorized: true,
};

test('resolveDynamicIntention handles home page and universe trails', () => {
  assert.equal(
    resolveDynamicIntention({ origin: 'Página inicial' }),
    'Quero desenvolver minha vida em todas as áreas.'
  );
  assert.equal(
    resolveDynamicIntention({ origin: 'Universo Expansão', trail: 'EXPANSÃO' }),
    'Quero expandir minha vida.'
  );
  assert.equal(
    resolveDynamicIntention({ origin: 'Universo Vital', trail: 'VITAL' }),
    'Quero vitalidade em minha vida.'
  );
  assert.equal(
    resolveDynamicIntention({ origin: 'Universo New Money', trail: 'NEW MONEY' }),
    'Quero construir novas conexões e oportunidades.'
  );
  assert.equal(
    resolveDynamicIntention({ origin: 'Universo Consciência', trail: 'CONSCIÊNCIA' }),
    'Quero ampliar minha consciência.'
  );
  assert.equal(
    resolveDynamicIntention({ origin: 'Universo Raízes', trail: 'RAÍZES' }),
    'Quero fortalecer minhas raízes.'
  );
  assert.equal(
    resolveDynamicIntention({ origin: 'Universo Legado', trail: 'LEGADO' }),
    'Quero construir meu legado.'
  );
});

test('resolveDynamicIntention prioritizes custom project intention', () => {
  assert.equal(
    resolveDynamicIntention({
      origin: 'Universo Legado — Projeto',
      trail: 'LEGADO',
      project: 'Inteligência artificial para empresas',
      intention: 'Quero aplicar inteligência artificial no meu negócio.',
    }),
    'Quero aplicar inteligência artificial no meu negócio.'
  );
});

test('validateQuizStep validates required fields, allows optional 5-7, and enforces authorization', () => {
  assert.equal(validateQuizStep(0, { ...INITIAL_QUIZ_ANSWERS, name: 'A' }).valid, false);
  assert.equal(validateQuizStep(0, { ...INITIAL_QUIZ_ANSWERS, name: 'Ana' }).valid, true);

  assert.equal(validateQuizStep(1, { ...INITIAL_QUIZ_ANSWERS, whatsapp: '123' }).valid, false);
  assert.equal(
    validateQuizStep(1, { ...INITIAL_QUIZ_ANSWERS, whatsapp: '11 91496-6246' }).valid,
    true
  );

  assert.equal(validateQuizStep(2, { ...INITIAL_QUIZ_ANSWERS, email: 'invalido' }).valid, false);
  assert.equal(
    validateQuizStep(2, { ...INITIAL_QUIZ_ANSWERS, email: 'contato@arca.org' }).valid,
    true
  );

  assert.equal(validateQuizStep(3, { ...INITIAL_QUIZ_ANSWERS, city: '' }).valid, false);
  assert.equal(validateQuizStep(3, { ...INITIAL_QUIZ_ANSWERS, city: 'Curitiba' }).valid, true);

  // Steps 4, 5, 6 (questions 5, 6, 7) are optional
  assert.equal(validateQuizStep(4, INITIAL_QUIZ_ANSWERS).valid, true);
  assert.equal(validateQuizStep(5, INITIAL_QUIZ_ANSWERS).valid, true);
  assert.equal(validateQuizStep(6, INITIAL_QUIZ_ANSWERS).valid, true);

  // Authorization required on final confirmation step
  assert.equal(validateQuizStep(7, { ...SAMPLE_ANSWERS, authorized: false }).valid, false);
  assert.equal(validateQuizStep(7, { ...SAMPLE_ANSWERS, authorized: true }).valid, true);
});

test('formatWhatsAppMessage and buildWhatsAppUrl include all fields and encode properly', () => {
  const msg = formatWhatsAppMessage(SAMPLE_ANSWERS, {
    origin: 'Universo Legado — Projeto',
    trail: 'LEGADO',
    project: 'Inteligência artificial para empresas',
    intention: 'Quero aplicar inteligência artificial no meu negócio.',
  });

  assert.match(msg, /Olá! Quero conhecer o Movimento ARCA\./);
  assert.match(msg, /Nome: Marina Costa/);
  assert.match(msg, /Trilha: LEGADO/);
  assert.match(msg, /Projeto selecionado: Inteligência artificial para empresas/);
  assert.match(msg, /Quero aplicar inteligência artificial no meu negócio\./);

  const url = buildWhatsAppUrl('5511914966246', SAMPLE_ANSWERS, {
    origin: 'Página inicial',
  });
  assert.ok(url.startsWith('https://wa.me/5511914966246?text='));
  assert.ok(url.includes(encodeURIComponent('Marina Costa')));
  assert.ok(url.includes(encodeURIComponent('Quero desenvolver minha vida em todas as áreas.')));
});
