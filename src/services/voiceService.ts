import { Language } from '../types/app';

export interface VoiceCallbacks {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

class VoiceGuidanceService {
  private voices: SpeechSynthesisVoice[] = [];
  private initialized = false;

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public init(): void {
    if (!this.isSupported() || this.initialized) {
      return;
    }
    this.initialized = true;
    const loadVoices = () => {
      this.voices = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
  }

  private pickBestVoice(lang: Language): SpeechSynthesisVoice | null {
    if (!this.isSupported()) {
      return null;
    }
    if (this.voices.length === 0) {
      this.voices = window.speechSynthesis.getVoices();
    }

    if (lang === 'ta') {
      return (
        this.voices.find((v) => v.lang.toLowerCase() === 'ta-in') ||
        this.voices.find((v) => v.lang.toLowerCase().startsWith('ta')) ||
        null
      );
    }

    return (
      this.voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
      this.voices.find((v) => v.lang.toLowerCase() === 'en-gb') ||
      this.voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
      null
    );
  }

  public speak(text: string, lang: Language, callbacks?: VoiceCallbacks): void {
    if (!this.isSupported() || !text.trim()) {
      callbacks?.onEnd?.();
      return;
    }

    this.init();
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'ta' ? 'ta-IN' : 'en-IN';
    utterance.rate = lang === 'ta' ? 0.9 : 0.94;
    utterance.pitch = 1.0;

    const preferredVoice = this.pickBestVoice(lang);
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => {
      callbacks?.onStart?.();
    };
    utterance.onend = () => {
      callbacks?.onEnd?.();
    };
    utterance.onerror = () => {
      callbacks?.onError?.();
    };

    window.speechSynthesis.speak(utterance);
  }

  public stop(): void {
    if (!this.isSupported()) {
      return;
    }
    window.speechSynthesis.cancel();
  }
}

export const voiceService = new VoiceGuidanceService();
