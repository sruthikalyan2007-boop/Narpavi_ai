import React from 'react';
import { Square, Volume1, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useVoice } from '../context/VoiceContext';
import { APP_TEXT } from '../data/translations';

interface VoiceControlBarProps {
  onListen: () => void;
  variant?: 'header' | 'floating';
}

export const VoiceControlBar: React.FC<VoiceControlBarProps> = ({
  onListen,
  variant = 'header',
}) => {
  const { t } = useLanguage();
  const { isSupported, isMuted, isSpeaking, toggleMute, stop } = useVoice();

  if (!isSupported) {
    return null;
  }

  const wrapperClass =
    variant === 'floating'
      ? 'inline-flex items-center gap-1.5 rounded-2xl border border-[#D8C7EC] bg-[#FDFBF8]/92 px-2 py-1.5 shadow-sm backdrop-blur-md'
      : 'inline-flex items-center gap-1.5';

  return (
    <div className={wrapperClass} role="group" aria-label={t(APP_TEXT.voiceControls.listen)}>
      <button
        type="button"
        onClick={onListen}
        disabled={isMuted}
        title={isMuted ? t(APP_TEXT.voiceControls.mutedLabel) : t(APP_TEXT.voiceControls.listen)}
        className={`inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
          isMuted
            ? 'cursor-not-allowed border-[#E5DAF1] bg-[#F7F3FB] text-[#8E7A9E]'
            : isSpeaking
              ? 'border-[#552B73] bg-[#EFE5FA] text-[#2A1437]'
              : 'border-[#D4C2EA] bg-[#FDFBF8] text-[#3E1C56] hover:bg-[#F3ECFA]'
        }`}
      >
        <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">
          {isSpeaking ? t(APP_TEXT.voiceControls.speakingLabel) : t(APP_TEXT.voiceControls.listen)}
        </span>
      </button>

      <button
        type="button"
        onClick={toggleMute}
        aria-pressed={isMuted}
        className={`inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
          isMuted
            ? 'border-[#3E1C56] bg-[#3E1C56] text-[#FDFBF8] hover:bg-[#552B73]'
            : 'border-[#D4C2EA] bg-[#FDFBF8] text-[#3E1C56] hover:bg-[#F3ECFA]'
        }`}
      >
        {isMuted ? (
          <Volume1 className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        <span>{isMuted ? t(APP_TEXT.voiceControls.unmute) : t(APP_TEXT.voiceControls.mute)}</span>
      </button>

      <button
        type="button"
        onClick={stop}
        disabled={!isSpeaking}
        className={`inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
          isSpeaking
            ? 'border-[#6B3B8C] bg-[#6B3B8C] text-[#FDFBF8] hover:bg-[#552B73]'
            : 'cursor-not-allowed border-[#E5DAF1] bg-[#F7F3FB] text-[#9A88A8]'
        }`}
      >
        <Square className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true" />
        <span>{t(APP_TEXT.voiceControls.stop)}</span>
      </button>
    </div>
  );
};
