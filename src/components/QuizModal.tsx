import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  buildWhatsAppUrl,
  INITIAL_QUIZ_ANSWERS,
  resolveDynamicIntention,
  validateQuizStep,
  type QuizAnswers,
  type QuizContext,
} from '../utils/whatsapp';

interface QuizModalProps {
  isOpen: boolean;
  context: QuizContext;
  onClose: () => void;
  onCompleted: (waUrl: string) => void;
}

interface QuestionMeta {
  key: keyof Omit<QuizAnswers, 'authorized'>;
  number: number;
  label: string;
  helper: string;
  placeholder: string;
  type: 'text' | 'tel' | 'email' | 'textarea';
  optional: boolean;
}

const QUESTIONS: QuestionMeta[] = [
  {
    key: 'name',
    number: 1,
    label: 'Como podemos chamar você?',
    helper: 'Seu nome completo ou como prefere ser recebido no Movimento ARCA.',
    placeholder: 'Ex.: Mariana Almeida',
    type: 'text',
    optional: false,
  },
  {
    key: 'whatsapp',
    number: 2,
    label: 'Qual é o seu WhatsApp?',
    helper: 'Informe com DDD para nosso atendimento oficial dar continuidade ao seu convite.',
    placeholder: 'Ex.: (11) 99999-9999',
    type: 'tel',
    optional: false,
  },
  {
    key: 'email',
    number: 3,
    label: 'Qual é o seu e-mail?',
    helper: 'Utilizado apenas para identificação e eventuais convites dos programas.',
    placeholder: 'Ex.: seuemail@exemplo.com',
    type: 'email',
    optional: false,
  },
  {
    key: 'city',
    number: 4,
    label: 'Em qual cidade você mora?',
    helper: 'Ajuda a mapear encontros regionais e conexões próximas a você.',
    placeholder: 'Ex.: São Paulo — SP',
    type: 'text',
    optional: false,
  },
  {
    key: 'occupation',
    number: 5,
    label: 'Com o que você ocupa a maior parte do seu tempo atualmente?',
    helper: 'Pergunta opcional · Conte brevemente sobre seu trabalho, negócio ou estudos.',
    placeholder: 'Ex.: Sou empresário na área de serviços / estudante / profissional liberal...',
    type: 'textarea',
    optional: true,
  },
  {
    key: 'goal',
    number: 6,
    label: 'O que gostaria de aprender, desenvolver ou construir?',
    helper: 'Pergunta opcional · Compartilhe metas, projetos ou áreas que deseja fortalecer.',
    placeholder: 'Ex.: Desenvolver projetos digitais, melhorar minha saúde, ampliar conexões...',
    type: 'textarea',
    optional: true,
  },
  {
    key: 'interestReason',
    number: 7,
    label: 'O que despertou seu interesse na ARCA?',
    helper: 'Pergunta opcional · Conte o que chamou sua atenção nesta travessia.',
    placeholder: 'Ex.: O propósito de aprendizado coletivo e os projetos práticos...',
    type: 'textarea',
    optional: true,
  },
];

const TOTAL_STEPS = QUESTIONS.length + 1; // 7 questions + 1 confirmation/authorization step

