import React, { useState } from 'react';
import { Wordmark } from './Wordmark';
import { SupportedLanguage } from '../types/i18n';
import { SUPPORTED_LANGUAGES, TRANSLATIONS } from '../data/i18n';
import { Bookmark, Compass, Scale, Globe, ChevronDown } from 'lucide-react';

interface HeaderProps {
  currentLanguage: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  activeView: 'home' | 'place' | 'explore';
  onNavigateHome: () => void;
  onOpenCompare: () => void;
  onOpenSaved: () => void;
  savedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentLanguage,
  onLanguageChange,
  activeView,
  onNavigateHome,
  onOpenCompare,
  onOpenSaved,
  savedCount,
}) => {
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const currentLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === currentLanguage) || SUPPORTED_LANGUAGES[0];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E8DFC8]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Wordmark */}
        <div className="flex items-center gap-6">
          <Wordmark size="md" onClick={onNavigateHome} />
          <span className="hidden md:inline-block text-xs font-serif italic text-[#736B5E] border-l border-[#E8DFC8] pl-4">
            {t.appTagline}
          </span>
        </div>

        {/* Navigation Items */}
        <nav className="flex items-center gap-1 sm:gap-3">
          <button
            type="button"
            id="nav-explore"
            onClick={onNavigateHome}
            className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5 ${
              activeView === 'home' ? 'text-[#8C2D19] bg-[#E8DFC8]/30 font-semibold' : 'text-[#3E382E] hover:text-[#191816]'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span className="hidden sm:inline">{t.navExplore}</span>
          </button>

          <button
            type="button"
            id="nav-compare"
            onClick={onOpenCompare}
            className="px-3 py-2 text-sm font-medium rounded-lg text-[#3E382E] hover:text-[#191816] transition-colors flex items-center gap-1.5"
          >
            <Scale className="w-4 h-4" />
            <span className="hidden sm:inline">{t.navCompare}</span>
          </button>

          <button
            type="button"
            id="nav-saved"
            onClick={onOpenSaved}
            className="px-3 py-2 text-sm font-medium rounded-lg text-[#3E382E] hover:text-[#191816] transition-colors flex items-center gap-1.5 relative"
          >
            <Bookmark className="w-4 h-4" />
            <span className="hidden sm:inline">{t.navSaved}</span>
            {savedCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#8C2D19] text-white text-[10px] flex items-center justify-center font-bold">
                {savedCount}
              </span>
            )}
          </button>

          {/* Language Switcher */}
          <div className="relative ml-2">
            <button
              type="button"
              id="lang-dropdown-button"
              onClick={() => setShowLangDropdown(!showLangDropdown)}
              className="px-3 py-1.5 rounded-full border border-[#E8DFC8] bg-white/80 hover:bg-white text-xs font-medium text-[#191816] flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              <Globe className="w-3.5 h-3.5 text-[#8C2D19]" />
              <span className="font-semibold">{currentLangObj.nativeName}</span>
              <ChevronDown className="w-3 h-3 text-[#736B5E]" />
            </button>

            {showLangDropdown && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowLangDropdown(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-[#E8DFC8] py-1.5 z-20 overflow-hidden">
                  <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-[#736B5E] border-b border-[#F3EFEA]">
                    Language / भाषा
                  </div>
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        onLanguageChange(lang.code);
                        setShowLangDropdown(false);
                      }}
                      className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between hover:bg-[#FAF8F5] transition-colors ${
                        currentLanguage === lang.code ? 'font-bold text-[#8C2D19] bg-[#FAF8F5]' : 'text-[#3E382E]'
                      }`}
                    >
                      <span>{lang.nativeName} ({lang.name})</span>
                      {!lang.isReady && (
                        <span className="text-[9px] text-[#736B5E] bg-[#F3EFEA] px-1.5 py-0.5 rounded">
                          Preview
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};
