import React from 'react';
import { Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { AppHeader } from '../components/AppHeader';
import { ModuleCard } from '../components/ModuleCard';
import { useLanguage } from '../context/LanguageContext';
import { useVoice } from '../context/VoiceContext';
import { APP_TEXT, MODULES } from '../data/translations';
import { ModuleId } from '../types/app';

interface DashboardPageProps {
  onSelectModule: (id: ModuleId) => void;
  onReturnToWelcome: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  onSelectModule,
  onReturnToWelcome,
}) => {
  const { t } = useLanguage();
  const { speakBilingual, isMuted } = useVoice();

  const handleListenDashboard = () => {
    speakBilingual(APP_TEXT.dashboardVoiceIntro);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2A1437]">
      <AppHeader onBrandClick={onReturnToWelcome} onListenPage={handleListenDashboard} />

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <section className="mb-10 flex flex-col items-start justify-between gap-5 border-b border-[#E5D8F3] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-medium text-[#6B3B8C]">
              {t(APP_TEXT.brandName)}
              <span className="mx-2 text-[#B494DB]" aria-hidden="true">
                ·
              </span>
              {t(APP_TEXT.tagline)}
            </p>
            <h1 className="font-display-bilingual mb-3 text-3xl font-bold tracking-tight text-[#2A1437] [text-wrap:balance] sm:text-4xl">
              {t(APP_TEXT.dashboardTitle)}
            </h1>
            <p className="text-base leading-relaxed text-[#523A61] sm:text-lg">
              {t(APP_TEXT.dashboardSubtitle)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleListenDashboard}
            disabled={isMuted}
            className={`inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl border px-5 py-3 text-base font-semibold transition-colors duration-150 ${
              isMuted
                ? 'cursor-not-allowed border-[#E5DAF1] bg-[#F7F3FB] text-[#9A88A8]'
                : 'border-[#C9B3E4] bg-[#F3ECFA] text-[#3E1C56] hover:bg-[#E7DBF5]'
            }`}
          >
            <Volume2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{t(APP_TEXT.voiceControls.listen)}</span>
          </button>
        </section>

        {/* Exactly four public-service kiosk modules */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          aria-label={t(APP_TEXT.dashboardTitle)}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        >
          {MODULES.map((module) => (
            <ModuleCard key={module.id} module={module} onOpen={onSelectModule} />
          ))}
        </motion.section>
      </main>
    </div>
  );
};
