import React from 'react';
import { Wordmark } from './Wordmark';
import { SupportedLanguage } from '../types/i18n';
import { TRANSLATIONS } from '../data/i18n';

interface FooterProps {
  currentLanguage: SupportedLanguage;
  onNavigateHome: () => void;
  onSelectPlaceId: (id: string) => void;
  onReturnToCover?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentLanguage,
  onNavigateHome,
  onSelectPlaceId,
  onReturnToCover,
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  return (
    <footer className="bg-[#FAF8F5] border-t border-[#E8DFC8] pt-16 pb-12 text-[#736B5E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E8DFC8]/80">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <Wordmark size="md" onClick={onNavigateHome} />
            <p className="text-sm font-serif italic text-[#3E382E] max-w-sm">
              {t.appTagline}
            </p>
            <p className="text-xs leading-relaxed max-w-md font-sans text-[#736B5E]">
              Aaina is an interactive place-intelligence platform for India. It brings together people, economy, geography, infrastructure, environment, culture, and governance to look closer at what defines human settlements across the subcontinent.
            </p>
          </div>

          {/* Quick Place Trails */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-[#191816] font-semibold">
              Place dossiers
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => onSelectPlaceId('mumbai')}
                className="text-left hover:text-[#8C2D19] transition-colors"
              >
                Mumbai (Metropolis)
              </button>
              <button
                type="button"
                onClick={() => onSelectPlaceId('bengaluru')}
                className="text-left hover:text-[#8C2D19] transition-colors"
              >
                Bengaluru (Plateau)
              </button>
              <button
                type="button"
                onClick={() => onSelectPlaceId('dehradun')}
                className="text-left hover:text-[#8C2D19] transition-colors"
              >
                Dehradun (Valley)
              </button>
              <button
                type="button"
                onClick={() => onSelectPlaceId('mawlynnong')}
                className="text-left hover:text-[#8C2D19] transition-colors"
              >
                Mawlynnong (Village)
              </button>
              <button
                type="button"
                onClick={() => onSelectPlaceId('majuli')}
                className="text-left hover:text-[#8C2D19] transition-colors"
              >
                Majuli (River Island)
              </button>
              <button
                type="button"
                onClick={() => onSelectPlaceId('dhordo')}
                className="text-left hover:text-[#8C2D19] transition-colors"
              >
                Dhordo (White Desert)
              </button>
              <button
                type="button"
                onClick={() => onSelectPlaceId('jaipur')}
                className="text-left hover:text-[#8C2D19] transition-colors"
              >
                Jaipur (UNESCO Grid)
              </button>
              <button
                type="button"
                onClick={() => onSelectPlaceId('kumbalangi')}
                className="text-left hover:text-[#8C2D19] transition-colors"
              >
                Kumbalangi (Backwaters)
              </button>
            </div>
          </div>

          {/* Methodology & Integrity */}
          <div className="md:col-span-3 space-y-2 text-xs">
            <div className="font-mono uppercase tracking-widest text-[#191816] font-semibold">
              Source Integrity
            </div>
            <p className="leading-relaxed">
              Place research with dated sources, geographic boundaries and evidence beside claims.
            </p>
            <p className="text-[11px] text-[#736B5E]/80 pt-1">
              Facts, estimates and interpretation are kept distinct.
            </p>
          </div>
        </div>

        {/* Bottom copyright & ethos */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-3">
            <span>आina - An Indian Place-Intelligence Platform</span>
            {onReturnToCover && (
              <>
                <span className="text-[#D9CBB5]">|</span>
                <button
                  type="button"
                  onClick={onReturnToCover}
                  className="text-[#8C2D19] hover:underline font-bold"
                >
                  Frontispiece / Cover
                </button>
              </>
            )}
          </div>
          <div className="text-[11px] text-[#736B5E]">
            EVIDENCE → CONTEXT → DIAGNOSIS → ROOT CAUSES → OPPORTUNITIES
          </div>
        </div>
      </div>
    </footer>
  );
};
