import { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { UniverseId } from './data/universes';
import type { QuizContext } from './utils/whatsapp';
import { TopNav } from './components/TopNav';
import { ArrivalHero } from './components/ArrivalHero';
import { ManifestoHall } from './components/ManifestoHall';
import { StainedGlassHall } from './components/StainedGlassHall';
import { UniverseView } from './components/UniverseView';
import { CommunitySection } from './components/CommunitySection';
import { TravessiaSection } from './components/TravessiaSection';
import { Footer } from './components/Footer';
import { QuizModal } from './components/QuizModal';
import { PrivacyModal } from './components/PrivacyModal';

export default function App() {
  const [hasEntered, setHasEntered] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  });
  const [activeUniverseId, setActiveUniverseId] = useState<UniverseId | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [lowPowerMode, setLowPowerMode] = useState(false);

  const [quizOpen, setQuizOpen] = useState(false);
  const [quizContext, setQuizContext] = useState<QuizContext>({
    origin: 'Página inicial',
    intention: 'Quero desenvolver minha vida em todas as áreas.',
  });

  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    document.body.dataset.state = activeUniverseId
      ? `universe-${activeUniverseId}`
      : hasEntered
      ? 'interior'
      : 'arrival';
  }, [hasEntered, activeUniverseId]);

  const handleEnterArca = () => {
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleNavigateHome = () => {
    setActiveUniverseId(null);
    setHasEntered(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: string) => {
    if (activeUniverseId) {
      setActiveUniverseId(null);
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    if (!hasEntered) {
      setHasEntered(true);
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectUniverse = (id: UniverseId) => {
    setHasEntered(true);
    setActiveUniverseId(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToHall = () => {
    setActiveUniverseId(null);
    window.setTimeout(() => {
      document.getElementById('salao-vitrais')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleOpenQuiz = (context: QuizContext) => {
    setQuizContext(context);
    setQuizOpen(true);
  };

  return (
    <div
      className={`min-h-screen bg-[#0B0807] text-[#F2ECE1] ${
        lowPowerMode ? 'low-power-mode' : ''
      }`}
    >
      <TopNav
        hasEntered={hasEntered}
        onNavigateHome={handleNavigateHome}
        onNavigateSection={handleNavigateSection}
        onOpenQuiz={handleOpenQuiz}
      />

      <main>
        {!hasEntered ? (
          <ArrivalHero onEnterArca={handleEnterArca} lowPowerMode={lowPowerMode} />
        ) : activeUniverseId ? (
          <UniverseView
            universeId={activeUniverseId}
            onSelectUniverse={handleSelectUniverse}
            onBackToHall={handleBackToHall}
            onOpenQuiz={handleOpenQuiz}
          />
        ) : (
          <>
            <ManifestoHall
              onOpenQuiz={handleOpenQuiz}
              onExploreTrails={() => handleNavigateSection('salao-vitrais')}
              lowPowerMode={lowPowerMode}
            />
            <StainedGlassHall
              activeIndex={carouselIndex}
              onChangeActiveIndex={setCarouselIndex}
              onSelectUniverse={handleSelectUniverse}
            />
            <CommunitySection onOpenQuiz={handleOpenQuiz} />
            <TravessiaSection onOpenQuiz={handleOpenQuiz} />
          </>
        )}
      </main>

      {hasEntered && (
        <Footer
          onOpenQuiz={handleOpenQuiz}
          onOpenPrivacy={() => setPrivacyOpen(true)}
          lowPowerMode={lowPowerMode}
          onToggleLowPowerMode={() => setLowPowerMode((prev) => !prev)}
        />
      )}

      {/* Subtle post-submit confirmation banner with direct WhatsApp fallback link */}
      {lastWhatsAppUrl && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-40 max-w-md border border-[#C8A055]/55 bg-[#17100D]/95 p-4 shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1.5">
              <p className="font-display text-sm text-[#F2ECE1]">
                Solicitação preparada para o WhatsApp
              </p>
              <p className="text-xs text-[#B8AE9E]">
                Confirme o envio da sua mensagem no WhatsApp. Caso não tenha aberto
                automaticamente, utilize o link direto abaixo.
              </p>
              <a
                href={lastWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.1em] uppercase text-[#E5C482] hover:underline pt-1"
              >
                <span>Abrir mensagem no WhatsApp</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => setLastWhatsAppUrl(null)}
              aria-label="Fechar aviso de WhatsApp"
              className="text-[#B8AE9E] hover:text-[#F2ECE1]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <QuizModal
        isOpen={quizOpen}
        context={quizContext}
        onClose={() => setQuizOpen(false)}
        onCompleted={(waUrl) => setLastWhatsAppUrl(waUrl)}
      />

      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
