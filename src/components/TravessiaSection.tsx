import { ArrowRight } from 'lucide-react';
import type { QuizContext } from '../utils/whatsapp';

interface TravessiaSectionProps {
  onOpenQuiz: (context: QuizContext) => void;
}

export function TravessiaSection({ onOpenQuiz }: TravessiaSectionProps) {
  return (
    <section
      id="a-travessia"
      aria-labelledby="travessia-heading"
      className="relative scroll-mt-20 overflow-hidden bg-[#0B0807] py-28 md:py-36 border-t border-[#C8A055]/20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial from-[#4A121D]/35 via-[#0B0807]/90 to-[#0B0807]"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center md:px-10">
        <p className="text-xs tracking-[0.3em] uppercase text-[#C8A055] mb-4">
          A Travessia
        </p>

        <h2
          id="travessia-heading"
          className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[0.05em] text-[#F2ECE1] leading-[1.16] mb-8"
        >
          UMA NOVA TRAVESSIA ESTÁ SENDO PREPARADA.
        </h2>

        <div className="space-y-4 text-base md:text-lg text-[#D8CFC0] leading-relaxed max-w-xl mx-auto mb-10">
          <p>
            Existe um momento em que conhecer novas possibilidades deixa de ser
            suficiente.
          </p>
          <p className="font-display text-xl text-[#F5E6C8]">
            É preciso decidir caminhar.
          </p>
          <p>
            Estamos preparando uma experiência coletiva de desenvolvimento, compromisso e
            construção.
          </p>
          <p>Em breve, novas portas serão abertas.</p>
        </div>

        <button
          type="button"
          onClick={() =>
            onOpenQuiz({
              origin: 'Seção A Travessia',
              project: 'Lista de interesse — A Travessia',
              intention:
                'Quero saber em primeira mão quando a nova Travessia da ARCA começar.',
            })
          }
          className="inline-flex items-center gap-3 border border-[#E5C482]/75 bg-[#4A121D] px-7 py-4 text-xs sm:text-sm font-semibold tracking-[0.15em] uppercase text-[#F5E6C8] transition-colors hover:bg-[#7A1F31] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C482]"
        >
          <span>QUERO SABER QUANDO A TRAVESSIA COMEÇAR</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
