import { motion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import type { QuizContext } from '../utils/whatsapp';
import { AtmosphericCanvas } from './AtmosphericCanvas';

interface ManifestoHallProps {
  onOpenQuiz: (context: QuizContext) => void;
  onExploreTrails: () => void;
  lowPowerMode: boolean;
}

const MANIFESTO_PARAGRAPHS = [
  'Vivemos em um mundo repleto de possibilidades, mas nem sempre temos acesso ao conhecimento, às conexões e às oportunidades necessárias para alcançá-las.',
  'O Movimento ARCA nasce da vontade de reunir pessoas que desejam viver de maneira mais consciente, desenvolver suas capacidades e participar da construção de novas realidades.',
  'Acreditamos na força da educação, da comunicação, da saúde, da família, do conhecimento e das conexões humanas.',
  'Queremos aproximar quem tem conhecimento de quem deseja aprender. Quem encontrou oportunidades de quem ainda está construindo seu caminho. Quem já desenvolveu experiências de quem precisa de incentivo para começar.',
  'Não nos colocamos acima daqueles que convidamos. Também fazemos parte dessa travessia.',
  'Estamos construindo um espaço onde podemos aprender, compartilhar, questionar, desenvolver projetos, fortalecer nossas vidas e crescer juntos.',
  'A ARCA é um convite.',
  'Não apenas para conhecer novas possibilidades, mas para começar a construí-las.',
];

export function ManifestoHall({
  onOpenQuiz,
  onExploreTrails,
  lowPowerMode,
}: ManifestoHallProps) {
  return (
    <section
      id="manifesto"
      aria-labelledby="manifesto-title"
      className="relative scroll-mt-20 overflow-hidden bg-[#120B09] pt-28 pb-24 md:pt-36 md:pb-32"
    >
      {/* Grand Wooden Hall & Stained Glass Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={SITE_CONFIG.interiorHallImage}
          alt="Grande salão interior em madeira nobre com vitrais iluminados ao fundo"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-68"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0807]/90 via-[#120B09]/68 to-[#0B0807]/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0807] via-transparent to-[#0B0807]" />
      </div>

      <AtmosphericCanvas disabled={lowPowerMode} density={26} />

      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-10">
        <motion.div
          initial={lowPowerMode ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 border-b border-[#C8A055]/25 pb-8"
        >
          <p className="text-xs tracking-[0.26em] uppercase text-[#C8A055] mb-3">
            No Interior da Arca · O Manifesto
          </p>
          <h2
            id="manifesto-title"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[0.04em] text-[#F2ECE1] leading-[1.15] max-w-3xl"
          >
            UM CONVITE PARA CONSTRUIRMOS ALGO MAIOR.
          </h2>
        </motion.div>

        {/* Progressive Manifesto Reading Column */}
        <div className="max-w-2xl space-y-5 text-base md:text-lg text-[#E4DCCE] leading-relaxed">
          {MANIFESTO_PARAGRAPHS.map((paragraph, idx) => (
            <motion.p
              key={idx}
              initial={lowPowerMode ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: lowPowerMode ? 0 : Math.min(idx * 0.05, 0.3),
                ease: [0.16, 1, 0.3, 1],
              }}
              className={
                idx >= MANIFESTO_PARAGRAPHS.length - 2
                  ? 'font-display text-lg md:text-xl text-[#F5E6C8] pt-2'
                  : idx === 0
                  ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:text-[#E5C482]'
                  : undefined
              }
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        {/* Manifesto CTAs */}
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() =>
              onOpenQuiz({
                origin: 'Manifesto — Interior da Arca',
                intention: 'Quero desenvolver minha vida em todas as áreas.',
              })
            }
            className="inline-flex items-center gap-3 border border-[#E5C482]/75 bg-[#4A121D] px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#F5E6C8] transition-colors hover:bg-[#7A1F31] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C482]"
          >
            <span>ENTRAR NO GRUPO</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onExploreTrails}
            className="inline-flex items-center gap-3 border border-[#C8A055]/45 bg-[#17100D]/80 px-7 py-3.5 text-xs sm:text-sm font-medium tracking-[0.16em] uppercase text-[#E5C482] transition-colors hover:border-[#E5C482] hover:bg-[#221713] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C482]"
          >
            <span>CONHECER AS TRILHAS</span>
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>

        {/* Brief Institutional Overview on Community, Free Classes, Gatherings & Participation */}
        <div className="mt-16 grid gap-8 border-t border-[#C8A055]/20 pt-10 md:grid-cols-3">
          <div>
            <h3 className="font-display text-base tracking-[0.08em] text-[#E5C482] mb-2">
              Comunidade e Aulas Gratuitas
            </h3>
            <p className="text-sm text-[#B8AE9E] leading-relaxed">
              Programas abertos de educação prática, aulas de inglês, clube do livro,
              meditação, conversas sobre família e tecnologia aplicada.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base tracking-[0.08em] text-[#E5C482] mb-2">
              Encontros e Conexões
            </h3>
            <p className="text-sm text-[#B8AE9E] leading-relaxed">
              Entrevistas com empresários e especialistas, rodas de diálogo e espaços de
              aproximação entre quem ensina e quem está construindo sua trajetória.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base tracking-[0.08em] text-[#E5C482] mb-2">
              Participação Viva
            </h3>
            <p className="text-sm text-[#B8AE9E] leading-relaxed">
              Você pode ingressar como participante dos programas, atuar como multiplicador
              compartilhando saber ou integrar seu negócio ao ecossistema.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
