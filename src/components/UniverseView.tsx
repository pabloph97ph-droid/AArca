import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  Compass,
  Users,
} from 'lucide-react';
import {
  UNIVERSES,
  getUniverseById,
  type UniverseId,
} from '../data/universes';
import type { QuizContext } from '../utils/whatsapp';
import { ProceduralStainedGlass } from './ProceduralStainedGlass';

interface UniverseViewProps {
  universeId: UniverseId;
  onSelectUniverse: (id: UniverseId) => void;
  onBackToHall: () => void;
  onOpenQuiz: (context: QuizContext) => void;
}

export function UniverseView({
  universeId,
  onSelectUniverse,
  onBackToHall,
  onOpenQuiz,
}: UniverseViewProps) {
  const universe = getUniverseById(universeId);
  const [imgFailed, setImgFailed] = useState(false);
  const otherUniverses = UNIVERSES.filter((u) => u.id !== universe.id);

  return (
    <article
      aria-labelledby="universe-hero-title"
      className="relative min-h-screen bg-[#0B0807] pt-24 pb-20"
    >
      {/* Dynamic Universe Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px]"
        style={{
          background: `radial-gradient(ellipse 75% 60% at 50% 15%, ${universe.theme.glowRgba}, rgba(11, 8, 7, 0.98) 74%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        {/* Return Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#C8A055]/18 pb-4">
          <button
            type="button"
            onClick={onBackToHall}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#E5C482] transition-colors hover:text-[#F2ECE1] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C482]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar ao Salão dos Vitrais</span>
          </button>

          <p className="text-xs tracking-[0.18em] uppercase text-[#B8AE9E]">
            Universo {universe.name} · {universe.stainedGlassSubtitle}
          </p>
        </div>

        {/* Institutional Dimension: Meaning, Purpose & Visual Showcase */}
        <section className="grid gap-10 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div
              className="mx-auto w-full max-w-[360px] overflow-hidden border-2 bg-[#160F0D] shadow-2xl"
              style={{
                borderRadius: '180px 180px 10px 10px',
                borderColor: universe.theme.secondaryHex,
                boxShadow: `0 25px 65px -15px rgba(0,0,0,0.9), 0 0 48px -12px ${universe.theme.glowRgba}`,
              }}
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                {universe.visual.type === 'image' &&
                universe.visual.imageUrl &&
                !imgFailed ? (
                  <img
                    src={universe.visual.imageUrl}
                    alt={universe.visual.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ProceduralStainedGlass
                    variant={universe.visual.proceduralKey ?? 'new-money'}
                    alt={universe.visual.alt}
                  />
                )}
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-[#B8AE9E] tracking-wide">
              {universe.theme.atmosphereLabel}
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p
              className="text-xs tracking-[0.26em] uppercase mb-3"
              style={{ color: universe.theme.secondaryHex }}
            >
              Dimensão Institucional · {universe.name}
            </p>
            <h1
              id="universe-hero-title"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.03em] text-[#F2ECE1] leading-[1.16] mb-6"
            >
              {universe.headline}
            </h1>

            <div className="space-y-4 text-base md:text-lg text-[#E2D9C9] leading-relaxed max-w-2xl">
              {universe.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onOpenQuiz({
                    origin: `Universo ${universe.name}`,
                    trail: universe.name,
                    intention: universe.defaultIntention,
                  })
                }
                className="inline-flex items-center gap-3 border border-[#E5C482]/75 bg-[#4A121D] px-6 py-3.5 text-left text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#F5E6C8] transition-colors hover:bg-[#7A1F31] sm:whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C482]"
              >
                <span>{universe.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenQuiz({
                    origin: `Universo ${universe.name} — Integrar Negócio`,
                    trail: universe.name,
                    project: 'Integração de Negócio à ARCA',
                    intention: `Quero integrar meu negócio ao ecossistema da ARCA na trilha ${universe.name}.`,
                  })
                }
                className="inline-flex items-center gap-2 border border-[#C8A055]/45 bg-[#17100D] px-5 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#E5C482] transition-colors hover:border-[#E5C482] hover:bg-[#221713] whitespace-nowrap shrink-0"
              >
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>Integre seu negócio à ARCA</span>
              </button>
            </div>
          </div>
        </section>

        {/* Practical Dimension: Projects and Initiatives */}
        <section
          aria-labelledby="practical-heading"
          className="mt-20 border-t border-[#C8A055]/20 pt-14"
        >
          <div className="max-w-3xl mb-10">
            <p className="text-xs tracking-[0.24em] uppercase text-[#C8A055] mb-2">
              {universe.practicalSubheading}
            </p>
            <h2
              id="practical-heading"
              className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[0.04em] text-[#F2ECE1]"
            >
              {universe.practicalHeading}
            </h2>
            {universe.practicalNote && (
              <p className="mt-3 text-sm text-[#B8AE9E] leading-relaxed">
                {universe.practicalNote}
              </p>
            )}
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {universe.projects.map((project, idx) => (
              <div
                key={project.id}
                className="flex flex-col justify-between border border-[#C8A055]/22 bg-[#160F0D]/90 p-6 transition-colors hover:border-[#C8A055]/55"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#C8A055] mb-3">
                    <span className="tabular-nums">
                      {String(idx + 1).padStart(2, '0')} · {universe.name}
                    </span>
                    {project.statusNote && (
                      <span className="text-[#B8AE9E] text-[11px] text-right">
                        {project.statusNote}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-medium text-[#F2ECE1] mb-2.5">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#B8AE9E] leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#C8A055]/14">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuiz({
                        origin: `Universo ${universe.name} — Projeto`,
                        trail: universe.name,
                        project: project.title,
                        intention: project.customIntention,
                      })
                    }
                    className="inline-flex w-full items-center justify-between border border-[#C8A055]/35 bg-[#0B0807]/60 px-4 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#E5C482] transition-colors hover:border-[#E5C482] hover:bg-[#4A121D] hover:text-[#F5E6C8] focus-visible:outline-2 focus-visible:outline-[#E5C482]"
                  >
                    <span>Manifestar interesse</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Editable Future Resources Structure (especially for Raízes) */}
        {universe.editableResources && universe.editableResources.length > 0 && (
          <section
            aria-labelledby="editable-resources-heading"
            className="mt-16 border-t border-[#C8A055]/20 pt-12"
          >
            <div className="mb-6">
              <p className="text-xs tracking-[0.24em] uppercase text-[#C8A055] mb-2">
                Acervo e Materiais Educacionais
              </p>
              <h2
                id="editable-resources-heading"
                className="font-display text-2xl font-semibold text-[#F2ECE1]"
              >
                Espaço em Curadoria para Materiais e Recursos
              </h2>
              <p className="mt-2 text-sm text-[#B8AE9E] max-w-2xl">
                Esta estrutura está preparada para receber os livros, cadernos e recursos já
                existentes assim que disponibilizados para consulta. Nenhum item não
                confirmado é exibido para venda.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {universe.editableResources.map((item) => (
                <div
                  key={item.id}
                  className="border border-[#C8A055]/20 bg-[#160F0D]/75 p-6"
                >
                  <p className="text-xs text-[#C8A055] mb-2">
                    {item.category} ·{' '}
                    {item.status === 'aberto_interesse'
                      ? 'Aberto para interesse'
                      : 'Em organização'}
                  </p>
                  <h3 className="font-display text-lg text-[#F2ECE1] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#B8AE9E] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Participating Professionals & Confirmed Agenda */}
        <section className="mt-16 grid gap-8 border-t border-[#C8A055]/20 pt-12 lg:grid-cols-2">
          {/* Professionals Space */}
          <div className="border border-[#C8A055]/20 bg-[#160F0D]/75 p-7">
            <div className="flex items-center gap-2.5 text-xs tracking-[0.2em] uppercase text-[#C8A055] mb-3">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Profissionais Participantes</span>
            </div>
            <h2 className="font-display text-xl text-[#F2ECE1] mb-3">
              Especialistas e Multiplicadores em {universe.name}
            </h2>

            {universe.professionals.length > 0 ? (
              <div className="mt-4 space-y-4">
                {universe.professionals.map((prof) => (
                  <div
                    key={prof.id}
                    className="flex items-center gap-4 border-t border-[#C8A055]/15 pt-4"
                  >
                    {prof.photoUrl && (
                      <img
                        src={prof.photoUrl}
                        alt={prof.name}
                        referrerPolicy="no-referrer"
                        className="h-14 w-14 rounded-full object-cover border border-[#C8A055]/40"
                      />
                    )}
                    <div>
                      <p className="font-display text-base text-[#F2ECE1]">{prof.name}</p>
                      <p className="text-xs text-[#C8A055]">{prof.specialty}</p>
                      {prof.bio && (
                        <p className="mt-1 text-xs text-[#B8AE9E]">{prof.bio}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-[#B8AE9E] leading-relaxed">
                  Espaço reservado para apresentar nome, fotografia e especialidade dos
                  profissionais confirmados que contribuem com o universo {universe.name}.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuiz({
                      origin: `Universo ${universe.name} — Multiplicadores`,
                      trail: universe.name,
                      project: 'Participação como Profissional / Multiplicador',
                      intention: `Sou profissional e quero contribuir ou integrar minha atuação ao universo ${universe.name}.`,
                    })
                  }
                  className="inline-flex items-center gap-2 border border-[#C8A055]/45 px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#E5C482] transition-colors hover:border-[#E5C482] hover:bg-[#4A121D] hover:text-[#F5E6C8]"
                >
                  <span>Quero contribuir como profissional</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Editable Agenda Space */}
          <div className="border border-[#C8A055]/20 bg-[#160F0D]/75 p-7">
            <div className="flex items-center gap-2.5 text-xs tracking-[0.2em] uppercase text-[#C8A055] mb-3">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Agenda de Atividades</span>
            </div>
            <h2 className="font-display text-xl text-[#F2ECE1] mb-3">
              Encontros e Iniciativas de {universe.name}
            </h2>

            {universe.agenda.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {universe.agenda.map((item) => (
                  <li
                    key={item.id}
                    className="border-t border-[#C8A055]/15 pt-3 text-sm"
                  >
                    <p className="font-medium text-[#F2ECE1]">{item.title}</p>
                    <p className="text-xs text-[#B8AE9E]">
                      {item.schedule} · {item.format}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-[#B8AE9E] leading-relaxed">
                  Os horários e encontros confirmados do universo {universe.name} são
                  anunciados diretamente aos participantes dentro dos canais oficiais, sem
                  publicação de datas provisórias.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuiz({
                      origin: `Universo ${universe.name} — Agenda e Grupo`,
                      trail: universe.name,
                      intention: universe.defaultIntention,
                    })
                  }
                  className="inline-flex items-center gap-2 border border-[#C8A055]/45 px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#E5C482] transition-colors hover:border-[#E5C482] hover:bg-[#4A121D] hover:text-[#F5E6C8]"
                >
                  <span>Entrar no grupo</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Bottom Navigation to Other Universes & Back to Hall */}
        <section
          aria-label="Navegação entre universos"
          className="mt-16 border-t border-[#C8A055]/20 pt-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="font-display text-lg tracking-[0.08em] text-[#E5C482]">
              Explorar outros universos da Arca
            </h2>
            <button
              type="button"
              onClick={onBackToHall}
              className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#B8AE9E] hover:text-[#F2ECE1]"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Retornar ao Salão dos Vitrais</span>
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-5">
            {otherUniverses.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onSelectUniverse(other.id)}
                className="border border-[#C8A055]/25 bg-[#160F0D] px-4 py-3 text-left transition-colors hover:border-[#E5C482] hover:bg-[#221713]"
              >
                <p className="font-display text-sm text-[#F2ECE1]">{other.name}</p>
                <p className="mt-1 text-[11px] text-[#B8AE9E] line-clamp-1">
                  {other.stainedGlassSubtitle}
                </p>
              </button>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
