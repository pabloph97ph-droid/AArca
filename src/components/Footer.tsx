import { SITE_CONFIG } from '../data/siteConfig';
import type { QuizContext } from '../utils/whatsapp';

interface FooterProps {
  onOpenQuiz: (context: QuizContext) => void;
  onOpenPrivacy: () => void;
  lowPowerMode: boolean;
  onToggleLowPowerMode: () => void;
}

export function Footer({
  onOpenQuiz,
  onOpenPrivacy,
  lowPowerMode,
  onToggleLowPowerMode,
}: FooterProps) {
  const activeSocialLinks = SITE_CONFIG.socialLinks.filter(
    (s) => s.url.trim().length > 0
  );

  return (
    <footer className="border-t border-[#C8A055]/20 bg-[#080605] py-14 text-sm text-[#B8AE9E]">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6 space-y-3">
            <p className="font-display text-lg tracking-[0.18em] text-[#F2ECE1]">
              {SITE_CONFIG.brandName}
            </p>
            <p className="text-xs tracking-[0.2em] uppercase text-[#C8A055]">
              {SITE_CONFIG.signature}
            </p>
            <p className="text-sm text-[#B8AE9E] leading-relaxed max-w-md pt-1">
              {SITE_CONFIG.institutionalInfo.nature}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#E5C482] mb-3">
              Contato Oficial
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenQuiz({
                  origin: 'Rodapé — Contato WhatsApp',
                  intention: 'Quero desenvolver minha vida em todas as áreas.',
                })
              }
              className="block text-left text-sm text-[#F2ECE1] hover:text-[#E5C482] transition-colors"
            >
              WhatsApp · {SITE_CONFIG.whatsappDisplay}
            </button>
            <p className="text-xs text-[#8D8477]">
              {SITE_CONFIG.institutionalInfo.locationNote}
            </p>

            {activeSocialLinks.length > 0 && (
              <div className="pt-3 flex flex-wrap gap-4">
                {activeSocialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs tracking-[0.14em] uppercase text-[#C8A055] hover:text-[#F2ECE1]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#E5C482] mb-3">
              Institucional e Acessibilidade
            </p>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="block text-left text-sm text-[#B8AE9E] hover:text-[#F2ECE1] transition-colors"
            >
              Política de Privacidade
            </button>
            <button
              type="button"
              onClick={onToggleLowPowerMode}
              aria-pressed={lowPowerMode}
              className="block text-left text-xs text-[#9A9082] hover:text-[#E5C482] transition-colors pt-1"
            >
              {lowPowerMode
                ? 'Modo Leve ativado (restaurar efeitos)'
                : 'Ativar Modo Leve (reduzir animações)'}
            </button>
          </div>
        </div>

        <div className="mt-10 border-t border-[#C8A055]/12 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#8D8477]">
          <p>{SITE_CONFIG.brandName} · {SITE_CONFIG.institutionalInfo.summary}</p>
          <p>© {new Date().getFullYear()} Movimento ARCA</p>
        </div>
      </div>
    </footer>
  );
}
