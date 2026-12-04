import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckSquare,
  CreditCard,
  ExternalLink,
  FileCheck2,
  Fingerprint,
  Globe2,
  Home,
  Info,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Square,
  User,
  Volume2,
  Vote,
} from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { useLanguage } from '../context/LanguageContext';
import { useVoice } from '../context/VoiceContext';
import {
  CardChangeType,
  CHANGE_TYPE_LABELS,
  DOC_DESK_UI,
  GOVERNMENT_CARDS,
  GovCardId,
} from '../data/documentsData';
import { APP_TEXT } from '../data/translations';

interface DocumentHelpDeskPageProps {
  onBack: () => void;
}

const CARD_ICONS: Record<GovCardId, React.ComponentType<{ className?: string }>> = {
  aadhaar: Fingerprint,
  pan: CreditCard,
  'voter-id': Vote,
  'ration-card': FileCheck2,
  passport: Globe2,
};

const CHANGE_ICONS: Record<CardChangeType, React.ComponentType<{ className?: string }>> = {
  mobile: Smartphone,
  name: User,
  address: Home,
  dob: Calendar,
};

const CHANGE_ORDER: CardChangeType[] = ['mobile', 'name', 'address', 'dob'];

export const DocumentHelpDeskPage: React.FC<DocumentHelpDeskPageProps> = ({ onBack }) => {
  const { language, t } = useLanguage();
  const { speak, isMuted } = useVoice();

  const [selectedCardId, setSelectedCardId] = useState<GovCardId>('aadhaar');
  const [selectedChange, setSelectedChange] = useState<CardChangeType>('mobile');
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const activeCard = useMemo(
    () => GOVERNMENT_CARDS.find((card) => card.id === selectedCardId) ?? GOVERNMENT_CARDS[0],
    [selectedCardId]
  );

  const activeGuide = activeCard.changes[selectedChange];

  const mandatoryItems = useMemo(
    () => activeGuide.checklist.filter((item) => item.requirement === 'mandatory'),
    [activeGuide]
  );

  const anyOneItems = useMemo(
    () => activeGuide.checklist.filter((item) => item.requirement === 'any-one'),
    [activeGuide]
  );

  const readiness = useMemo(() => {
    const mandatoryCheckedCount = mandatoryItems.filter((item) => checkedIds[item.id]).length;
    const anyOneCheckedCount = anyOneItems.filter((item) => checkedIds[item.id]).length;
    const allMandatoryDone = mandatoryCheckedCount === mandatoryItems.length;
    const anyOneDone = anyOneItems.length === 0 || anyOneCheckedCount >= 1;
    const isReady = allMandatoryDone && anyOneDone;
    const totalNeeded = mandatoryItems.length + (anyOneItems.length > 0 ? 1 : 0);
    const completedNeeded = mandatoryCheckedCount + (anyOneItems.length > 0 && anyOneCheckedCount >= 1 ? 1 : 0);

    return {
      isReady,
      totalNeeded,
      completedNeeded,
      percent: totalNeeded > 0 ? Math.round((completedNeeded / totalNeeded) * 100) : 0,
    };
  }, [mandatoryItems, anyOneItems, checkedIds]);

  const handleSelectCard = (cardId: GovCardId) => {
    setSelectedCardId(cardId);
    const card = GOVERNMENT_CARDS.find((c) => c.id === cardId);
    if (card) {
      speak(`${card.name[language]}. ${card.changes[selectedChange].voiceSummary[language]}`);
    }
  };

  const handleSelectChange = (changeType: CardChangeType) => {
    setSelectedChange(changeType);
    speak(activeCard.changes[changeType].voiceSummary[language]);
  };

  const handleToggleItem = (id: string) => {
    setCheckedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleResetChecklist = () => {
    const next = { ...checkedIds };
    activeGuide.checklist.forEach((item) => {
      delete next[item.id];
    });
    setCheckedIds(next);
  };

  const handleListenCurrentGuide = () => {
    const stepsText = activeGuide.steps
      .map((step, idx) => `${idx + 1}. ${step[language]}`)
      .join(' ');
    speak(`${activeGuide.title[language]}. ${activeGuide.voiceSummary[language]} ${stepsText}`);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2A1437]">
      <AppHeader onBrandClick={onBack} onListenPage={handleListenCurrentGuide} />

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        {/* Top Back + Page Heading Row */}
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
            onClick={handleListenCurrentGuide}
            disabled={isMuted}
            className={`inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl border px-5 py-2.5 text-base font-semibold transition-colors duration-150 ${
              isMuted
                ? 'cursor-not-allowed border-[#E5DAF1] bg-[#F7F3FB] text-[#9A88A8]'
                : 'border-[#C9B3E4] bg-[#F3ECFA] text-[#3E1C56] hover:bg-[#E7DBF5]'
            }`}
          >
            <Volume2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{t(DOC_DESK_UI.listenGuide)}</span>
          </button>
        </div>

        <section className="mb-9 border-b border-[#E5D8F3] pb-7">
          <p className="mb-1.5 text-sm font-medium text-[#6B3B8C]">
            01
            <span className="mx-2 text-[#B494DB]" aria-hidden="true">
              ·
            </span>
            {t(APP_TEXT.brandName)}
          </p>
          <h1 className="font-display-bilingual mb-2.5 text-3xl font-bold tracking-tight text-[#2A1437] [text-wrap:balance] sm:text-4xl">
            {t(DOC_DESK_UI.pageTitle)}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[#523A61] sm:text-lg">
            {t(DOC_DESK_UI.pageSubtitle)}
          </p>
        </section>

        {/* Step 1: Select Government Card */}
        <section className="mb-8" aria-labelledby="select-card-heading">
          <h2 id="select-card-heading" className="mb-4 text-lg font-semibold text-[#2A1437]">
            {t(DOC_DESK_UI.step1Label)}
          </h2>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {GOVERNMENT_CARDS.map((card) => {
              const Icon = CARD_ICONS[card.id];
              const isSelected = card.id === selectedCardId;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleSelectCard(card.id)}
                  aria-pressed={isSelected}
                  className={`flex min-h-[104px] flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#3E1C56] bg-[#3E1C56] text-[#FDFBF8] shadow-md shadow-[#2A1437]/15'
                      : 'border-[#DFD1EE] bg-[#FDFBF8] text-[#2A1437] hover:border-[#B494DB] hover:bg-[#F7F2FC]'
                  }`}
                >
                  <div
                    className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${
                      isSelected ? 'bg-[#FDFBF8]/15 text-[#FDFBF8]' : 'bg-[#F0E8FA] text-[#3E1C56]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-base font-semibold leading-snug">{t(card.name)}</div>
                    <div
                      className={`mt-1 text-xs leading-snug ${
                        isSelected ? 'text-[#E7DBF5]' : 'text-[#6B547A]'
                      }`}
                    >
                      {t(card.issuingAuthority)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: Select Change Type */}
        <section className="mb-9" aria-labelledby="select-change-heading">
          <h2 id="select-change-heading" className="mb-4 text-lg font-semibold text-[#2A1437]">
            {t(DOC_DESK_UI.step2Label)}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CHANGE_ORDER.map((changeType) => {
              const Icon = CHANGE_ICONS[changeType];
              const isSelected = changeType === selectedChange;
              return (
                <button
                  key={changeType}
                  type="button"
                  onClick={() => handleSelectChange(changeType)}
                  aria-pressed={isSelected}
                  className={`flex min-h-[58px] items-center gap-3 rounded-xl border px-4 py-3 text-left text-base font-semibold transition-all duration-150 ${
                    isSelected
                      ? 'border-[#552B73] bg-[#EFE5FA] text-[#2A1437] shadow-sm'
                      : 'border-[#E2D4F3] bg-[#FDFBF8] text-[#4C345C] hover:border-[#B494DB] hover:bg-[#F8F4FC]'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      isSelected ? 'bg-[#3E1C56] text-[#FDFBF8]' : 'bg-[#F3ECFA] text-[#552B73]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="leading-snug">{t(CHANGE_TYPE_LABELS[changeType])}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Detailed Two-Column Guide: Left Checklist, Right Procedure + Eligibility + Official Links */}
        <section className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* Left Column: Interactive Document Checklist */}
          <div className="rounded-3xl border border-[#DECFF0] bg-[#FDFBF8] p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="mb-5 border-b border-[#EAE0F4] pb-5">
              <div className="mb-2 flex flex-wrap items-center gap-2 text-sm font-medium text-[#6B3B8C]">
                <span>{t(activeCard.name)}</span>
                <span aria-hidden="true">·</span>
                <span>{t(activeGuide.mode)}</span>
              </div>
              <h2 className="font-display-bilingual mb-2.5 text-2xl font-bold text-[#2A1437] sm:text-3xl">
                {t(activeGuide.title)}
              </h2>
              <p className="text-base leading-relaxed text-[#523A61]">{t(activeGuide.summary)}</p>
            </div>

            {/* Readiness Progress Strip */}
            <div className="mb-6 rounded-2xl border border-[#E6DAF3] bg-[#F7F2FC] p-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#2A1437]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#552B73]" aria-hidden="true" />
                  <span>
                    {readiness.isReady
                      ? t(DOC_DESK_UI.readyStatus)
                      : t(DOC_DESK_UI.pendingStatus)}
                  </span>
                </div>
                <span className="tabular-nums text-sm font-bold text-[#3E1C56]">
                  {readiness.completedNeeded} / {readiness.totalNeeded} ({readiness.percent}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E5D7F7]">
                <div
                  className="h-full rounded-full bg-[#3E1C56] transition-all duration-300"
                  style={{ width: `${readiness.percent}%` }}
                />
              </div>
            </div>

            {/* Checklist Header */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[#2A1437]">{t(DOC_DESK_UI.checklistTitle)}</h3>
                <p className="text-sm text-[#6B547A]">{t(DOC_DESK_UI.checklistHint)}</p>
              </div>
              <button
                type="button"
                onClick={handleResetChecklist}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D8C7EC] bg-[#FDFBF8] px-3 py-1.5 text-sm font-medium text-[#552B73] transition-colors hover:bg-[#F3ECFA]"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t(DOC_DESK_UI.resetChecklist)}</span>
              </button>
            </div>

            {/* Mandatory Checklist Group */}
            {mandatoryItems.length > 0 && (
              <div className="mb-6">
                <h4 className="mb-3 text-sm font-semibold text-[#552B73]">
                  {t(DOC_DESK_UI.mandatoryGroupLabel)}
                </h4>
                <div className="space-y-2.5">
                  {mandatoryItems.map((item) => {
                    const checked = Boolean(checkedIds[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => handleToggleItem(item.id)}
                        className={`flex min-h-[54px] w-full items-start gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-colors duration-150 ${
                          checked
                            ? 'border-[#552B73] bg-[#F2E9FB] text-[#2A1437]'
                            : 'border-[#E6DAF3] bg-[#FAF7F2] text-[#2A1437] hover:border-[#C4ACE2] hover:bg-[#F6F0FC]'
                        }`}
                      >
                        <span className="mt-0.5 shrink-0 text-[#3E1C56]">
                          {checked ? (
                            <CheckSquare className="h-5 w-5" aria-hidden="true" />
                          ) : (
                            <Square className="h-5 w-5 text-[#956EC7]" aria-hidden="true" />
                          )}
                        </span>
                        <span className="flex-1">
                          <span
                            className={`block text-base font-medium leading-snug ${
                              checked ? 'line-through opacity-75' : ''
                            }`}
                          >
                            {t(item.label)}
                          </span>
                          {item.note && (
                            <span className="mt-1 block text-xs leading-relaxed text-[#6B547A]">
                              {t(item.note)}
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Any-One Supporting Proofs Group */}
            {anyOneItems.length > 0 && (
              <div>
                <h4 className="mb-3 text-sm font-semibold text-[#552B73]">
                  {t(DOC_DESK_UI.anyOneGroupLabel)}
                </h4>
                <div className="space-y-2.5">
                  {anyOneItems.map((item) => {
                    const checked = Boolean(checkedIds[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => handleToggleItem(item.id)}
                        className={`flex min-h-[54px] w-full items-start gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-colors duration-150 ${
                          checked
                            ? 'border-[#552B73] bg-[#F2E9FB] text-[#2A1437]'
                            : 'border-[#E6DAF3] bg-[#FAF7F2] text-[#2A1437] hover:border-[#C4ACE2] hover:bg-[#F6F0FC]'
                        }`}
                      >
                        <span className="mt-0.5 shrink-0 text-[#3E1C56]">
                          {checked ? (
                            <CheckSquare className="h-5 w-5" aria-hidden="true" />
                          ) : (
                            <Square className="h-5 w-5 text-[#956EC7]" aria-hidden="true" />
                          )}
                        </span>
                        <span className="flex-1">
                          <span
                            className={`block text-base font-medium leading-snug ${
                              checked ? 'line-through opacity-75' : ''
                            }`}
                          >
                            {t(item.label)}
                          </span>
                          {item.note && (
                            <span className="mt-1 block text-xs leading-relaxed text-[#6B547A]">
                              {t(item.note)}
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Procedure, Eligibility Conditions, Official Links */}
          <div className="space-y-6 lg:col-span-5">
            {/* Step-by-Step Procedure */}
            <div className="rounded-3xl border border-[#DECFF0] bg-[#FDFBF8] p-6 shadow-sm sm:p-7">
              <h3 className="mb-4 text-lg font-bold text-[#2A1437]">
                {t(DOC_DESK_UI.procedureHeading)}
              </h3>
              <ol className="space-y-4">
                {activeGuide.steps.map((step, index) => (
                  <li key={index} className="flex items-start gap-3.5">
                    <span className="tabular-nums mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3E1C56] text-xs font-bold text-[#FDFBF8]">
                      {index + 1}
                    </span>
                    <span className="text-base leading-relaxed text-[#3E1C56]">{t(step)}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Eligibility & Conditions */}
            <div className="rounded-3xl border border-[#DECFF0] bg-[#FDFBF8] p-6 shadow-sm sm:p-7">
              <h3 className="mb-4 text-lg font-bold text-[#2A1437]">
                {t(DOC_DESK_UI.eligibilityHeading)}
              </h3>
              <ul className="space-y-3">
                {activeGuide.eligibilityConditions.map((condition, index) => (
                  <li key={index} className="flex items-start gap-3 text-base text-[#523A61]">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F0E8FA] text-[#552B73]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="leading-relaxed">{t(condition)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Official Portals */}
            <div className="rounded-3xl border border-[#DECFF0] bg-[#FDFBF8] p-6 shadow-sm sm:p-7">
              <h3 className="mb-4 text-lg font-bold text-[#2A1437]">
                {t(DOC_DESK_UI.officialLinksHeading)}
              </h3>
              <div className="space-y-3">
                {activeGuide.officialLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-[#D4C2EA] bg-[#F7F2FC] px-4 py-3 text-base font-semibold text-[#3E1C56] transition-colors hover:bg-[#EAE0F7]"
                  >
                    <span className="leading-snug">{t(link.label)}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
              <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-[#6B547A]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#956EC7]" aria-hidden="true" />
                <span>{t(DOC_DESK_UI.disclaimer)}</span>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
