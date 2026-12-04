import React from 'react';
import {
  ArrowRight,
  ClipboardCheck,
  FileText,
  HeartHandshake,
  MapPin,
  Volume2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useVoice } from '../context/VoiceContext';
import { APP_TEXT } from '../data/translations';
import { ModuleConfig, ModuleId } from '../types/app';

interface ModuleCardProps {
  module: ModuleConfig;
  onOpen: (id: ModuleId) => void;
}

const MODULE_ICONS: Record<ModuleId, React.ComponentType<{ className?: string }>> = {
  'document-help-desk': FileText,
  'scheme-eligibility': ClipboardCheck,
  'grievance-support': HeartHandshake,
  'women-voice': MapPin,
};

export const ModuleCard: React.FC<ModuleCardProps> = ({ module, onOpen }) => {
  const { t } = useLanguage();
  const { speakBilingual, isMuted } = useVoice();
  const Icon = MODULE_ICONS[module.id];

  const handleListen = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakBilingual(module.voiceDescription);
  };

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#DECFF0] bg-[#FDFBF8] p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B494DB] hover:shadow-md sm:p-8">
      <div>
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F0E8FA] text-[#3E1C56] transition-colors duration-200 group-hover:bg-[#E5D7F7]">
              <Icon className="h-7 w-7" aria-hidden="true" />
            </div>
            <span className="tabular-nums text-sm font-semibold tracking-wide text-[#6B3B8C]">
              {module.number}
            </span>
          </div>

          <button
            type="button"
            onClick={handleListen}
            disabled={isMuted}
            aria-label={`${t(APP_TEXT.voiceControls.listenShort)}: ${t(module.title)}`}
            className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
              isMuted
                ? 'cursor-not-allowed border-[#EAE0F4] bg-[#F8F5FC] text-[#9A88A8]'
                : 'border-[#D8C7EC] bg-[#F6F0FC] text-[#3E1C56] hover:bg-[#EADDF8]'
            }`}
          >
            <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(APP_TEXT.voiceControls.listenShort)}</span>
          </button>
        </div>

        <h2 className="font-display-bilingual mb-3 text-2xl font-semibold leading-snug text-[#2A1437] [text-wrap:balance]">
          {t(module.title)}
        </h2>

        <p className="mb-8 text-base leading-relaxed text-[#523A61]">{t(module.summary)}</p>
      </div>

      <button
        type="button"
        onClick={() => onOpen(module.id)}
        className="flex min-h-[54px] w-full items-center justify-between gap-3 rounded-xl bg-[#3E1C56] px-5 py-3.5 text-base font-semibold text-[#FDFBF8] transition-colors duration-150 hover:bg-[#552B73] active:scale-[0.99]"
      >
        <span className="truncate">{t(module.actionLabel)}</span>
        <ArrowRight
          className="h-5 w-5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </button>
    </article>
  );
};
