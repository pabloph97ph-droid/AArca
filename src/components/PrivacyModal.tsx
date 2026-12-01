import { useEffect } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070504]/88 p-4 backdrop-blur-md"
    >
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto border border-[#C8A055]/35 bg-[#140D0B] p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#C8A055]/18 pb-4 mb-5">
          <h2 id="privacy-modal-title" className="font-display text-xl sm:text-2xl text-[#F2ECE1]">
            {SITE_CONFIG.privacyPolicy.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar política de privacidade"
            className="flex h-9 w-9 items-center justify-center border border-[#C8A055]/25 text-[#B8AE9E] hover:text-[#F2ECE1]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 text-sm text-[#D8CFC0] leading-relaxed max-h-[60vh] overflow-y-auto pr-1">
          {SITE_CONFIG.privacyPolicy.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t border-[#C8A055]/18 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="border border-[#C8A055]/50 bg-[#4A121D] px-5 py-2 text-xs font-medium tracking-[0.14em] uppercase text-[#F5E6C8] hover:bg-[#7A1F31]"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
