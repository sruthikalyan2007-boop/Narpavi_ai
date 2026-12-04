import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  Info,
  RotateCcw,
  Search,
  Sprout,
  Users,
  Volume2,
} from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { useLanguage } from '../context/LanguageContext';
import { useVoice } from '../context/VoiceContext';
import {
  DOMAIN_LABELS,
  ELIGIBILITY_QUESTIONS,
  EligibilityAnswers,
  GOVERNMENT_SCHEMES,
  GovernmentScheme,
  SCHEME_UI,
  SchemeDomain,
} from '../data/schemesData';
import { APP_TEXT } from '../data/translations';
import { evaluateEligibility } from '../services/eligibilityEngine';

interface SchemeEligibilityPageProps {
  onBack: () => void;
}

type ActiveTab = 'browse' | 'checker';

const DOMAIN_ORDER: Array<SchemeDomain | 'all'> = [
  'all',
  'women',
  'agriculture',
  'employment',
  'education',
  'health',
];

const DOMAIN_ICONS: Record<SchemeDomain, React.ComponentType<{ className?: string }>> = {
  women: Users,
  agriculture: Sprout,
  employment: Briefcase,
  education: GraduationCap,
  health: HeartPulse,
};

const INITIAL_ANSWERS: EligibilityAnswers = {
  ageGroup: '',
  residence: '',
  annualIncome: '',
  rationCard: '',
  occupation: '',
  educationStatus: '',
  familyStage: '',
  householdFlags: [],
};

