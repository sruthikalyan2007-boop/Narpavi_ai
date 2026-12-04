import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useVoice } from '../context/VoiceContext';
import { APP_TEXT } from '../data/translations';
import { Language } from '../types/app';
import { LanguageToggle } from './LanguageToggle';
import { NarpaviLogo } from './NarpaviLogo';
import { VoiceControlBar } from './VoiceControlBar';

interface AppHeaderProps {
  onBrandClick: () => void;
  onListenPage: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ onBrandClick, onListenPage }) => {
  const { t } = useLanguage();
  const { speakBilingual } = useVoice();

  const handleLanguageChange = (nextLang: Language) => {
    speakBilingual(APP_TEXT.languageChangedDashboardVoice, nextLang);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2D4F3] bg-[#FDFBF8]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={onBrandClick}
          className="flex shrink-0 items-center gap-3 rounded-xl py-1 pr-2 text-left transition-opacity hover:opacity-85"
          aria-label={t(APP_TEXT.brandName)}
        >
          <NarpaviLogo size="sm" />
          <span className="font-display-bilingual whitespace-nowrap text-xl font-bold tracking-tight text-[#2A1437] sm:text-2xl">
            {t(APP_TEXT.brandName)}
          </span>
        </button>

        {/* Zone 2: Bilingual Language Selector */}
        <div className="order-3 flex w-full justify-center sm:order-2 sm:w-auto">
          <LanguageToggle size="compact" onLanguageSelect={handleLanguageChange} />
        </div>

        {/* Zone 3: Voice Guidance Controls */}
        <div className="order-2 shrink-0 sm:order-3">
          <VoiceControlBar onListen={onListenPage} variant="header" />
        </div>
      </div>
    </header>
  );
};
