import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { BilingualText, Language } from '../types/app';
import { voiceService } from '../services/voiceService';
import { useLanguage } from './LanguageContext';

const MUTE_STORAGE_KEY = 'narpavi_voice_muted';

interface VoiceContextValue {
  isSupported: boolean;
  isMuted: boolean;
  isSpeaking: boolean;
  speak: (text: string, overrideLang?: Language) => void;
  speakBilingual: (text: BilingualText, overrideLang?: Language) => void;
  stop: () => void;
  toggleMute: () => void;
}

const VoiceContext = createContext<VoiceContextValue | undefined>(undefined);

export const VoiceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { language } = useLanguage();
  const [isSupported] = useState<boolean>(() => voiceService.isSupported());
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    voiceService.init();
    return () => {
      voiceService.stop();
    };
  }, []);

  const stop = useCallback(() => {
    voiceService.stop();
    setIsSpeaking(false);
  }, []);

  const speak = useCallback(
    (text: string, overrideLang?: Language) => {
      if (isMuted || !isSupported || !text.trim()) {
        return;
      }
      const targetLang = overrideLang ?? language;
      voiceService.speak(text, targetLang, {
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false),
      });
    },
    [isMuted, isSupported, language]
  );

  const speakBilingual = useCallback(
    (text: BilingualText, overrideLang?: Language) => {
      const targetLang = overrideLang ?? language;
      speak(text[targetLang], targetLang);
    },
    [language, speak]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next) {
        voiceService.stop();
        setIsSpeaking(false);
      }
      try {
        window.localStorage.setItem(MUTE_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  return (
    <VoiceContext.Provider
      value={{
        isSupported,
        isMuted,
        isSpeaking,
        speak,
        speakBilingual,
        stop,
        toggleMute,
      }}
    >
      {children}
    </VoiceContext.Provider>
  );
};

export const useVoice = (): VoiceContextValue => {
  const context = useContext(VoiceContext);
  if (!context) {
    throw new Error('useVoice must be used within a VoiceProvider');
  }
  return context;
};
