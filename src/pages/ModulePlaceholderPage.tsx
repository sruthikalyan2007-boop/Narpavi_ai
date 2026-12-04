import React from 'react';
import { ArrowLeft, Check, Volume2 } from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { useLanguage } from '../context/LanguageContext';
import { useVoice } from '../context/VoiceContext';
import { APP_TEXT } from '../data/translations';
import { ModuleConfig } from '../types/app';

interface ModulePlaceholderPageProps {
  module: ModuleConfig;
  onBack: () => void;
}

export const ModulePlaceholderPage: React.FC<ModulePlaceholderPageProps> = ({ module, onBack }) => {
  const { language, t } = useLanguage();
  const { speak, isMuted } = useVoice();

  const handleListenModule = () => {
    const narration = `${module.voiceDescription[language]} ${APP_TEXT.phasePreview.voicePreviewSuffix[language]}`;
    speak(narration);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2A1437]">
      <AppHeader onBrandClick={onBack} onListenPage={handleListenModule} />

      <main className="mx-auto max-w-4xl px-5 py-8 sm:px-8 sm:py-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap rounded-xl border border-[#D4C2EA] bg-[#FDFBF8] px-5 py-2.5 text-base font-semibold text-[#3E1C56] transition-colors duration-150 hover:bg-[#F3ECFA]"
          >
            <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{t(APP_TEXT.backToDashboard)}</span>
          </button>

          <button
            type="button"
            onClick={handleListenModule}
            disabled={isMuted}
            className={`inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl border px-5 py-2.5 text-base font-semibold transition-colors duration-150 ${
              isMuted
                ? 'cursor-not-allowed border-[#E5DAF1] bg-[#F7F3FB] text-[#9A88A8]'
                : 'border-[#C9B3E4] bg-[#F3ECFA] text-[#3E1C56] hover:bg-[#E7DBF5]'
            }`}
          >
            <Volume2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{t(APP_TEXT.voiceControls.listen)}</span>
          </button>
        </div>

        <section className="rounded-3xl border border-[#DECFF0] bg-[#FDFBF8] p-7 shadow-sm sm:p-10">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-sm font-medium text-[#6B3B8C]">
            <span className="tabular-nums">{module.number}</span>
            <span aria-hidden="true">·</span>
            <span>
              {t(APP_TEXT.phasePreview.phaseNumberPrefix)} {module.phaseNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t(APP_TEXT.phasePreview.phaseLabel)}</span>
          </div>

          <h1 className="font-display-bilingual mb-4 text-3xl font-bold text-[#2A1437] [text-wrap:balance] sm:text-4xl">
            {t(module.title)}
          </h1>

          <p className="mb-8 max-w-2xl text-base leading-relaxed text-[#523A61] sm:text-lg">
            {t(module.summary)}
          </p>

          <div className="border-t border-[#EAE0F4] pt-7">
            <h2 className="mb-4 text-lg font-semibold text-[#2A1437]">
              {t(APP_TEXT.phasePreview.plannedFeaturesHeading)}
            </h2>

            <ul className="space-y-3.5">
              {module.upcomingCapabilities.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-base text-[#3E1C56]">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFE5FA] text-[#552B73]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed">{t(item)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 border-t border-[#EAE0F4] pt-6">
            <p className="text-sm leading-relaxed text-[#6B547A]">
              {t(APP_TEXT.phasePreview.phaseNote)}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};
