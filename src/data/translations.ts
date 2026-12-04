import { BilingualText, ModuleConfig } from '../types/app';

export const APP_TEXT = {
  brandName: {
    ta: 'நற்பவி',
    en: 'Narpavi',
  } as BilingualText,
  tagline: {
    ta: 'பெண்கள் நட்பு மின்னணு ஊராட்சி',
    en: 'Women-Friendly Digital Panchayat',
  } as BilingualText,
  startButton: {
    ta: 'தொடங்குக',
    en: 'START',
  } as BilingualText,
  languageLabel: {
    ta: 'மொழி தேர்வு',
    en: 'Select Language',
  } as BilingualText,
  welcomeVoicePrompt: {
    ta: 'வணக்கம். நற்பவி, பெண்கள் நட்பு மின்னணு ஊராட்சிக்கு உங்களை வரவேற்கிறோம். தமிழ் அல்லது ஆங்கிலம் மொழியைத் தேர்ந்தெடுத்து, தொடங்குக பொத்தானை அழுத்தவும்.',
    en: 'Welcome to Narpavi, the Women-Friendly Digital Panchayat. Select Tamil or English, then press the Start button to begin.',
  } as BilingualText,
  languageChangedVoice: {
    ta: 'தமிழ் மொழி தேர்ந்தெடுக்கப்பட்டது. தொடர, தொடங்குக பொத்தானை அழுத்தவும்.',
    en: 'English language selected. Press Start to continue.',
  } as BilingualText,
  languageChangedDashboardVoice: {
    ta: 'தமிழ் மொழிக்கு மாற்றப்பட்டது.',
    en: 'Switched to English.',
  } as BilingualText,
  dashboardTitle: {
    ta: 'சேவைகள் முகப்பு',
    en: 'Public Services Dashboard',
  } as BilingualText,
  dashboardSubtitle: {
    ta: 'உங்களுக்குத் தேவையான சேவையை கீழே உள்ள நான்கு பிரிவுகளில் இருந்து தேர்ந்தெடுக்கவும்.',
    en: 'Select any of the four services below to begin. Tap Listen on any card to hear instructions aloud.',
  } as BilingualText,
  dashboardVoiceIntro: {
    ta: 'நற்பவி சேவைகள் முகப்பிற்கு வரவேற்கிறோம். நான்கு சேவைகள் உள்ளன. ஒன்று, ஆவண உதவி மையம். இரண்டு, அரசு திட்ட தகுதி சரிபார்ப்பு. மூன்று, பெண்கள் குறைதீர்ப்பு மற்றும் ஆதரவு. நான்கு, பெண்கள் குரல். தேவையான சேவையைத் தொட்டுத் திறக்கவும்.',
    en: 'Welcome to the Narpavi Public Services Dashboard. Four services are available: One, Document Help Desk. Two, Government Scheme Eligibility Checker. Three, Women’s Grievance and Support. Four, Women Voice. Select any service to open it.',
  } as BilingualText,
  navHome: {
    ta: 'முகப்பு',
    en: 'Dashboard',
  } as BilingualText,
  navWelcome: {
    ta: 'வரவேற்புத் திரை',
    en: 'Welcome Screen',
  } as BilingualText,
  backToDashboard: {
    ta: 'முகப்பிற்குத் திரும்புக',
    en: 'Back to Dashboard',
  } as BilingualText,
  voiceControls: {
    listen: {
      ta: 'குரல் வழிகாட்டி',
      en: 'Read Aloud',
    } as BilingualText,
    listenShort: {
      ta: 'கேளுங்கள்',
      en: 'Listen',
    } as BilingualText,
    mute: {
      ta: 'ஒலி முடக்கு',
      en: 'Mute',
    } as BilingualText,
    unmute: {
      ta: 'ஒலி இயக்கு',
      en: 'Unmute',
    } as BilingualText,
    stop: {
      ta: 'நிறுத்து',
      en: 'Stop',
    } as BilingualText,
    speakingLabel: {
      ta: 'குரல் ஒலிக்கிறது',
      en: 'Speaking',
    } as BilingualText,
    mutedLabel: {
      ta: 'குரல் முடக்கப்பட்டது',
      en: 'Voice Muted',
    } as BilingualText,
    unsupported: {
      ta: 'இந்த உலாவியில் குரல் வழிகாட்டி ஆதரவு இல்லை.',
      en: 'Voice playback is not supported in this browser.',
    } as BilingualText,
  },
  phasePreview: {
    phaseLabel: {
      ta: 'அடுத்த கட்டத்தில் செயல்படுத்தப்படும்',
      en: 'Scheduled for upcoming build phase',
    } as BilingualText,
    phaseNumberPrefix: {
      ta: 'கட்டம்',
      en: 'Phase',
    } as BilingualText,
    plannedFeaturesHeading: {
      ta: 'இந்தப் பிரிவில் வழங்கப்படும் சேவைகள்',
      en: 'Services included in this module',
    } as BilingualText,
    phaseNote: {
      ta: 'கட்டம் 1-இல் வரவேற்புத் திரை, தமிழ் மற்றும் ஆங்கில மொழி மாற்றம், குரல் வழிகாட்டி, மற்றும் நான்கு சேவைகளுக்கான முகப்பு அமைக்கப்பட்டுள்ளது.',
      en: 'Phase 1 establishes the welcome screen, bilingual Tamil and English support, voice guidance controls, and the four-module dashboard architecture.',
    } as BilingualText,
    voicePreviewSuffix: {
      ta: 'முகப்பிற்குத் திரும்ப கீழே உள்ள பொத்தானை அழுத்தவும்.',
      en: 'Press the Back to Dashboard button below to return to the four services.',
    } as BilingualText,
  },
};

