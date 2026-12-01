import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import type { QuizContext } from '../utils/whatsapp';

interface TopNavProps {
  hasEntered: boolean;
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenQuiz: (context: QuizContext) => void;
}

export function TopNav({
  hasEntered,
  onNavigateHome,
  onNavigateSection,
  onOpenQuiz,
}: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  // On initial Arrival Screen ("A Chegada"), keep top bar ultra-discrete with brand mark and "ENTRAR NO GRUPO"
  if (!hasEntered) {
    return (
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between gap-8 px-6 py-5 md:px-12">
        <button
          type="button"
          onClick={onNavigateHome}
          className="font-display text-sm md:text-base tracking-[0.22em] text-[#F2ECE1] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A055]"
        >
          {SITE_CONFIG.brandName}
        </button>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() =>
              onOpenQuiz({
                origin: 'Página inicial — Topo',
                intention: 'Quero desenvolver minha vida em todas as áreas.',
              })
            }
            className="border border-[#C8A055]/45 bg-[#0B0807]/55 px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#F2ECE1] uppercase backdrop-blur-md transition-colors hover:border-[#E5C482] hover:bg-[#4A121D]/75 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A055]"
          >
            ENTRAR NO GRUPO
          </button>
        </div>
      </header>
    );
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#C8A055]/18 bg-[#0B0807]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 md:px-10">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={onNavigateHome}
          className="font-display text-sm md:text-base font-medium tracking-[0.2em] text-[#F2ECE1] whitespace-nowrap shrink-0 transition-colors hover:text-[#E5C482] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A055]"
        >
          {SITE_CONFIG.brandName}
        </button>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-xs font-medium tracking-[0.12em] uppercase text-[#B8AE9E]"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('manifesto')}
            className="hover:text-[#F2ECE1] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A055]"
          >
            Manifesto
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('salao-vitrais')}
            className="hover:text-[#F2ECE1] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A055]"
          >
            Salão dos Vitrais
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('comunidade')}
            className="hover:text-[#F2ECE1] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A055]"
          >
            Comunidade
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('a-travessia')}
            className="hover:text-[#F2ECE1] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A055]"
          >
            A Travessia
          </button>
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() =>
              onOpenQuiz({
                origin: 'Navegação superior',
                intention: 'Quero desenvolver minha vida em todas as áreas.',
              })
            }
            className="hidden sm:inline-flex border border-[#C8A055]/60 bg-[#4A121D]/85 px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#F5E6C8] transition-colors hover:bg-[#7A1F31] hover:border-[#E5C482] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A055]"
          >
            Entrar no Grupo
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center border border-[#C8A055]/30 text-[#F2ECE1] hover:border-[#C8A055] focus-visible:outline-2 focus-visible:outline-[#C8A055]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navegação móvel"
          className="md:hidden border-t border-[#C8A055]/15 bg-[#0B0807]/95 px-6 py-4 flex flex-col gap-3"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('manifesto')}
            className="py-2 text-left text-sm tracking-[0.1em] uppercase text-[#F2ECE1]"
          >
            Manifesto
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('salao-vitrais')}
            className="py-2 text-left text-sm tracking-[0.1em] uppercase text-[#F2ECE1]"
          >
            Salão dos Vitrais
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('comunidade')}
            className="py-2 text-left text-sm tracking-[0.1em] uppercase text-[#F2ECE1]"
          >
            Comunidade
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('a-travessia')}
            className="py-2 text-left text-sm tracking-[0.1em] uppercase text-[#F2ECE1]"
          >
            A Travessia
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuiz({
                origin: 'Menu móvel',
                intention: 'Quero desenvolver minha vida em todas as áreas.',
              });
            }}
            className="mt-2 w-full border border-[#C8A055]/60 bg-[#4A121D] px-4 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#F5E6C8]"
          >
            ENTRAR NO GRUPO
          </button>
        </nav>
      )}
    </header>
  );
}
