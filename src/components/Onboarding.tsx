import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wordmark } from './Wordmark';
import { SupportedLanguage } from '../types/i18n';
import { SUPPORTED_LANGUAGES } from '../data/i18n';
import { ArrowRight, Check } from 'lucide-react';

interface OnboardingProps {
  onComplete: (lang: SupportedLanguage) => void;
  defaultLang?: SupportedLanguage;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete, defaultLang = 'en' }) => {
  // step: 1 = Minimal Intro with ONLY '# आina', 2 = Language Selection
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedLanguage, setSelectedLanguage] = useState<SupportedLanguage>(defaultLang);

  // Automatic transition from Screen 1 to Screen 2 after 2.4s, or on click anywhere
  useEffect(() => {
    if (step === 1) {
      const timer = setTimeout(() => {
        setStep(2);
      }, 2400);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="fixed inset-0 z-50 bg-[#FAF8F5] flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        {step === 1 ? (
          /* SCREEN 1: ONLY # आina */
          <motion.div
            key="screen1"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setStep(2)}
            className="w-full h-full flex flex-col items-center justify-center cursor-pointer select-none px-6"
          >
            <Wordmark size="giant" />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="mt-8 text-xs font-mono tracking-widest text-[#736B5E] uppercase"
            >
              Click anywhere or wait to continue
            </motion.p>
          </motion.div>
        ) : (
          /* SCREEN 2: LANGUAGE SELECTION */
          <motion.div
            key="screen2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl px-6 py-12 flex flex-col items-center text-center"
          >
            <div className="mb-4">
              <Wordmark size="md" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif text-[#191816] tracking-tight mt-4">
              Choose your language
            </h2>
            <p className="text-lg font-devanagari text-[#736B5E] mt-1">
              अपनी भाषा चुनें
            </p>

            <p className="text-sm text-[#736B5E] max-w-md mt-4 leading-relaxed font-sans">
              Select your primary language to explore India through its people, geography, economy, and living layers.
            </p>

            {/* Primary active languages (English & Hindi) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-10">
              <button
                type="button"
                id="select-lang-en"
                onClick={() => setSelectedLanguage('en')}
                className={`p-6 text-left rounded-xl transition-all duration-200 border relative ${
                  selectedLanguage === 'en'
                    ? 'border-[#8C2D19] bg-white shadow-sm ring-2 ring-[#8C2D19]/20'
                    : 'border-[#E8DFC8] bg-white/70 hover:bg-white hover:border-[#736B5E]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl font-serif font-semibold text-[#191816]">
                    English
                  </span>
                  {selectedLanguage === 'en' && (
                    <span className="w-6 h-6 rounded-full bg-[#8C2D19] text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#736B5E] leading-relaxed">
                  Explore full profiles, economic datasets, and analytical insights in English.
                </p>
              </button>

              <button
                type="button"
                id="select-lang-hi"
                onClick={() => setSelectedLanguage('hi')}
                className={`p-6 text-left rounded-xl transition-all duration-200 border relative ${
                  selectedLanguage === 'hi'
                    ? 'border-[#8C2D19] bg-white shadow-sm ring-2 ring-[#8C2D19]/20'
                    : 'border-[#E8DFC8] bg-white/70 hover:bg-white hover:border-[#736B5E]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl font-devanagari font-semibold text-[#191816]">
                    हिन्दी
                  </span>
                  {selectedLanguage === 'hi' && (
                    <span className="w-6 h-6 rounded-full bg-[#8C2D19] text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#736B5E] leading-relaxed font-devanagari">
                  भारत के भूगोल, अर्थव्यवस्था और जनसांख्यिकी को अपनी मातृभाषा में समझें।
                </p>
              </button>
            </div>

            {/* Extensible Indian languages preview */}
            <div className="w-full mt-8 pt-6 border-t border-[#E8DFC8]/60 text-left">
              <span className="text-xs font-mono uppercase tracking-wider text-[#736B5E] block mb-3">
                Extensible Indian Languages Architecture
              </span>
              <div className="flex flex-wrap gap-2">
                {SUPPORTED_LANGUAGES.filter((l) => l.code !== 'en' && l.code !== 'hi').map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setSelectedLanguage(lang.code)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                      selectedLanguage === lang.code
                        ? 'border-[#8C2D19] bg-[#8C2D19] text-white'
                        : 'border-[#E8DFC8] text-[#736B5E] hover:border-[#736B5E]'
                    }`}
                  >
                    <span>{lang.nativeName}</span>
                    <span className="ml-1.5 text-[10px] opacity-75 font-sans">
                      {lang.code === selectedLanguage ? 'Active' : 'Preview'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Confirm & Proceed Button */}
            <button
              type="button"
              id="confirm-language-button"
              onClick={() => onComplete(selectedLanguage)}
              className="mt-10 px-8 py-3.5 bg-[#191816] text-[#FAF8F5] rounded-full font-medium flex items-center gap-2.5 hover:bg-[#8C2D19] transition-colors shadow-sm active:scale-98"
            >
              <span>{selectedLanguage === 'hi' ? 'भारत की खोज करें' : 'Discover India'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
