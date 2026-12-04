import React, { useEffect, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { VoiceProvider, useVoice } from './context/VoiceContext';
import { APP_TEXT, MODULES } from './data/translations';
import { DashboardPage } from './pages/DashboardPage';
import { DocumentHelpDeskPage } from './pages/DocumentHelpDeskPage';
import { ModulePlaceholderPage } from './pages/ModulePlaceholderPage';
import { SchemeEligibilityPage } from './pages/SchemeEligibilityPage';
import { WelcomePage } from './pages/WelcomePage';
import { AppView, ModuleId } from './types/app';

const NarpaviShell: React.FC = () => {
  const [view, setView] = useState<AppView>('welcome');
  const { language } = useLanguage();
  const { speak, speakBilingual, stop } = useVoice();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [view]);

  const handleStart = () => {
    setView('dashboard');
    speakBilingual(APP_TEXT.dashboardVoiceIntro);
  };

  const handleReturnToWelcome = () => {
    stop();
    setView('welcome');
  };

  const handleOpenModule = (moduleId: ModuleId) => {
    const selected = MODULES.find((m) => m.id === moduleId);
    setView(moduleId);
    if (selected) {
      speak(selected.voiceDescription[language]);
    }
  };

  const handleBackToDashboard = () => {
    stop();
    setView('dashboard');
  };

  if (view === 'welcome') {
    return <WelcomePage onStart={handleStart} />;
  }

  if (view === 'dashboard') {
    return (
      <DashboardPage
        onSelectModule={handleOpenModule}
        onReturnToWelcome={handleReturnToWelcome}
      />
    );
  }

  if (view === 'document-help-desk') {
    return <DocumentHelpDeskPage onBack={handleBackToDashboard} />;
  }

  if (view === 'scheme-eligibility') {
    return <SchemeEligibilityPage onBack={handleBackToDashboard} />;
  }

  const activeModule = MODULES.find((m) => m.id === view);
  if (!activeModule) {
    return (
      <DashboardPage
        onSelectModule={handleOpenModule}
        onReturnToWelcome={handleReturnToWelcome}
      />
    );
  }

  return <ModulePlaceholderPage module={activeModule} onBack={handleBackToDashboard} />;
};

export default function App() {
  return (
    <LanguageProvider>
      <VoiceProvider>
        <NarpaviShell />
      </VoiceProvider>
    </LanguageProvider>
  );
}
