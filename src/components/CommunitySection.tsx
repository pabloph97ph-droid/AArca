import { ArrowRight, Calendar } from 'lucide-react';
import {
  COMMUNITY_AGENDA,
  COMMUNITY_FRONTS,
  FREE_PROGRAMS,
} from '../data/programs';
import type { QuizContext } from '../utils/whatsapp';

interface CommunitySectionProps {
  onOpenQuiz: (context: QuizContext) => void;
}

export function CommunitySection({ onOpenQuiz }: CommunitySectionProps) {
  return (
    <section
      id="comunidade"
      aria-labelledby="comunidade-heading"
      className="relative scroll-mt-20 bg-[#120B09] py-24 md:py-32 border-t border-[#C8A055]/18"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Institutional Invitation */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs tracking-[0.26em] uppercase text-[#C8A055] mb-3">
            Comunidade e Programas Gratuitos
          </p>
          <h2
            id="comunidade-heading"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[0.04em] text-[#F2ECE1] leading-[1.15] mb-5"
          >
            UM ECOSSISTEMA VIVO DE APRENDIZADO E CONSTRUÇÃO COLETIVA.
          </h2>
          <p className="text-base md:text-lg text-[#D8CFC0] leading-relaxed">
            A ARCA reúne programas gratuitos abertos a quem deseja aprender, conversar,
            desenvolver projetos e caminhar com pessoas comprometidas com crescimento real.
          </p>
        </div>

        {/* 9 Free Programs Editorial Grid */}
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 border-t border-b border-[#C8A055]/18 py-10">
          {FREE_PROGRAMS.map((program, idx) => (
            <div key={program.id} className="flex flex-col justify-between py-2">
              <div>
                <p className="text-xs text-[#C8A055] tabular-nums mb-1.5">
                  {String(idx + 1).padStart(2, '0')} · {program.universes}
                </p>
                <h3 className="font-display text-lg font-medium text-[#F2ECE1] mb-2">
                  {program.title}
                </h3>
                <p className="text-sm text-[#B8AE9E] leading-relaxed">
                  {program.description}
                </p>
              </div>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuiz({
                      origin: 'Comunidade — Programas Gratuitos',
                      trail: program.universes,
                      project: program.title,
                      intention: `Quero participar do programa gratuito: ${program.title}.`,
                    })
                  }
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#E5C482] transition-colors hover:text-[#F2ECE1]"
                >
                  <span>Participar</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Three Participation Fronts */}
        <div className="mt-16">
          <p className="text-xs tracking-[0.24em] uppercase text-[#C8A055] mb-6">
            Formas de Participação · Solicitação de Convite
          </p>

          <div className="grid gap-6 lg:grid-cols-3">
            {COMMUNITY_FRONTS.map((front) => (
              <div
                key={front.id}
                className="flex flex-col justify-between border border-[#C8A055]/25 bg-[#17100D] p-7"
              >
                <div>
                  <p className="text-xs text-[#C8A055] mb-2">{front.audience}</p>
                  <h3 className="font-display text-2xl font-semibold tracking-[0.06em] text-[#F2ECE1] mb-3">
                    {front.title}
                  </h3>
                  <p className="text-sm text-[#B8AE9E] leading-relaxed">
                    {front.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#C8A055]/15">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuiz({
                        origin: front.originLabel,
                        project: front.title,
                        intention: front.intention,
                      })
                    }
                    className="inline-flex w-full items-center justify-between border border-[#E5C482]/55 bg-[#4A121D]/85 px-4 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5E6C8] transition-colors hover:bg-[#7A1F31]"
                  >
                    <span>{front.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Editable Agenda Area (no unconfirmed dates/times published) */}
        <div className="mt-14 border border-[#C8A055]/20 bg-[#0B0807]/70 p-7 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs tracking-[0.2em] uppercase text-[#C8A055] mb-2">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Agenda da Comunidade</span>
              </div>
              <h3 className="font-display text-xl text-[#F2ECE1] mb-2">
                Programação Confirmada e Novos Encontros
              </h3>
              {COMMUNITY_AGENDA.length > 0 ? (
                <ul className="mt-4 space-y-2 text-sm text-[#E2D9C9]">
                  {COMMUNITY_AGENDA.map((item) => (
                    <li key={item.id}>
                      {item.title} · {item.universe} · {item.statusLabel}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#B8AE9E] leading-relaxed">
                  A agenda é atualizada exclusivamente com datas e horários confirmados.
                  Ao concluir sua entrada pelo questionário, você recebe os avisos e
                  convites diretamente pelo atendimento oficial no WhatsApp.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenQuiz({
                  origin: 'Comunidade — Agenda Oficial',
                  project: 'Receber avisos de encontros',
                  intention:
                    'Quero receber o convite e os avisos dos próximos encontros gratuitos da ARCA.',
                })
              }
              className="inline-flex items-center gap-2 border border-[#C8A055]/50 bg-[#17100D] px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#E5C482] transition-colors hover:border-[#E5C482] hover:bg-[#4A121D] hover:text-[#F5E6C8] whitespace-nowrap shrink-0"
            >
              <span>Solicitar acesso à agenda</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
