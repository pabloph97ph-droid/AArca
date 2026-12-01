import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { AtmosphericCanvas } from './AtmosphericCanvas';

interface ArrivalHeroProps {
  onEnterArca: () => void;
  lowPowerMode: boolean;
}

export function ArrivalHero({ onEnterArca, lowPowerMode }: ArrivalHeroProps) {
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [isApproaching, setIsApproaching] = useState(false);

  useEffect(() => {
    if (lowPowerMode) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 10;
      setPointerOffset({ x: nx, y: ny });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [lowPowerMode]);

  const handleBeginCrossing = () => {
    if (isApproaching) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || lowPowerMode) {
      onEnterArca();
      return;
    }

    setIsApproaching(true);
    window.setTimeout(() => {
      onEnterArca();
    }, 950);
  };

  return (
    <section
      aria-label="A Chegada — Movimento ARCA"
      className="relative min-h-screen w-full overflow-hidden bg-[#0B0807] flex items-end md:items-center"
    >
      {/* Layer 1: Monumental Arca Visual with subtle 3D parallax & approach zoom */}
      <div
        className={`absolute inset-0 transition-transform duration-700 ease-out will-change-transform ${
          isApproaching ? 'animate-approach-zoom' : ''
        }`}
        style={{
          transform: isApproaching
            ? undefined
            : `translate3d(${-pointerOffset.x}px, ${-pointerOffset.y}px, 0) scale(1.06)`,
        }}
      >
        <img
          src={SITE_CONFIG.heroImage}
          alt="Embarcação monumental da Arca navegando entre montanhas enevoadas, florestas, cachoeiras e luz dourada"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Layer 2: Atmospheric Mist & Ocean Shimmer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 animate-water-shimmer bg-gradient-to-t from-[#0B0807] via-[#0B0807]/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-16 animate-fog-slow bg-radial from-[#C8A055]/14 via-transparent to-[#0B0807]/78"
      />

      {/* Layer 3: Contrast Scrim ensuring WCAG AA text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0807]/88 via-[#0B0807]/52 to-[#0B0807]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0807] via-transparent to-[#0B0807]/55"
      />

      {/* Layer 4: Floating Golden Dust Motes */}
      <AtmosphericCanvas disabled={lowPowerMode} density={42} />

      {/* Layer 5: Focal Narrative & Primary CTA */}
      <div
        className={`relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 pt-32 md:px-12 md:py-24 transition-opacity duration-500 ${
          isApproaching ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="max-w-2xl">
          <p className="text-xs md:text-sm tracking-[0.28em] uppercase text-[#E5C482] mb-4">
            {SITE_CONFIG.signature}
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[0.06em] text-[#F2ECE1] leading-[1.1] mb-6">
            {SITE_CONFIG.brandName}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#E5DDD0] leading-relaxed max-w-xl mb-10">
            Uma nova travessia começa com a decisão de não permanecer no mesmo lugar.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleBeginCrossing}
              className="group inline-flex items-center gap-3 border border-[#E5C482]/75 bg-[#4A121D] px-7 py-4 text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#F5E6C8] shadow-2xl transition-all duration-200 hover:bg-[#7A1F31] hover:border-[#E5C482] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C482] whitespace-nowrap shrink-0"
            >
              <span>COMEÇAR A TRAVESSIA</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Approach Transition Veil */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-30 bg-[#0B0807] transition-opacity duration-700 ${
          isApproaching ? 'opacity-95' : 'opacity-0'
        }`}
      />
    </section>
  );
}
