import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { UNIVERSES, type UniverseData, type UniverseId } from '../data/universes';
import { getPortalTransform, wrapIndex } from '../utils/carousel';
import { ProceduralStainedGlass } from './ProceduralStainedGlass';

interface StainedGlassHallProps {
  activeIndex: number;
  onChangeActiveIndex: (index: number) => void;
  onSelectUniverse: (universeId: UniverseId) => void;
}

export function StainedGlassHall({
  activeIndex,
  onChangeActiveIndex,
  onSelectUniverse,
}: StainedGlassHallProps) {
  const dragStartX = useRef<number | null>(null);
  const dragMoved = useRef(false);
  const [imageFailures, setImageFailures] = useState<Record<string, boolean>>({});

  const total = UNIVERSES.length;
  const activeUniverse: UniverseData = UNIVERSES[wrapIndex(activeIndex, total)];

  const goPrev = () => onChangeActiveIndex(wrapIndex(activeIndex - 1, total));
  const goNext = () => onChangeActiveIndex(wrapIndex(activeIndex + 1, total));

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    dragMoved.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) > 42) {
      dragMoved.current = true;
      dragStartX.current = null;
      if (delta > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  const handlePointerUp = () => {
    dragStartX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <section
      id="salao-vitrais"
      aria-labelledby="salao-vitrais-title"
      className="relative scroll-mt-20 overflow-hidden bg-[#0B0807] py-24 md:py-32 border-t border-[#C8A055]/15"
    >
      {/* Dynamic Ambient Halo keyed to the centered Stained Glass Universe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 65% 55% at 50% 48%, ${activeUniverse.theme.glowRgba}, rgba(11, 8, 7, 0.96) 72%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        {/* Mysterious & Inviting Section Callout (no "six pillars/bases" cliché) */}
        <div className="mx-auto max-w-3xl text-center mb-12 md:mb-16">
          <p className="text-xs tracking-[0.28em] uppercase text-[#C8A055] mb-3">
            O Salão dos Vitrais
          </p>
          <h2
            id="salao-vitrais-title"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[0.05em] text-[#F2ECE1] leading-[1.15]"
          >
            EXISTEM CAMINHOS QUE VOCÊ AINDA NÃO EXPLOROU.
          </h2>
          <p className="mt-4 text-sm text-[#B8AE9E]">
            Arraste, deslize ou selecione um vitral iluminado para atravessar para o seu universo.
          </p>
        </div>

        {/* Interactive 3D Spatial Stained-Glass Gallery */}
        <div
          role="region"
          aria-label="Galeria tridimensional dos vitrais da Arca"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          data-testid="stained-glass-carousel"
          className="perspective-hall relative mx-auto h-[490px] sm:h-[540px] md:h-[580px] w-full max-w-6xl select-none touch-pan-y cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-[#C8A055]"
        >
          <div className="preserve-3d relative flex h-full w-full items-center justify-center">
            {UNIVERSES.map((universe, idx) => {
              const t = getPortalTransform(idx, activeIndex, total);
              const imgFailed = imageFailures[universe.id];

              return (
                <div
                  key={universe.id}
                  style={{
                    zIndex: t.zIndex,
                    opacity: t.opacity,
                    transform: `translate3d(${t.translateXPercent}%, 0, ${t.translateZPx}px) rotateY(${t.rotateYDeg}deg) scale(${t.scale})`,
                  }}
                  className="absolute w-[250px] sm:w-[295px] md:w-[325px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                >
                  {/* Monumental Arched Cathedral Portal Button */}
                  <button
                    type="button"
                    onClick={() => {
                      if (dragMoved.current) {
                        dragMoved.current = false;
                        return;
                      }
                      if (t.isCenter) {
                        onSelectUniverse(universe.id);
                      } else {
                        onChangeActiveIndex(idx);
                      }
                    }}
                    aria-label={
                      t.isCenter
                        ? `Abrir portal ${universe.name}`
                        : `Centralizar vitral ${universe.name}`
                    }
                    className={`group relative block w-full overflow-hidden text-left transition-shadow duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C482]`}
                    style={{
                      borderRadius: '180px 180px 10px 10px',
                      boxShadow: t.isCenter
                        ? `0 26px 70px -15px rgba(0,0,0,0.92), 0 0 55px -10px ${universe.theme.glowRgba}`
                        : '0 20px 45px -18px rgba(0,0,0,0.85)',
                    }}
                  >
                    {/* Carved Stone & Aged Gold Arch Border */}
                    <div
                      className="relative h-[410px] sm:h-[455px] md:h-[485px] w-full overflow-hidden border-2 bg-[#160F0D]"
                      style={{
                        borderRadius: '180px 180px 10px 10px',
                        borderColor: t.isCenter
                          ? universe.theme.secondaryHex
                          : 'rgba(200, 160, 85, 0.32)',
                      }}
                    >
                      {universe.visual.type === 'image' &&
                      universe.visual.imageUrl &&
                      !imgFailed ? (
                        <img
                          src={universe.visual.imageUrl}
                          alt={universe.visual.alt}
                          referrerPolicy="no-referrer"
                          draggable={false}
                          onError={() =>
                            setImageFailures((prev) => ({
                              ...prev,
                              [universe.id]: true,
                            }))
                          }
                          className={`h-full w-full object-cover transition-transform duration-700 ${
                            t.isCenter ? 'group-hover:scale-105' : 'brightness-75'
                          }`}
                        />
                      ) : (
                        <ProceduralStainedGlass
                          variant={universe.visual.proceduralKey ?? 'new-money'}
                          alt={universe.visual.alt}
                          className={
                            t.isCenter
                              ? 'transition-transform duration-700 group-hover:scale-105'
                              : 'brightness-75'
                          }
                        />
                      )}

                      {/* Inner Lead Arch Overlay & Scrim for Crisp Title Legibility */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 border-[6px] border-[#0B0807]/55"
                        style={{ borderRadius: '176px 176px 8px 8px' }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0807]/95 via-[#0B0807]/35 to-transparent"
                      />

                      {/* Portal Title & Invitation Inside Arch Base */}
                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-center">
                        <p className="text-[11px] tracking-[0.22em] uppercase text-[#C8A055] mb-1">
                          {universe.stainedGlassSubtitle}
                        </p>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.1em] text-[#F2ECE1]">
                          {universe.name}
                        </h3>
                        {t.isCenter && (
                          <span className="mt-3 inline-flex items-center gap-2 border border-[#E5C482]/55 bg-[#0B0807]/75 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#E5C482] transition-colors group-hover:bg-[#4A121D] group-hover:text-[#F5E6C8]">
                            <span>Entrar no Universo</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Discrete Side Navigation Arrows */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Vitral anterior"
            className="absolute left-2 sm:left-4 top-1/2 z-40 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#C8A055]/45 bg-[#0B0807]/80 text-[#F2ECE1] backdrop-blur-md transition-colors hover:border-[#E5C482] hover:bg-[#4A121D] focus-visible:outline-2 focus-visible:outline-[#E5C482]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Próximo vitral"
            className="absolute right-2 sm:right-4 top-1/2 z-40 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#C8A055]/45 bg-[#0B0807]/80 text-[#F2ECE1] backdrop-blur-md transition-colors hover:border-[#E5C482] hover:bg-[#4A121D] focus-visible:outline-2 focus-visible:outline-[#E5C482]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Direct Selector Rail & Active Portal Details */}
        <div className="mt-8 flex flex-col items-center gap-5">
          <div
            role="tablist"
            aria-label="Selecionar vitral"
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            {UNIVERSES.map((u, idx) => {
              const selected = idx === wrapIndex(activeIndex, total);
              return (
                <button
                  key={u.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onChangeActiveIndex(idx)}
                  className={`px-3.5 py-2 text-xs tracking-[0.15em] uppercase transition-colors whitespace-nowrap shrink-0 border ${
                    selected
                      ? 'border-[#E5C482]/75 bg-[#4A121D]/90 text-[#F5E6C8]'
                      : 'border-[#C8A055]/20 bg-[#17100D]/70 text-[#B8AE9E] hover:border-[#C8A055]/50 hover:text-[#F2ECE1]'
                  }`}
                >
                  {u.name}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onSelectUniverse(activeUniverse.id)}
            className="inline-flex items-center gap-2.5 border border-[#C8A055]/60 bg-[#17100D] px-6 py-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#E5C482] transition-colors hover:bg-[#4A121D] hover:text-[#F5E6C8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E5C482]"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>EXPLORAR UNIVERSO {activeUniverse.name}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
