import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types/app';
import { APP_TEXT } from '../data/translations';

interface LanguageToggleProps {
  size?: 'compact' | 'large';
  onLanguageSelect?: (lang: Language) => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  size = 'compact',
  onLanguageSelect,
}) => {
  const { language, setLanguage, t } = useLanguage();

  const handleSelect = (nextLang: Language) => {
    setLanguage(nextLang);
    onLanguageSelect?.(nextLang);
  };

  const isLarge = size === 'large';

  return (
    <div
      role="group"
      aria-label={t(APP_TEXT.languageLabel)}
      className={`inline-flex items-center rounded-xl border border-[#D4C2EA] bg-[#F4EEFA] p-1 ${
        isLarge ? 'w-full max-w-xs gap-1.5 p-1.5' : 'gap-1'
      }`}
    >
      <button
        type="button"
        onClick={() => handleSelect('ta')}
        aria-pressed={language === 'ta'}
        className={`flex-1 whitespace-nowrap rounded-lg font-semibold transition-all duration-150 ${
          isLarge
            ? 'min-h-[52px] px-5 py-2.5 text-lg'
            : 'min-h-[40px] px-3.5 py-1.5 text-sm'
        } ${
          language === 'ta'
            ? 'bg-[#3E1C56] text-[#FDFBF8] shadow-sm'
            : 'text-[#3E1C56] hover:bg-[#E7DBF5]'
        }`}
      >
        தமிழ்
      </button>
      <button
        type="button"
        onClick={() => handleSelect('en')}
        aria-pressed={language === 'en'}
        className={`flex-1 whitespace-nowrap rounded-lg font-semibold transition-all duration-150 ${
          isLarge
            ? 'min-h-[52px] px-5 py-2.5 text-lg'
            : 'min-h-[40px] px-3.5 py-1.5 text-sm'
        } ${
          language === 'en'
            ? 'bg-[#3E1C56] text-[#FDFBF8] shadow-sm'
            : 'text-[#3E1C56] hover:bg-[#E7DBF5]'
        }`}
      >
        English
      </button>
    </div>
  );
};
