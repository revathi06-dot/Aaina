import React from 'react';
import { Search, MapPin, Sparkles } from 'lucide-react';
import { SupportedLanguage } from '../types/i18n';
import { TRANSLATIONS } from '../data/i18n';

interface HeroProps {
  currentLanguage: SupportedLanguage;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectPlaceId: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  currentLanguage,
  searchQuery,
  onSearchChange,
  onSelectPlaceId,
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const quickPicks = [
    { id: 'mumbai', label: 'Mumbai', state: 'Maharashtra', tag: 'Density & Sea' },
    { id: 'dehradun', label: 'Dehradun', state: 'Uttarakhand', tag: 'Valley Watersheds' },
    { id: 'mawlynnong', label: 'Mawlynnong', state: 'Meghalaya', tag: 'Root Bridges & Ecotourism' },
    { id: 'majuli', label: 'Majuli', state: 'Assam', tag: 'Shrinking River Island' },
    { id: 'dhordo', label: 'Dhordo', state: 'Gujarat', tag: 'Salt Desert Bhungas' },
    { id: 'bengaluru', label: 'Bengaluru', state: 'Karnataka', tag: 'Plateau & Lakes' },
  ];

  return (
    <section className="pt-10 pb-8 sm:pt-14 sm:pb-12 max-w-5xl mx-auto px-4 sm:px-6 text-center">
      {/* Editorial Tagline */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFC8]/40 border border-[#E8DFC8] text-[#8C2D19] text-xs font-serif italic mb-4">
        <Sparkles className="w-3.5 h-3.5" />
        <span>{t.appTagline}</span>
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#191816] tracking-tight leading-[1.12]">
        {currentLanguage === 'hi' ? 'गहराई से देखें।' : 'Look closer.'}
      </h1>

      <p className="mt-4 text-base sm:text-lg text-[#736B5E] max-w-2xl mx-auto font-sans leading-relaxed">
        {t.introSubtitle}
      </p>

      {/* Prominent Exploration Search Bar */}
      <div className="mt-8 max-w-2xl mx-auto">
        <div className="text-left mb-2 text-xs font-mono uppercase tracking-wider text-[#736B5E] font-medium flex items-center justify-between">
          <span>{t.searchLabel}</span>
          <span className="text-[11px] opacity-75">10+ Researched Profiles</span>
        </div>

        <div className="relative flex items-center">
          <div className="absolute left-4 pointer-events-none text-[#736B5E]">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            id="main-place-search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-[#E8DFC8] focus:border-[#8C2D19] focus:ring-4 focus:ring-[#8C2D19]/10 text-base text-[#191816] placeholder-[#736B5E]/60 shadow-xs outline-hidden transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-4 text-xs text-[#736B5E] hover:text-[#191816] px-2 py-1 bg-[#FAF8F5] rounded-md border border-[#E8DFC8]"
            >
              Clear
            </button>
          )}
        </div>

        {/* Quick Discovery Chips */}
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-[#736B5E] mr-1">Quick look:</span>
          {quickPicks.map((pick) => (
            <button
              key={pick.id}
              type="button"
              onClick={() => onSelectPlaceId(pick.id)}
              className="px-3 py-1 bg-white hover:bg-[#F3EFEA] border border-[#E8DFC8] rounded-full text-xs text-[#3E382E] hover:text-[#8C2D19] transition-colors flex items-center gap-1 shadow-2xs"
            >
              <MapPin className="w-3 h-3 text-[#8C2D19]" />
              <span className="font-medium">{pick.label}</span>
              <span className="text-[10px] text-[#736B5E] hidden sm:inline">({pick.tag})</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