export const MODULES: ModuleConfig[] = [
  {
    id: 'document-help-desk',
    number: '01',
    phaseNumber: 2,
    title: {
      ta: 'ஆவண உதவி மையம்',
      en: 'Document Help Desk',
    },
    summary: {
      ta: 'அரசு சான்றிதழ்கள் மற்றும் சேவைகளுக்குத் தேவையான ஆவணங்கள், தகுதி விதிகள், விண்ணப்பிக்கும் முறை மற்றும் அதிகாரப்பூர்வ இணையதள இணைப்புகளை எளிமையாக அறியுங்கள்.',
      en: 'Check required documents, eligibility conditions, step-by-step application procedures, and verified official portal links for government certificates and services.',
    },
    voiceDescription: {
      ta: 'சேவை ஒன்று: ஆவண உதவி மையம். அரசு ஆவணங்கள் மற்றும் சான்றிதழ்களுக்குத் தேவையான சான்றுகள், தகுதிகள் மற்றும் விண்ணப்பிக்கும் வழிமுறைகளை இங்கே அறியலாம்.',
      en: 'Module one: Document Help Desk. View verified required documents, eligibility rules, application steps, and official links for government services.',
    },
    actionLabel: {
      ta: 'ஆவண உதவியைத் திறக்க',
      en: 'Open Document Desk',
    },
    upcomingCapabilities: [
      {
        ta: 'அரசு ஆவணம் அல்லது சேவையைத் தேர்ந்தெடுத்தல்',
        en: 'Select a government document or citizen service',
      },
      {
        ta: 'தேவையான ஆவணங்கள் மற்றும் தகுதி நிபந்தனைகள்',
        en: 'Verified required documents and eligibility conditions',
      },
      {
        ta: 'எளிய தமிழ் மற்றும் ஆங்கில விண்ணப்ப வழிமுறைகள்',
        en: 'Step-by-step application procedure in Tamil and English',
      },
      {
        ta: 'அதிகாரப்பூர்வ தமிழ்நாடு அரசு இணையதள இணைப்புகள்',
        en: 'Direct official Tamil Nadu government portal links',
      },
    ],
  },
  {
    id: 'scheme-eligibility',
    number: '02',
    phaseNumber: 3,
    title: {
      ta: 'அரசு திட்ட தகுதி சரிபார்ப்பு',
      en: 'Government Scheme Eligibility Checker',
    },
    summary: {
      ta: 'உங்கள் குடும்ப நிலை மற்றும் தேவைகள் குறித்த எளிய கேள்விகளுக்கு பதிலளித்து, நீங்கள் தகுதி பெறக்கூடிய அரசு நலத்திட்டங்களை அறியுங்கள்.',
      en: 'Answer simple questions about your household and circumstances to see government welfare schemes you may be eligible for, with clear explanations.',
    },
    voiceDescription: {
      ta: 'சேவை இரண்டு: அரசு திட்ட தகுதி சரிபார்ப்பு. எளிய கேள்விகளுக்குப் பதிலளித்து, உங்களுக்குப் பொருந்தும் அரசு நலத்திட்டங்களையும் அதற்கான காரணங்களையும் அறியலாம்.',
      en: 'Module two: Government Scheme Eligibility Checker. Answer simple household questions to discover potentially eligible schemes and understand why they match.',
    },
    actionLabel: {
      ta: 'தகுதி சரிபார்ப்பைத் திறக்க',
      en: 'Check Eligibility',
    },
    upcomingCapabilities: [
      {
        ta: 'குடும்ப மற்றும் தனிப்பட்ட சூழல் குறித்த எளிய கேள்விகள்',
        en: 'Simple guided questions on household and personal circumstances',
      },
      {
        ta: 'சரிபார்க்கப்பட்ட அரசு திட்ட விதிகளுடன் ஒப்பீடு',
        en: 'Matching against verified government scheme eligibility rules',
      },
      {
        ta: 'தகுதியுடைய திட்டங்கள் மற்றும் காரணங்களின் தெளிவான விளக்கம்',
        en: 'Clear explanation of potentially eligible schemes and why they apply',
      },
    ],
  },
  {
    id: 'grievance-support',
    number: '03',
    phaseNumber: 4,
    title: {
      ta: 'பெண்கள் குறைதீர்ப்பு மற்றும் ஆதரவு',
      en: "Women's Grievance & Support",
    },
    summary: {
      ta: 'தமிழ் அல்லது ஆங்கிலத்தில் குரல் மூலம் புகார் வரைவு உருவாக்கி PDF பதிவிறக்கம் செய்யவும்; சட்ட உதவி, ஆலோசனை மற்றும் உதவி எண்களைப் பெறவும்.',
      en: 'Narrate a complaint by voice to prepare an editable formal draft and PDF report, or access confidential personal support guidance and verified helplines.',
    },
    voiceDescription: {
      ta: 'சேவை மூன்று: பெண்கள் குறைதீர்ப்பு மற்றும் ஆதரவு. உங்கள் குரலில் புகாரைப் பதிவு செய்து முறையான வரைவு மற்றும் பிடிஎஃப் அறிக்கை உருவாக்கலாம்; மேலும் தனிப்பட்ட ஆதரவு மற்றும் உதவி எண்களைப் பெறலாம்.',
      en: 'Module three: Women’s Grievance and Support. Dictate complaints in Tamil or English to draft a downloadable PDF report, or use personal support guidance to reach verified helplines and legal aid.',
    },
    actionLabel: {
      ta: 'குறைதீர்ப்பைத் திறக்க',
      en: 'Open Grievance & Support',
    },
    upcomingCapabilities: [
      {
        ta: 'தமிழ் மற்றும் ஆங்கில குரல் புகார் பதிவு மற்றும் திருத்தும் வசதி',
        en: 'Voice complaint narration in Tamil or English converted to editable text',
      },
      {
        ta: 'முறையான புகார் வரைவு மற்றும் தமிழ் எழுத்துரு PDF பதிவிறக்கம்',
        en: 'Formal complaint drafting and downloadable Tamil Unicode PDF report',
      },
      {
        ta: 'தனிப்பட்ட ஆதரவு கேள்விகள் மற்றும் சரிபார்க்கப்பட்ட உதவி எண்கள்',
        en: 'Personal support workflow with verified helplines, legal aid, and counselling resources',
      },
    ],
  },
  {
    id: 'women-voice',
    number: '04',
    phaseNumber: 5,
    title: {
      ta: 'பெண்கள் குரல்',
      en: 'Women Voice',
    },
    summary: {
      ta: 'பெரும்பாக்கம் வரைபடத்தில் உங்கள் பகுதியைத் தேர்ந்தெடுத்து கிராம சபை கருத்து அல்லது புகாரைப் பதிவு செய்யுங்கள்; உங்கள் புகார்களின் நிலையை கண்காணியுங்கள்.',
      en: 'Select your locality on the Perumbakkam map, submit issues for Gram Sabha discussion by voice or text, track your complaints securely, and view issue statistics.',
    },
    voiceDescription: {
      ta: 'சேவை நான்கு: பெண்கள் குரல். பெரும்பாக்கம் பகுதி வரைபடத்தில் உங்கள் இடத்தைத் தேர்ந்தெடுத்து கிராம சபைக்குப் புகார் அல்லது ஆலோசனை அளிக்கலாம்; உங்கள் புகாரின் நிலையைத் தொடர்ந்து அறியலாம்.',
      en: 'Module four: Women Voice. Use the Perumbakkam locality map to submit Gram Sabha complaints or suggestions, track your submitted complaints after phone login, and view village statistics.',
    },
    actionLabel: {
      ta: 'பெண்கள் குரலைத் திறக்க',
      en: 'Open Women Voice',
    },
    upcomingCapabilities: [
      {
        ta: 'பெரும்பாக்கம், சென்னை பகுதிக்கான ஊடாடும் வரைபடம்',
        en: 'Interactive OpenStreetMap focused on Perumbakkam, Chennai',
      },
      {
        ta: 'தொலைபேசி எண் OTP உள்நுழைவு மற்றும் தனித்துவ புகார் எண்',
        en: 'Phone-number OTP sign-in with unique complaint reference IDs',
      },
      {
        ta: 'எனது புகார்கள் கண்காணிப்பு மற்றும் வார்டு/பிரச்சினை புள்ளிவிவர வரைபடம்',
        en: 'Private My Complaints tracking, admin status updates, and issue statistics bar chart',
      },
    ],
  },
];