export function QuizModal({
  isOpen,
  context,
  onClose,
  onCompleted,
}: QuizModalProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>(INITIAL_QUIZ_ANSWERS);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setStepIndex(0);
    setErrorMsg(null);
  }, [isOpen, context]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isOpen, stepIndex]);

  if (!isOpen) return null;

  const isReviewStep = stepIndex === QUESTIONS.length;
  const currentQuestion = !isReviewStep ? QUESTIONS[stepIndex] : null;
  const progressPercent = Math.round(((stepIndex + 1) / TOTAL_STEPS) * 100);
  const resolvedIntention = resolveDynamicIntention(context);

  const handleNext = () => {
    const check = validateQuizStep(stepIndex, answers);
    if (!check.valid) {
      setErrorMsg(check.error ?? 'Verifique o campo informado.');
      return;
    }
    setErrorMsg(null);
    if (stepIndex < TOTAL_STEPS - 1) {
      setStepIndex((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setErrorMsg(null);
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    }
  };

  const handleFinalize = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isReviewStep) {
      handleNext();
      return;
    }

    const check = validateQuizStep(stepIndex, answers);
    if (!check.valid) {
      setErrorMsg(check.error ?? 'Autorize o contato para continuar.');
      return;
    }

    const waUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, answers, context);

    // Open WhatsApp safely via synthetic anchor click (no window.open)
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onCompleted(waUrl);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070504]/88 p-3 sm:p-4 backdrop-blur-md"
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-[#C8A055]/40 bg-[#140D0B] shadow-2xl">
        {/* Progress Bar */}
        <div className="h-1 w-full bg-[#241915]">
          <div
            className="h-full bg-gradient-to-r from-[#7A1F31] to-[#E5C482] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#C8A055]/18 px-5 py-4 sm:px-8 sm:py-5">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#C8A055] tabular-nums">
              Etapa {stepIndex + 1} de {TOTAL_STEPS} · {context.trail ?? 'Movimento ARCA'}
            </p>
            <h2
              id="quiz-dialog-title"
              className="mt-1 font-display text-lg sm:text-2xl text-[#F2ECE1]"
            >
              Solicitação de Entrada e Contato
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar questionário"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#C8A055]/25 text-[#B8AE9E] transition-colors hover:border-[#E5C482] hover:text-[#F2ECE1]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleFinalize} noValidate className="px-5 py-5 sm:px-8 sm:py-7">
          {currentQuestion ? (
            <div className="min-h-[185px] sm:min-h-[210px] flex flex-col justify-between">
              <div>
                <label
                  htmlFor={`quiz-field-${currentQuestion.key}`}
                  className="block font-display text-xl sm:text-3xl text-[#F2ECE1] leading-snug mb-2"
                >
                  {currentQuestion.label}
                </label>
                <p className="text-sm text-[#B8AE9E] mb-5 sm:mb-6">{currentQuestion.helper}</p>

                {currentQuestion.type === 'textarea' ? (
                  <textarea
                    id={`quiz-field-${currentQuestion.key}`}
                    ref={(el) => {
                      inputRef.current = el;
                    }}
                    rows={3}
                    value={answers[currentQuestion.key]}
                    onChange={(e) => {
                      setErrorMsg(null);
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQuestion.key]: e.target.value,
                      }));
                    }}
                    placeholder={currentQuestion.placeholder}
                    className="w-full border border-[#C8A055]/35 bg-[#0B0807] px-4 py-3 text-base text-[#F2ECE1] placeholder:text-[#786F62] focus:border-[#E5C482] focus:outline-none"
                  />
                ) : (
                  <input
                    id={`quiz-field-${currentQuestion.key}`}
                    ref={(el) => {
                      inputRef.current = el;
                    }}
                    type={currentQuestion.type}
                    value={answers[currentQuestion.key]}
                    onChange={(e) => {
                      setErrorMsg(null);
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQuestion.key]: e.target.value,
                      }));
                    }}
                    placeholder={currentQuestion.placeholder}
                    required={!currentQuestion.optional}
                    className="w-full border border-[#C8A055]/35 bg-[#0B0807] px-4 py-3.5 text-base text-[#F2ECE1] placeholder:text-[#786F62] focus:border-[#E5C482] focus:outline-none"
                  />
                )}

                {errorMsg && (
                  <p role="alert" className="mt-3 text-sm text-[#F28B82]">
                    {errorMsg}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl text-[#F2ECE1] mb-2">
                  Confirmar envio pelo WhatsApp
                </h3>
                <p className="text-xs sm:text-sm text-[#B8AE9E] leading-relaxed">
                  Suas respostas serão organizadas e encaminhadas diretamente para o
                  WhatsApp oficial do Movimento ARCA ({SITE_CONFIG.whatsappDisplay}) para
                  atendimento e solicitação de convite. Você confirmará o envio dentro do
                  próprio WhatsApp.
                </p>
              </div>

              <div className="border border-[#C8A055]/20 bg-[#0B0807]/80 p-3.5 sm:p-4 text-xs text-[#D8CFC0] space-y-1.5">
                <p>
                  <strong className="text-[#E5C482]">Origem:</strong> {context.origin}
                </p>
                {context.trail && (
                  <p>
                    <strong className="text-[#E5C482]">Trilha:</strong> {context.trail}
                  </p>
                )}
                {context.project && (
                  <p>
                    <strong className="text-[#E5C482]">Projeto:</strong> {context.project}
                  </p>
                )}
                <p>
                  <strong className="text-[#E5C482]">Intenção:</strong> {resolvedIntention}
                </p>
              </div>

              <label className="flex items-start gap-3 cursor-pointer select-none border border-[#C8A055]/25 bg-[#17100D] p-3.5 sm:p-4">
                <input
                  type="checkbox"
                  checked={answers.authorized}
                  onChange={(e) => {
                    setErrorMsg(null);
                    setAnswers((prev) => ({ ...prev, authorized: e.target.checked }));
                  }}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#7A1F31]"
                />
                <span className="text-xs sm:text-sm text-[#E2D9C9] leading-relaxed">
                  Autorizo o encaminhamento destas informações via WhatsApp para que a
                  equipe do Movimento ARCA entre em contato e dê continuidade à minha
                  solicitação de convite.
                </span>
              </label>

              {errorMsg && (
                <p role="alert" className="text-sm text-[#F28B82]">
                  {errorMsg}
                </p>
              )}
            </div>
          )}

          {/* Privacy Notice */}
          <div className="mt-5 flex items-center gap-2 text-[11px] text-[#9A9082]">
            <Lock className="h-3.5 w-3.5 shrink-0 text-[#C8A055]" aria-hidden="true" />
            <span>
              Privacidade: não armazenamos seus dados em servidores externos; tudo é
              enviado diretamente por você via WhatsApp.
            </span>
          </div>

          {/* Navigation Controls */}
          <div className="mt-5 flex items-center justify-between gap-2 sm:gap-3 border-t border-[#C8A055]/18 pt-4 sm:pt-5">
            <button
              type="button"
              onClick={handleBack}
              disabled={stepIndex === 0}
              className="inline-flex items-center gap-1.5 sm:gap-2 border border-[#C8A055]/30 px-3 sm:px-4 py-2.5 text-[11px] sm:text-xs font-medium tracking-[0.08em] sm:tracking-[0.14em] uppercase text-[#B8AE9E] transition-colors hover:border-[#C8A055] hover:text-[#F2ECE1] disabled:opacity-35 disabled:pointer-events-none whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>Voltar</span>
            </button>

            <div className="flex items-center gap-2 sm:gap-3">
              {currentQuestion?.optional && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-2.5 sm:px-3 py-2 text-[11px] sm:text-xs tracking-[0.1em] uppercase text-[#B8AE9E] hover:text-[#F2ECE1] whitespace-nowrap shrink-0"
                >
                  Pular
                </button>
              )}

              {!isReviewStep ? (
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 sm:gap-2 border border-[#E5C482]/70 bg-[#4A121D] px-4 sm:px-6 py-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.16em] uppercase text-[#F5E6C8] transition-colors hover:bg-[#7A1F31] whitespace-nowrap shrink-0"
                >
                  <span>Avançar</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 sm:gap-2 border border-[#E5C482]/80 bg-[#4A121D] px-3.5 sm:px-6 py-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.08em] sm:tracking-[0.14em] uppercase text-[#F5E6C8] transition-colors hover:bg-[#7A1F31] whitespace-nowrap shrink-0"
                >
                  <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
                  <span>Enviar no WhatsApp</span>
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
