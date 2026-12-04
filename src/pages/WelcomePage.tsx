import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { LanguageToggle } from '../components/LanguageToggle';
import { NarpaviLogo } from '../components/NarpaviLogo';
import { VoiceControlBar } from '../components/VoiceControlBar';
import { useLanguage } from '../context/LanguageContext';
import { useVoice } from '../context/VoiceContext';
import { APP_TEXT } from '../data/translations';
import { Language } from '../types/app';

interface WelcomePageProps {
  onStart: () => void;
}

const MARBLE_IMAGE_URL = '/src/assets/images/narpavi_purple_marble_1796362205051.jpg';

export const WelcomePage: React.FC<WelcomePageProps> = ({ onStart }) => {
  const { t } = useLanguage();
  const { speakBilingual } = useVoice();
  const [imageError, setImageError] = useState(false);

  const handleListenWelcome = () => {
    speakBilingual(APP_TEXT.welcomeVoicePrompt);
  };

  const handleLanguageChange = (nextLang: Language) => {
    speakBilingual(APP_TEXT.languageChangedVoice, nextLang);
  };

  return (
    <main className="narpavi-marble-fallback relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-12 sm:px-8">
      {/* Full-bleed purple marble backdrop cropped cleanly to pure marble veins */}
      {!imageError && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src={MARBLE_IMAGE_URL}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full scale-[1.38] object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2A1437]/20 via-[#FAF7F2]/35 to-[#3E1C56]/30" />
        </div>
      )}

      {/* Unobtrusive top-right voice guidance controls (Listen / Mute / Stop) */}
      <div className="absolute top-5 right-5 z-20 sm:top-7 sm:right-8">
        <VoiceControlBar onListen={handleListenWelcome} variant="floating" />
      </div>

      {/* Centered Welcome Focal Surface: Strictly Logo/Name, Tagline, Language Selector, and START */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        aria-labelledby="welcome-brand-heading"
        className="relative z-10 flex w-full max-w-xl flex-col items-center rounded-3xl border border-[#DFD1EE] bg-[#FDFBF8]/92 px-7 py-12 text-center shadow-2xl shadow-[#2A1437]/15 backdrop-blur-md sm:px-14 sm:py-16"
      >
        <div className="mb-6">
          <NarpaviLogo size="lg" />
        </div>

        <h1
          id="welcome-brand-heading"
          className="font-display-bilingual mb-3 text-4xl font-bold tracking-tight text-[#2A1437] [text-wrap:balance] sm:text-5xl"
        >
          {t(APP_TEXT.brandName)}
        </h1>

        <p className="mb-9 max-w-md text-lg font-medium leading-relaxed text-[#552B73] [text-wrap:balance] sm:text-xl">
          {t(APP_TEXT.tagline)}
        </p>

        <div className="mb-8 flex w-full justify-center">
          <LanguageToggle size="large" onLanguageSelect={handleLanguageChange} />
        </div>

        <button
          type="button"
          onClick={onStart}
          className="group inline-flex min-h-[62px] w-full max-w-xs items-center justify-center gap-3 rounded-2xl bg-[#3E1C56] px-8 py-4 text-xl font-semibold tracking-wide text-[#FDFBF8] shadow-lg shadow-[#2A1437]/20 transition-all duration-150 hover:bg-[#552B73] active:scale-[0.98]"
        >
          <span>{t(APP_TEXT.startButton)}</span>
          <ArrowRight
            className="h-6 w-6 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </motion.section>
    </main>
  );
};