export const SchemeEligibilityPage: React.FC<SchemeEligibilityPageProps> = ({ onBack }) => {
  const { language, t } = useLanguage();
  const { speak, stop, isMuted } = useVoice();

  const [activeTab, setActiveTab] = useState<ActiveTab>('browse');

  // Part 1: Browse Schemes state
  const [selectedDomain, setSelectedDomain] = useState<SchemeDomain | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSchemeIds, setExpandedSchemeIds] = useState<Record<string, boolean>>({});

  // Part 2: 8-Question Eligibility Checker state
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<EligibilityAnswers>(INITIAL_ANSWERS);
  const [showResults, setShowResults] = useState<boolean>(false);

  const filteredSchemes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return GOVERNMENT_SCHEMES.filter((scheme) => {
      const domainMatch = selectedDomain === 'all' || scheme.domain === selectedDomain;
      if (!domainMatch) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        scheme.name.en.toLowerCase().includes(query) ||
        scheme.name.ta.toLowerCase().includes(query) ||
        scheme.shortBenefit.en.toLowerCase().includes(query) ||
        scheme.shortBenefit.ta.toLowerCase().includes(query) ||
        scheme.summary.en.toLowerCase().includes(query) ||
        scheme.summary.ta.toLowerCase().includes(query)
      );
    });
  }, [selectedDomain, searchQuery]);

  const domainCounts = useMemo(() => {
    const counts: Record<SchemeDomain | 'all', number> = {
      all: GOVERNMENT_SCHEMES.length,
      women: 0,
      agriculture: 0,
      employment: 0,
      education: 0,
      health: 0,
    };
    GOVERNMENT_SCHEMES.forEach((scheme) => {
      counts[scheme.domain] += 1;
    });
    return counts;
  }, []);

  const matchedResults = useMemo(() => {
    if (!showResults) {
      return [];
    }
    return evaluateEligibility(answers);
  }, [answers, showResults]);

  const currentQuestion = ELIGIBILITY_QUESTIONS[currentStep];

  const isCurrentQuestionAnswered = useMemo(() => {
    if (!currentQuestion) {
      return false;
    }
    if (currentQuestion.multiSelect) {
      return answers.householdFlags.length > 0;
    }
    return Boolean(answers[currentQuestion.id]);
  }, [answers, currentQuestion]);

  const handleToggleExpand = (schemeId: string) => {
    setExpandedSchemeIds((prev) => ({
      ...prev,
      [schemeId]: !prev[schemeId],
    }));
  };

  const handleListenScheme = (scheme: GovernmentScheme) => {
    speak(`${scheme.name[language]}. ${scheme.shortBenefit[language]}. ${scheme.summary[language]}`);
  };

  const handleListenPage = () => {
    if (activeTab === 'browse') {
      speak(`${SCHEME_UI.pageTitle[language]}. ${SCHEME_UI.pageSubtitle[language]}`);
      return;
    }
    if (showResults) {
      handleListenResults();
      return;
    }
    handleListenQuestion();
  };

  const handleListenQuestion = () => {
    if (!currentQuestion) {
      return;
    }
    const prefix = `${SCHEME_UI.questionProgressPrefix[language]} ${currentQuestion.number}. `;
    speak(`${prefix}${currentQuestion.question[language]}. ${currentQuestion.helperText[language]}`);
  };

  const handleListenResults = () => {
    if (matchedResults.length === 0) {
      speak(`${SCHEME_UI.noMatchesTitle[language]}. ${SCHEME_UI.noMatchesDesc[language]}`);
      return;
    }
    const names = matchedResults.map((r, i) => `${i + 1}. ${r.scheme.name[language]}`).join('. ');
    speak(`${SCHEME_UI.resultsTitle[language]}. ${names}`);
  };

  const handleSwitchTab = (tab: ActiveTab) => {
    stop();
    setActiveTab(tab);
    if (tab === 'checker' && !showResults && currentQuestion) {
      speak(`${SCHEME_UI.tabChecker[language]}. ${currentQuestion.question[language]}`);
    } else if (tab === 'browse') {
      speak(SCHEME_UI.tabBrowse[language]);
    }
  };

  const handleSelectSingleOption = (questionId: keyof EligibilityAnswers, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleToggleMultiFlag = (value: string) => {
    setAnswers((prev) => {
      if (value === 'none-of-above') {
        return {
          ...prev,
          householdFlags: prev.householdFlags.includes('none-of-above') ? [] : ['none-of-above'],
        };
      }
      const withoutNone = prev.householdFlags.filter((item) => item !== 'none-of-above');
      const exists = withoutNone.includes(value);
      return {
        ...prev,
        householdFlags: exists
          ? withoutNone.filter((item) => item !== value)
          : [...withoutNone, value],
      };
    });
  };

  const handleNextQuestion = () => {
    if (currentStep < ELIGIBILITY_QUESTIONS.length - 1) {
      const nextIndex = currentStep + 1;
      setCurrentStep(nextIndex);
      const nextQ = ELIGIBILITY_QUESTIONS[nextIndex];
      speak(`${SCHEME_UI.questionProgressPrefix[language]} ${nextQ.number}. ${nextQ.question[language]}`);
    } else {
      setShowResults(true);
      const evaluated = evaluateEligibility(answers);
      if (evaluated.length > 0) {
        const names = evaluated.map((r, idx) => `${idx + 1}. ${r.scheme.name[language]}`).join('. ');
        speak(`${SCHEME_UI.resultsTitle[language]}. ${names}`);
      } else {
        speak(SCHEME_UI.noMatchesTitle[language]);
      }
    }
  };

  const handlePrevQuestion = () => {
    if (currentStep > 0) {
      const prevIndex = currentStep - 1;
      setCurrentStep(prevIndex);
      const prevQ = ELIGIBILITY_QUESTIONS[prevIndex];
      speak(`${SCHEME_UI.questionProgressPrefix[language]} ${prevQ.number}. ${prevQ.question[language]}`);
    }
  };

  const handleResetChecker = () => {
    stop();
    setAnswers(INITIAL_ANSWERS);
    setCurrentStep(0);
    setShowResults(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2A1437]">
      <AppHeader onBrandClick={onBack} onListenPage={handleListenPage} />

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        {/* Top Navigation Row */}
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
            onClick={handleListenPage}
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

        {/* Page Title & Mode Switcher (Two Parts: Display Schemes + Find Eligibility) */}
        <section className="mb-8 border-b border-[#E5D8F3] pb-7">
          <p className="mb-1.5 text-sm font-medium text-[#6B3B8C]">
            02
            <span className="mx-2 text-[#B494DB]" aria-hidden="true">
              ·
            </span>
            {t(APP_TEXT.brandName)}
          </p>
          <h1 className="font-display-bilingual mb-2.5 text-3xl font-bold tracking-tight text-[#2A1437] [text-wrap:balance] sm:text-4xl">
            {t(SCHEME_UI.pageTitle)}
          </h1>
          <p className="mb-6 max-w-3xl text-base leading-relaxed text-[#523A61] sm:text-lg">
            {t(SCHEME_UI.pageSubtitle)}
          </p>

          {/* Two Primary Part Tabs */}
          <div
            role="tablist"
            aria-label={t(SCHEME_UI.pageTitle)}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'browse'}
              onClick={() => handleSwitchTab('browse')}
              className={`flex min-h-[58px] items-center justify-center gap-3 rounded-2xl border px-5 py-3.5 text-base font-semibold transition-all duration-150 ${
                activeTab === 'browse'
                  ? 'border-[#3E1C56] bg-[#3E1C56] text-[#FDFBF8] shadow-md shadow-[#2A1437]/15'
                  : 'border-[#D8C7EC] bg-[#FDFBF8] text-[#3E1C56] hover:bg-[#F3ECFA]'
              }`}
            >
              <ClipboardList className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t(SCHEME_UI.tabBrowse)}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'checker'}
              onClick={() => handleSwitchTab('checker')}
              className={`flex min-h-[58px] items-center justify-center gap-3 rounded-2xl border px-5 py-3.5 text-base font-semibold transition-all duration-150 ${
                activeTab === 'checker'
                  ? 'border-[#3E1C56] bg-[#3E1C56] text-[#FDFBF8] shadow-md shadow-[#2A1437]/15'
                  : 'border-[#D8C7EC] bg-[#FDFBF8] text-[#3E1C56] hover:bg-[#F3ECFA]'
              }`}
            >
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t(SCHEME_UI.tabChecker)}</span>
            </button>
          </div>
        </section>

        {/* ================= PART 1: EXPLORE SCHEMES BY DOMAIN ================= */}
        {activeTab === 'browse' && (
          <section aria-label={t(SCHEME_UI.tabBrowse)}>
            {/* Domain Filter Bar + Search */}
            <div className="mb-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {DOMAIN_ORDER.map((domain) => {
                  const isActive = selectedDomain === domain;
                  const Icon = domain === 'all' ? null : DOMAIN_ICONS[domain];
                  return (
                    <button
                      key={domain}
                      type="button"
                      onClick={() => setSelectedDomain(domain)}
                      aria-pressed={isActive}
                      className={`inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                        isActive
                          ? 'border-[#3E1C56] bg-[#3E1C56] text-[#FDFBF8]'
                          : 'border-[#D8C7EC] bg-[#FDFBF8] text-[#3E1C56] hover:bg-[#F3ECFA]'
                      }`}
                    >
                      {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
                      <span>{t(DOMAIN_LABELS[domain])}</span>
                      <span
                        className={`tabular-nums text-xs ${
                          isActive ? 'text-[#E7DBF5]' : 'text-[#7C6291]'
                        }`}
                      >
                        ({domainCounts[domain]})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative max-w-xl">
                <Search
                  className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#7C6291]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t(SCHEME_UI.searchPlaceholder)}
                  className="min-h-[52px] w-full rounded-xl border border-[#D4C2EA] bg-[#FDFBF8] py-3 pr-4 pl-12 text-base text-[#2A1437] placeholder:text-[#8E7A9E] focus:border-[#552B73] focus:outline-none"
                />
              </div>
            </div>

            {/* Schemes Grid */}
            {filteredSchemes.length === 0 ? (
              <div className="rounded-2xl border border-[#DECFF0] bg-[#FDFBF8] p-8 text-center text-base text-[#523A61]">
                {t(SCHEME_UI.noSearchResults)}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {filteredSchemes.map((scheme) => {
                  const Icon = DOMAIN_ICONS[scheme.domain];
                  const isExpanded = Boolean(expandedSchemeIds[scheme.id]);
                  return (
                    <article
                      key={scheme.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#DECFF0] bg-[#FDFBF8] p-6 shadow-sm sm:p-7"
                    >
                      <div>
                        {/* Clean unboxed domain + level metadata row */}
                        <div className="mb-4 flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0E8FA] text-[#3E1C56]">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <div className="text-xs font-medium text-[#6B3B8C] sm:text-sm">
                              <span>{t(DOMAIN_LABELS[scheme.domain])}</span>
                              <span className="mx-1.5 text-[#B494DB]" aria-hidden="true">
                                ·
                              </span>
                              <span>{t(scheme.level)}</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleListenScheme(scheme)}
                            disabled={isMuted}
                            aria-label={`${t(APP_TEXT.voiceControls.listenShort)}: ${t(scheme.name)}`}
                            className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors ${
                              isMuted
                                ? 'cursor-not-allowed border-[#EAE0F4] bg-[#F8F5FC] text-[#9A88A8]'
                                : 'border-[#D8C7EC] bg-[#F6F0FC] text-[#3E1C56] hover:bg-[#EADDF8]'
                            }`}
                          >
                            <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{t(APP_TEXT.voiceControls.listenShort)}</span>
                          </button>
                        </div>

                        <h2 className="font-display-bilingual mb-2.5 text-xl font-bold leading-snug text-[#2A1437] sm:text-2xl">
                          {t(scheme.name)}
                        </h2>

                        <div className="mb-3 rounded-xl bg-[#F6F0FC] px-4 py-3">
                          <div className="mb-0.5 text-xs font-semibold text-[#6B3B8C]">
                            {t(SCHEME_UI.keyBenefitLabel)}
                          </div>
                          <p className="text-sm font-semibold leading-relaxed text-[#2A1437] sm:text-base">
                            {t(scheme.shortBenefit)}
                          </p>
                        </div>

                        <p className="mb-5 text-sm leading-relaxed text-[#523A61] sm:text-base">
                          {t(scheme.summary)}
                        </p>

                        {/* Expandable Full Eligibility & Documents */}
                        {isExpanded && (
                          <div className="mb-5 space-y-5 border-t border-[#EAE0F4] pt-5">
                            <div>
                              <h3 className="mb-2.5 text-sm font-bold text-[#2A1437]">
                                {t(SCHEME_UI.eligibilityLabel)}
                              </h3>
                              <ul className="space-y-2">
                                {scheme.eligibilityCriteria.map((rule, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3E1C56]"
                                  >
                                    <Check
                                      className="mt-1 h-4 w-4 shrink-0 text-[#6B3B8C]"
                                      aria-hidden="true"
                                    />
                                    <span>{t(rule)}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h3 className="mb-2 text-sm font-bold text-[#2A1437]">
                                {t(SCHEME_UI.documentsLabel)}
                              </h3>
                              <ul className="space-y-1.5 text-sm text-[#523A61]">
                                {scheme.requiredDocuments.map((doc, idx) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <span className="text-[#956EC7]" aria-hidden="true">
                                      ·
                                    </span>
                                    <span>{t(doc)}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <p className="text-xs leading-relaxed text-[#6B547A]">
                              {t(scheme.verificationNote)}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Footer Action Row */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFE6F7] pt-4">
                        <button
                          type="button"
                          onClick={() => handleToggleExpand(scheme.id)}
                          className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#D4C2EA] bg-[#FDFBF8] px-4 py-2 text-sm font-semibold text-[#3E1C56] transition-colors hover:bg-[#F3ECFA]"
                        >
                          <span>
                            {isExpanded ? t(SCHEME_UI.hideDetails) : t(SCHEME_UI.viewDetails)}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                          )}
                        </button>

                        <div className="flex flex-wrap items-center gap-2">
                          {scheme.officialLinks.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#3E1C56] px-3.5 py-2 text-sm font-semibold text-[#FDFBF8] transition-colors hover:bg-[#552B73]"
                            >
                              <span>{t(link.label)}</span>
                              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Official Source Attribution Footer */}
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#E5D8F3] bg-[#FDFBF8] p-5 text-sm text-[#523A61]">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#6B3B8C]" aria-hidden="true" />
              <div className="space-y-2">
                <p className="leading-relaxed">{t(SCHEME_UI.sourceNotice)}</p>
                <div className="flex flex-wrap gap-4 text-sm font-semibold text-[#3E1C56]">
                  <a
                    href="https://www.myscheme.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline decoration-[#B494DB] underline-offset-4 hover:text-[#6B3B8C]"
                  >
                    <span>myscheme.gov.in</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.india.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline decoration-[#B494DB] underline-offset-4 hover:text-[#6B3B8C]"
                  >
                    <span>india.gov.in</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= PART 2: 8-QUESTION ELIGIBILITY CHECKER ================= */}
        {activeTab === 'checker' && !showResults && currentQuestion && (
          <section className="mx-auto max-w-3xl" aria-label={t(SCHEME_UI.tabChecker)}>
            {/* Step Progress Bar */}
            <div className="mb-6">
              <div className="mb-2 flex items-center justify-between text-sm font-semibold text-[#552B73]">
                <span className="tabular-nums">
                  {t(SCHEME_UI.questionProgressPrefix)} {currentQuestion.number}{' '}
                  {t(SCHEME_UI.questionOf)} {ELIGIBILITY_QUESTIONS.length}
                </span>
                <span className="tabular-nums">
                  {Math.round((currentQuestion.number / ELIGIBILITY_QUESTIONS.length) * 100)}%
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E5D7F7]">
                <div
                  className="h-full rounded-full bg-[#3E1C56] transition-all duration-300"
                  style={{
                    width: `${(currentQuestion.number / ELIGIBILITY_QUESTIONS.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Question Card */}
            <div className="rounded-3xl border border-[#DECFF0] bg-[#FDFBF8] p-6 shadow-sm sm:p-10">
              <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-xl">
                  <h2 className="font-display-bilingual mb-2 text-2xl font-bold leading-snug text-[#2A1437] sm:text-3xl">
                    {currentQuestion.number}. {t(currentQuestion.question)}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#6B547A] sm:text-base">
                    {t(currentQuestion.helperText)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleListenQuestion}
                  disabled={isMuted}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                    isMuted
                      ? 'cursor-not-allowed border-[#EAE0F4] bg-[#F8F5FC] text-[#9A88A8]'
                      : 'border-[#D4C2EA] bg-[#F6F0FC] text-[#3E1C56] hover:bg-[#EADDF8]'
                  }`}
                >
                  <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t(SCHEME_UI.listenQuestion)}</span>
                </button>
              </div>

              {/* Large Kiosk Answer Options */}
              <div className="space-y-3">
                {currentQuestion.options.map((option) => {
                  const isSelected = currentQuestion.multiSelect
                    ? answers.householdFlags.includes(option.value)
                    : answers[currentQuestion.id] === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        currentQuestion.multiSelect
                          ? handleToggleMultiFlag(option.value)
                          : handleSelectSingleOption(currentQuestion.id, option.value)
                      }
                      className={`flex min-h-[60px] w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left text-base font-semibold transition-all duration-150 ${
                        isSelected
                          ? 'border-[#3E1C56] bg-[#EFE5FA] text-[#2A1437] shadow-sm'
                          : 'border-[#E2D4F3] bg-[#FAF7F2] text-[#3E1C56] hover:border-[#B494DB] hover:bg-[#F6F0FC]'
                      }`}
                    >
                      <span className="leading-snug">{t(option.label)}</span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                          isSelected
                            ? 'border-[#3E1C56] bg-[#3E1C56] text-[#FDFBF8]'
                            : 'border-[#B494DB] bg-[#FDFBF8]'
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Navigation Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE0F4] pt-6">
                <button
                  type="button"
                  onClick={handlePrevQuestion}
                  disabled={currentStep === 0}
                  className={`inline-flex min-h-[50px] items-center gap-2 whitespace-nowrap rounded-xl border px-5 py-2.5 text-base font-semibold transition-colors ${
                    currentStep === 0
                      ? 'cursor-not-allowed border-[#ECE4F5] bg-[#F8F5FC] text-[#A998B8]'
                      : 'border-[#D4C2EA] bg-[#FDFBF8] text-[#3E1C56] hover:bg-[#F3ECFA]'
                  }`}
                >
                  <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{t(SCHEME_UI.prevQuestion)}</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextQuestion}
                  disabled={!isCurrentQuestionAnswered}
                  className={`inline-flex min-h-[52px] items-center gap-2.5 whitespace-nowrap rounded-xl px-6 py-3 text-base font-semibold transition-colors ${
                    isCurrentQuestionAnswered
                      ? 'bg-[#3E1C56] text-[#FDFBF8] shadow-sm hover:bg-[#552B73]'
                      : 'cursor-not-allowed bg-[#D8C7EC] text-[#7D6692]'
                  }`}
                >
                  <span>
                    {currentStep === ELIGIBILITY_QUESTIONS.length - 1
                      ? t(SCHEME_UI.seeResults)
                      : t(SCHEME_UI.nextQuestion)}
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ================= PART 2 RESULTS VIEW ================= */}
        {activeTab === 'checker' && showResults && (
          <section aria-label={t(SCHEME_UI.resultsTitle)}>
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4 rounded-3xl border border-[#DECFF0] bg-[#FDFBF8] p-6 shadow-sm sm:p-8">
              <div className="max-w-2xl">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#6B3B8C]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">
                    {matchedResults.length} / {GOVERNMENT_SCHEMES.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{t(SCHEME_UI.potentiallyEligibleLabel)}</span>
                </div>
                <h2 className="font-display-bilingual mb-2 text-2xl font-bold text-[#2A1437] sm:text-3xl">
                  {t(SCHEME_UI.resultsTitle)}
                </h2>
                <p className="text-base leading-relaxed text-[#523A61]">
                  {t(SCHEME_UI.resultsSubtitle)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleListenResults}
                  disabled={isMuted}
                  className={`inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                    isMuted
                      ? 'cursor-not-allowed border-[#E5DAF1] bg-[#F7F3FB] text-[#9A88A8]'
                      : 'border-[#C9B3E4] bg-[#F3ECFA] text-[#3E1C56] hover:bg-[#E7DBF5]'
                  }`}
                >
                  <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t(SCHEME_UI.listenResults)}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowResults(false);
                    setCurrentStep(0);
                  }}
                  className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#D4C2EA] bg-[#FDFBF8] px-4 py-2 text-sm font-semibold text-[#3E1C56] hover:bg-[#F3ECFA]"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t(SCHEME_UI.editAnswers)}</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetChecker}
                  className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#D4C2EA] bg-[#FDFBF8] px-4 py-2 text-sm font-semibold text-[#552B73] hover:bg-[#F3ECFA]"
                >
                  <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t(SCHEME_UI.startOver)}</span>
                </button>
              </div>
            </div>

            {matchedResults.length === 0 ? (
              <div className="rounded-3xl border border-[#DECFF0] bg-[#FDFBF8] p-8 text-center">
                <h3 className="mb-2 text-xl font-bold text-[#2A1437]">
                  {t(SCHEME_UI.noMatchesTitle)}
                </h3>
                <p className="mx-auto mb-6 max-w-xl text-base text-[#523A61]">
                  {t(SCHEME_UI.noMatchesDesc)}
                </p>
                <a
                  href="https://www.myscheme.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-[#3E1C56] px-6 py-3 text-base font-semibold text-[#FDFBF8] hover:bg-[#552B73]"
                >
                  <span>myscheme.gov.in</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {matchedResults.map(({ scheme, reasons }) => {
                  const Icon = DOMAIN_ICONS[scheme.domain];
                  return (
                    <article
                      key={scheme.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#C9B3E4] bg-[#FDFBF8] p-6 shadow-sm sm:p-7"
                    >
                      <div>
                        <div className="mb-4 flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3E1C56] text-[#FDFBF8]">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <div className="text-xs font-medium text-[#6B3B8C] sm:text-sm">
                              <span>{t(DOMAIN_LABELS[scheme.domain])}</span>
                              <span className="mx-1.5 text-[#B494DB]" aria-hidden="true">
                                ·
                              </span>
                              <span>{t(scheme.level)}</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleListenScheme(scheme)}
                            disabled={isMuted}
                            className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-1.5 text-sm font-medium ${
                              isMuted
                                ? 'cursor-not-allowed border-[#EAE0F4] bg-[#F8F5FC] text-[#9A88A8]'
                                : 'border-[#D8C7EC] bg-[#F6F0FC] text-[#3E1C56] hover:bg-[#EADDF8]'
                            }`}
                          >
                            <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{t(APP_TEXT.voiceControls.listenShort)}</span>
                          </button>
                        </div>

                        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#2E5E3E]">
                          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{t(SCHEME_UI.potentiallyEligibleLabel)}</span>
                        </div>

                        <h3 className="font-display-bilingual mb-3 text-xl font-bold leading-snug text-[#2A1437] sm:text-2xl">
                          {t(scheme.name)}
                        </h3>

                        <div className="mb-4 rounded-xl bg-[#F6F0FC] px-4 py-3">
                          <div className="mb-0.5 text-xs font-semibold text-[#6B3B8C]">
                            {t(SCHEME_UI.keyBenefitLabel)}
                          </div>
                          <p className="text-sm font-semibold leading-relaxed text-[#2A1437] sm:text-base">
                            {t(scheme.shortBenefit)}
                          </p>
                        </div>

                        {/* Exact Reasons Why */}
                        <div className="mb-4">
                          <h4 className="mb-2 text-sm font-bold text-[#2A1437]">
                            {t(SCHEME_UI.whyEligibleHeading)}
                          </h4>
                          <ul className="space-y-2">
                            {reasons.map((reason, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3E1C56]"
                              >
                                <Check
                                  className="mt-1 h-4 w-4 shrink-0 text-[#2E5E3E]"
                                  aria-hidden="true"
                                />
                                <span>{t(reason)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Required Documents Summary */}
                        <div className="mb-4 border-t border-[#EFE6F7] pt-3.5">
                          <h4 className="mb-1.5 text-xs font-bold text-[#6B3B8C]">
                            {t(SCHEME_UI.documentsLabel)}
                          </h4>
                          <p className="text-sm leading-relaxed text-[#523A61]">
                            {scheme.requiredDocuments.map((d) => t(d)).join(' · ')}
                          </p>
                        </div>

                        <p className="mb-5 text-xs leading-relaxed text-[#6B547A]">
                          {t(scheme.verificationNote)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 border-t border-[#EFE6F7] pt-4">
                        {scheme.officialLinks.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#3E1C56] px-4 py-2 text-sm font-semibold text-[#FDFBF8] transition-colors hover:bg-[#552B73]"
                          >
                            <span>{t(link.label)}</span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#E5D8F3] bg-[#FDFBF8] p-5 text-sm text-[#523A61]">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#6B3B8C]" aria-hidden="true" />
              <p className="leading-relaxed">{t(SCHEME_UI.sourceNotice)}</p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
