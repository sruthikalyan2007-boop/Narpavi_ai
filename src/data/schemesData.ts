import { BilingualText } from '../types/app';

export type SchemeDomain = 'women' | 'agriculture' | 'employment' | 'education' | 'health';

export interface SchemeOfficialLink {
  label: BilingualText;
  url: string;
}

export interface GovernmentScheme {
  id: string;
  domain: SchemeDomain;
  level: BilingualText;
  name: BilingualText;
  shortBenefit: BilingualText;
  summary: BilingualText;
  eligibilityCriteria: BilingualText[];
  requiredDocuments: BilingualText[];
  verificationNote: BilingualText;
  officialLinks: SchemeOfficialLink[];
}

export interface EligibilityAnswers {
  ageGroup: 'under-18' | '18-20' | '21-59' | '60-plus' | '';
  residence: 'rural-tn' | 'urban-tn' | 'other-state' | '';
  annualIncome: 'below-1.2l' | '1.2l-2.5l' | '2.5l-3.5l' | 'above-3.5l' | '';
  rationCard: 'phh-aay' | 'nphh' | 'none' | '';
  occupation:
    | 'farmer-landowner'
    | 'farmer-tenant'
    | 'rural-wage-worker'
    | 'shg-microbusiness'
    | 'homemaker'
    | 'student'
    | '';
  educationStatus:
    | 'tn-govt-school-college'
    | 'school-class-8-12'
    | 'college-other'
    | 'not-student'
    | '';
  familyStage: 'pregnant-or-new-mother' | 'girl-child-under-10' | 'both' | 'none' | '';
  householdFlags: string[];
}

export interface QuestionOption {
  value: string;
  label: BilingualText;
}

export interface EligibilityQuestion {
  id: keyof EligibilityAnswers;
  number: number;
  multiSelect?: boolean;
  question: BilingualText;
  helperText: BilingualText;
  options: QuestionOption[];
}

export const DOMAIN_LABELS: Record<SchemeDomain | 'all', BilingualText> = {
  all: { ta: 'அனைத்துத் துறைகள்', en: 'All Domains' },
  women: { ta: 'பெண்கள் நலம்', en: 'Women Welfare' },
  agriculture: { ta: 'வேளாண்மை', en: 'Agriculture' },
  employment: { ta: 'வேலைவாய்ப்பு & சுயதொழில்', en: 'Employment & Livelihood' },
  education: { ta: 'கல்வி', en: 'Education' },
  health: { ta: 'மருத்துவம் & சுகாதாரம்', en: 'Health' },
};

export const SCHEME_UI = {
  pageTitle: {
    ta: 'அரசு திட்ட தகுதி சரிபார்ப்பு',
    en: 'Government Scheme Eligibility Checker',
  } as BilingualText,
  pageSubtitle: {
    ta: 'பெண்கள், வேளாண்மை, வேலைவாய்ப்பு, கல்வி மற்றும் சுகாதாரத் துறைகளின் சரிபார்க்கப்பட்ட அரசு திட்டங்களைப் பார்க்கவும் அல்லது 8 எளிய கேள்விகளுக்கு பதிலளித்து உங்கள் தகுதியை அறியவும்.',
    en: 'Browse verified rural Tamil Nadu and Central government schemes across five domains, or answer 8 simple questions to see which schemes you may qualify for.',
  } as BilingualText,
  tabBrowse: {
    ta: '1. அரசு திட்டங்களைக் காண்க',
    en: '1. Explore Schemes by Domain',
  } as BilingualText,
  tabChecker: {
    ta: '2. உங்கள் தகுதியை அறியுங்கள் (8 கேள்விகள்)',
    en: '2. Find My Eligibility (8 Questions)',
  } as BilingualText,
  searchPlaceholder: {
    ta: 'திட்டத்தின் பெயர் அல்லது துறையைத் தேடுங்கள்...',
    en: 'Search by scheme name, benefit, or keyword...',
  } as BilingualText,
  noSearchResults: {
    ta: 'தேடலுக்குப் பொருத்தமான திட்டங்கள் எதுவும் இல்லை. வேறு சொல்லைப் பயன்படுத்தவும்.',
    en: 'No schemes match your search. Try another keyword or choose All Domains.',
  } as BilingualText,
  keyBenefitLabel: {
    ta: 'முக்கிய நன்மை',
    en: 'Key Benefit',
  } as BilingualText,
  eligibilityLabel: {
    ta: 'அதிகாரப்பூர்வ தகுதி விதிகள்',
    en: 'Official Eligibility Criteria',
  } as BilingualText,
  documentsLabel: {
    ta: 'தேவையான ஆவணங்கள்',
    en: 'Commonly Required Documents',
  } as BilingualText,
  officialLinksLabel: {
    ta: 'அதிகாரப்பூர்வ இணையதளங்கள்',
    en: 'Official Government Portals',
  } as BilingualText,
  viewDetails: {
    ta: 'முழு விவரம் காண்க',
    en: 'View Eligibility & Documents',
  } as BilingualText,
  hideDetails: {
    ta: 'விவரங்களை மூடுக',
    en: 'Hide Details',
  } as BilingualText,
  questionProgressPrefix: {
    ta: 'கேள்வி',
    en: 'Question',
  } as BilingualText,
  questionOf: {
    ta: 'இல்',
    en: 'of',
  } as BilingualText,
  prevQuestion: {
    ta: 'முந்தைய கேள்வி',
    en: 'Previous',
  } as BilingualText,
  nextQuestion: {
    ta: 'அடுத்த கேள்வி',
    en: 'Next Question',
  } as BilingualText,
  seeResults: {
    ta: 'எனக்கான திட்டங்களைக் காண்க',
    en: 'Show Eligible Schemes',
  } as BilingualText,
  listenQuestion: {
    ta: 'கேள்வியைக் கேளுங்கள்',
    en: 'Listen to Question',
  } as BilingualText,
  resultsTitle: {
    ta: 'நீங்கள் தகுதி பெற வாய்ப்புள்ள அரசு திட்டங்கள்',
    en: 'Schemes You May Be Eligible For',
  } as BilingualText,
  resultsSubtitle: {
    ta: 'உங்களின் 8 பதில்களை அதிகாரப்பூர்வ திட்ட விதிகளுடன் ஒப்பிட்டு இந்தப் பட்டியல் உருவாக்கப்பட்டுள்ளது.',
    en: 'Matched against verified official criteria based on your 8 answers. Final approval is subject to official portal verification.',
  } as BilingualText,
  potentiallyEligibleLabel: {
    ta: 'தகுதி இருக்க வாய்ப்புள்ளது',
    en: 'Potentially Eligible',
  } as BilingualText,
  whyEligibleHeading: {
    ta: 'நீங்கள் ஏன் தகுதி பெற வாய்ப்புள்ளது',
    en: 'Why this scheme matches your profile',
  } as BilingualText,
  editAnswers: {
    ta: 'பதில்களைத் திருத்துக',
    en: 'Edit My Answers',
  } as BilingualText,
  startOver: {
    ta: 'மீண்டும் தொடங்குக',
    en: 'Start Over',
  } as BilingualText,
  listenResults: {
    ta: 'முடிவுகளைக் கேளுங்கள்',
    en: 'Listen to Matched Schemes',
  } as BilingualText,
  noMatchesTitle: {
    ta: 'உங்கள் தற்போதைய பதில்களுக்குப் பொருத்தமான திட்டங்கள் எதுவும் கண்டறியப்படவில்லை',
    en: 'No schemes matched your exact selections',
  } as BilingualText,
  noMatchesDesc: {
    ta: 'உங்கள் பதில்களை மீண்டும் சரிபார்க்கலாம் அல்லது myscheme.gov.in இணையதளத்தில் கூடுதல் திட்டங்களைத் தேடலாம்.',
    en: 'You may review your answers or explore additional national and state schemes directly on myscheme.gov.in.',
  } as BilingualText,
  sourceNotice: {
    ta: 'ஆதாரம்: myscheme.gov.in, india.gov.in மற்றும் தமிழ்நாடு அரசு அதிகாரப்பூர்வ இணையதளங்கள். விண்ணப்பிப்பதற்கு முன் அதிகாரப்பூர்வ இணையதளத்தில் சமீபத்திய விதிகளை உறுதிப்படுத்தவும்.',
    en: 'Sources: myscheme.gov.in, india.gov.in, and official Tamil Nadu government portals. Always confirm final eligibility on the official portal before applying.',
  } as BilingualText,
};

export const ELIGIBILITY_QUESTIONS: EligibilityQuestion[] = [
  {
    id: 'ageGroup',
    number: 1,
    question: {
      ta: 'உங்கள் வயது என்ன?',
      en: 'What is your age group?',
    },
    helperText: {
      ta: 'பெண்கள், மாணவிகள் மற்றும் வயது வந்தோருக்கான திட்டங்களை அடையாளம் காண உதவும்.',
      en: 'Helps match age-specific schemes for students, adult women, and senior citizens.',
    },
    options: [
      { value: 'under-18', label: { ta: '18 வயதுக்குக் கீழ்', en: 'Under 18 years' } },
      { value: '18-20', label: { ta: '18 முதல் 20 வயது வரை', en: '18 to 20 years' } },
      { value: '21-59', label: { ta: '21 முதல் 59 வயது வரை', en: '21 to 59 years' } },
      { value: '60-plus', label: { ta: '60 வயது மற்றும் அதற்கு மேல்', en: '60 years and above' } },
    ],
  },
  {
    id: 'residence',
    number: 2,
    question: {
      ta: 'நீங்கள் எங்கு வசிக்கிறீர்கள்?',
      en: 'Where do you currently reside?',
    },
    helperText: {
      ta: 'தமிழ்நாடு மாநிலத் திட்டங்கள் மற்றும் கிராமப்புற ஊராட்சித் திட்டங்களைப் பொருத்த உதவும்.',
      en: 'Used to check Tamil Nadu state schemes and rural Gram Panchayat programs.',
    },
    options: [
      {
        value: 'rural-tn',
        label: { ta: 'கிராமப்புற தமிழ்நாடு (கிராம ஊராட்சி)', en: 'Rural Tamil Nadu (Village Panchayat)' },
      },
      {
        value: 'urban-tn',
        label: { ta: 'நகர்ப்புற தமிழ்நாடு (பேரூராட்சி / நகராட்சி / மாநகராட்சி)', en: 'Urban Tamil Nadu' },
      },
      {
        value: 'other-state',
        label: { ta: 'பிற மாநிலம் (இந்தியா)', en: 'Another State in India' },
      },
    ],
  },
  {
    id: 'annualIncome',
    number: 3,
    question: {
      ta: 'உங்கள் குடும்பத்தின் ஆண்டு வருமானம் எவ்வளவு?',
      en: 'What is your approximate annual household income?',
    },
    helperText: {
      ta: 'மருத்துவக் காப்பீடு, மகளிர் உரிமைத் தொகை மற்றும் கல்வி உதவித்தொகை வரம்புகளைச் சரிபார்க்க உதவும்.',
      en: 'Official schemes use annual family income thresholds (such as ₹1.2 Lakh, ₹2.5 Lakh, or ₹3.5 Lakh).',
    },
    options: [
      { value: 'below-1.2l', label: { ta: '₹1.20 லட்சத்திற்குக் கீழ்', en: 'Below ₹1.20 Lakh' } },
      { value: '1.2l-2.5l', label: { ta: '₹1.20 லட்சம் முதல் ₹2.50 லட்சம் வரை', en: '₹1.20 Lakh to ₹2.50 Lakh' } },
      { value: '2.5l-3.5l', label: { ta: '₹2.50 லட்சம் முதல் ₹3.50 லட்சம் வரை', en: '₹2.50 Lakh to ₹3.50 Lakh' } },
      { value: 'above-3.5l', label: { ta: '₹3.50 லட்சத்திற்கு மேல்', en: 'Above ₹3.50 Lakh' } },
    ],
  },
  {
    id: 'rationCard',
    number: 4,
    question: {
      ta: 'உங்களிடம் எந்த வகை குடும்ப அட்டை (ரேஷன் கார்டு) உள்ளது?',
      en: 'What type of Ration Card / household status do you have?',
    },
    helperText: {
      ta: 'முன்னுரிமை (PHH / AAY) குடும்ப அட்டை பல நலத்திட்டங்களுக்கு ஆதாரமாகப் பயன்படுகிறது.',
      en: 'Priority (PHH / AAY / BPL) family cards determine eligibility for key welfare and fuel schemes.',
    },
    options: [
      {
        value: 'phh-aay',
        label: {
          ta: 'முன்னுரிமை / அந்த்யோதயா அட்டை (PHH / AAY / வறுமைக் கோட்டிற்குக் கீழ்)',
          en: 'Priority / Antyodaya Card (PHH / AAY / BPL)',
        },
      },
      {
        value: 'nphh',
        label: { ta: 'முன்னுரிமையற்ற குடும்ப அட்டை (NPHH)', en: 'Non-Priority Ration Card (NPHH)' },
      },
      {
        value: 'none',
        label: { ta: 'குடும்ப அட்டை இன்னும் இல்லை', en: 'Do not have a Ration Card yet' },
      },
    ],
  },
  {
    id: 'occupation',
    number: 5,
    question: {
      ta: 'உங்கள் முக்கியத் தொழில் அல்லது வாழ்வாதாரம் என்ன?',
      en: 'What is your primary occupation or livelihood?',
    },
    helperText: {
      ta: 'வேளாண்மை, நூறு நாள் வேலை, சுயஉதவிக் குழு மற்றும் சுயதொழில் திட்டங்களைப் பொருத்த உதவும்.',
      en: 'Matches agriculture, rural wage work, Women Self-Help Group (SHG), and micro-enterprise schemes.',
    },
    options: [
      {
        value: 'farmer-landowner',
        label: { ta: 'விவசாயி (சொந்த விவசாய நிலம் உள்ளது)', en: 'Landholding Farmer (own cultivable land)' },
      },
      {
        value: 'farmer-tenant',
        label: {
          ta: 'குத்தகை விவசாயி / கால்நடை வளர்ப்பு / விவசாயத் தொழிலாளி',
          en: 'Tenant Farmer / Sharecropper / Dairy & Allied Farming',
        },
      },
      {
        value: 'rural-wage-worker',
        label: { ta: 'கிராமப்புற கூலித் தொழிலாளி (உடலுழைப்பு வேலை)', en: 'Rural Daily Wage / Manual Worker' },
      },
      {
        value: 'shg-microbusiness',
        label: {
          ta: 'மகளிர் சுயஉதவிக் குழு உறுப்பினர் / சிறு தொழில் செய்பவர்',
          en: 'Women SHG Member / Micro-Business / Self-Employed',
        },
      },
      {
        value: 'homemaker',
        label: { ta: 'இல்லத்தரசி (குடும்பத் தலைவி)', en: 'Homemaker / Woman Head of Household' },
      },
      {
        value: 'student',
        label: { ta: 'மாணவி', en: 'Student' },
      },
    ],
  },
  {
    id: 'educationStatus',
    number: 6,
    question: {
      ta: 'தற்போதைய கல்வி நிலை என்ன?',
      en: 'What is your (or your daughter’s) current education status?',
    },
    helperText: {
      ta: 'புதுமைப் பெண் திட்டம் மற்றும் கல்வி உதவித்தொகைகளை அடையாளம் காண உதவும்.',
      en: 'Used to check Pudhumai Penn higher education assurance and school/college scholarships.',
    },
    options: [
      {
        value: 'tn-govt-school-college',
        label: {
          ta: '6 முதல் 12-ஆம் வகுப்பு வரை தமிழ்நாடு அரசுப் பள்ளியில் படித்து தற்போது கல்லூரி / டிப்ளமோ / ITI படிக்கும் மாணவி',
          en: 'Girl student in College / Diploma / ITI (studied Class 6–12 in TN Govt / Govt-aided Tamil-medium school)',
        },
      },
      {
        value: 'school-class-8-12',
        label: {
          ta: 'அரசு / அரசு உதவி பெறும் பள்ளியில் 8 முதல் 12-ஆம் வகுப்பு படிக்கும் மாணவி',
          en: 'Student in Class 8 to 12 in a Government / Government-aided school',
        },
      },
      {
        value: 'college-other',
        label: {
          ta: 'பிற கல்லூரி / பட்டப்படிப்பு / தொழில்நுட்பக் கல்வி மாணவி',
          en: 'College / Post-Matric Student (other school background)',
        },
      },
      {
        value: 'not-student',
        label: { ta: 'தற்போது பள்ளி அல்லது கல்லூரியில் படிக்கவில்லை', en: 'Not currently studying' },
      },
    ],
  },
  {
    id: 'familyStage',
    number: 7,
    question: {
      ta: 'கீழ்க்கண்ட குடும்ப நிலைகளில் எது பொருந்தும்?',
      en: 'Do any of these maternity or girl-child situations apply to your household?',
    },
    helperText: {
      ta: 'மகப்பேறு நிதியுதவி மற்றும் செல்வமகள் சேமிப்புத் திட்டத்திற்கு உதவும்.',
      en: 'Used to check maternity benefit schemes and Sukanya Samriddhi girl-child savings.',
    },
    options: [
      {
        value: 'pregnant-or-new-mother',
        label: { ta: 'தற்போது கர்ப்பிணிப் பெண் அல்லது பாலூட்டும் தாய்', en: 'Currently Pregnant or New Mother' },
      },
      {
        value: 'girl-child-under-10',
        label: { ta: '10 வயதுக்குட்பட்ட பெண் குழந்தை உள்ளது', en: 'Have a Girl Child under 10 years of age' },
      },
      {
        value: 'both',
        label: { ta: 'இரண்டும் பொருந்தும்', en: 'Both apply to our household' },
      },
      {
        value: 'none',
        label: { ta: 'இதில் எதுவும் பொருந்தாது', en: 'None of these apply' },
      },
    ],
  },
  {
    id: 'householdFlags',
    number: 8,
    multiSelect: true,
    question: {
      ta: 'உங்கள் குடும்பத்திற்குப் பொருந்தும் விவரங்களைத் தேர்ந்தெடுக்கவும் (ஒன்றுக்கு மேற்பட்டதைத் தேர்ந்தெடுக்கலாம்)',
      en: 'Select any additional household details that apply (you may select multiple or none)',
    },
    helperText: {
      ta: 'வருமான வரி, அரசு ஊழியர், வாகனம் மற்றும் சமையல் எரிவாயு இணைப்பு விதிகளைச் சரிபார்க்க உதவும்.',
      en: 'Checks official exclusion/inclusion rules for LPG gas, income tax, government employment, and vehicle/land ownership.',
    },
    options: [
      {
        value: 'no-lpg',
        label: {
          ta: 'வீட்டில் இன்னும் சமையல் எரிவாயு (LPG) இணைப்பு இல்லை',
          en: 'Household does NOT currently have an LPG cooking gas connection',
        },
      },
      {
        value: 'income-tax-or-govt-job',
        label: {
          ta: 'குடும்பத்தில் வருமான வரி செலுத்துபவர் அல்லது அரசு ஊழியர் உள்ளார்',
          en: 'Family member pays Income Tax or is a Government employee',
        },
      },
      {
        value: 'four-wheeler-or-large-land',
        label: {
          ta: 'சொந்த கார்/ஜீப் உள்ளது அல்லது 5 ஏக்கர் நன்செய் / 10 ஏக்கர் புன்செய் நிலத்திற்கு மேல் உள்ளது',
          en: 'Own personal 4-wheeler (Car/Jeep) or more than 5 acres wet / 10 acres dry land',
        },
      },
      {
        value: 'none-of-above',
        label: {
          ta: 'மேற்கண்ட எதுவும் இல்லை',
          en: 'None of the above apply',
        },
      },
    ],
  },
];

export const GOVERNMENT_SCHEMES: GovernmentScheme[] = [
  // ================= WOMEN DOMAIN =================
  {
    id: 'kalaignar-magalir-urimai',
    domain: 'women',
    level: { ta: 'தமிழ்நாடு மாநிலத் திட்டம்', en: 'Tamil Nadu State Scheme' },
    name: {
      ta: 'கலைஞர் மகளிர் உரிமைத் தொகை திட்டம்',
      en: 'Kalaignar Magalir Urimai Thogai (KMUT)',
    },
    shortBenefit: {
      ta: 'தகுதியுடைய குடும்பத் தலைவிகளுக்கு மாதந்தோறும் ₹1,000 நேரடி வங்கி உதவி',
      en: '₹1,000 per month transferred directly via DBT to eligible woman heads of households',
    },
    summary: {
      ta: 'தமிழ்நாட்டில் உள்ள தகுதியான குடும்பத் தலைவிகளின் வாழ்வாதாரத்தை மேம்படுத்த தமிழ்நாடு அரசு வழங்கும் மாதாந்திர உரிமைத் தொகைத் திட்டம்.',
      en: 'A flagship Government of Tamil Nadu basic income assurance scheme supporting eligible women heads of families.',
    },
    eligibilityCriteria: [
      {
        ta: 'தமிழ்நாட்டில் வசிக்கும் 21 வயது பூர்த்தியான குடும்பத் தலைவி (ஒரு குடும்ப அட்டைக்கு ஒரு பெண்).',
        en: 'Woman resident of Tamil Nadu aged 21 years or above (one woman per family ration card).',
      },
      {
        ta: 'குடும்பத்தின் ஆண்டு வருமானம் ₹2.50 லட்சத்திற்கும் குறைவாக இருக்க வேண்டும்.',
        en: 'Annual family income must be below ₹2.50 Lakh.',
      },
      {
        ta: '5 ஏக்கர் நன்செய் அல்லது 10 ஏக்கர் புன்செய் நிலத்திற்கு மேல் இருக்கக் கூடாது; ஆண்டு மின்சாரப் பயன்பாடு 3,600 யூனிட்டுக்குள் இருக்க வேண்டும்.',
        en: 'Family landholding must not exceed 5 acres wet land or 10 acres dry land; annual electricity usage below 3,600 units.',
      },
      {
        ta: 'குடும்பத்தில் வருமான வரி செலுத்துபவர், அரசு ஊழியர், மக்கள் பிரதிநிதி அல்லது சொந்த கார்/ஜீப் உரிமையாளர் இருக்கக் கூடாது.',
        en: 'Excludes families with income tax payers, central/state government employees, elected representatives, or personal four-wheeler owners.',
      },
    ],
    requiredDocuments: [
      { ta: 'ஆதார் அட்டை', en: 'Aadhaar Card' },
      { ta: 'தமிழ்நாடு ஸ்மார்ட் குடும்ப அட்டை', en: 'Tamil Nadu Smart Ration Card' },
      { ta: 'ஆதாருடன் இணைக்கப்பட்ட வங்கிக் கணக்குப் புத்தகம்', en: 'Aadhaar-seeded Bank Passbook' },
      { ta: 'மின்சார இணைப்பு எண் விவரம்', en: 'Domestic Electricity Connection details' },
    ],
    verificationNote: {
      ta: 'இறுதி ஒப்புதல் தமிழ்நாடு அரசின் குடும்ப அட்டை, மின்சாரப் பயன்பாடு (3,600 யூனிட்) மற்றும் வருவாய் தரவுகளின் சரிபார்ப்பிற்கு உட்பட்டது.',
      en: 'Final selection is verified by Tamil Nadu authorities against ration card, electricity usage (<3,600 units/year), and revenue databases.',
    },
    officialLinks: [
      { label: { ta: 'KMUT அதிகாரப்பூர்வ இணையதளம்', en: 'Kalaignar Magalir Urimai Portal' }, url: 'https://kmut.tn.gov.in' },
      { label: { ta: 'myScheme இணையதளம்', en: 'View on myScheme' }, url: 'https://www.myscheme.gov.in' },
    ],
  },
  {
    id: 'pm-ujjwala-yojana',
    domain: 'women',
    level: { ta: 'மத்திய அரசுத் திட்டம்', en: 'Central Government Scheme' },
    name: {
      ta: 'பிரதம மந்திரி உஜ்வாலா யோஜனா (PMUY)',
      en: 'Pradhan Mantri Ujjwala Yojana (PMUY)',
    },
    shortBenefit: {
      ta: 'குறைந்த வருமானக் குடும்பப் பெண்களுக்கு வைப்புத்தொகை இல்லாத சமையல் எரிவாயு (LPG) இணைப்பு',
      en: 'Deposit-free LPG cooking gas connection and financial support for adult women from low-income households',
    },
    summary: {
      ta: 'கிராமப்புற மற்றும் ஏழைக் குடும்பப் பெண்களுக்குப் புகையில்லா சுத்தமான சமையல் எரிவாயு வழங்கும் மத்திய பெட்ரோலியம் மற்றும் இயற்கை எரிவாயு அமைச்சகத் திட்டம்.',
      en: 'Provides clean cooking fuel to adult women from eligible poor households who do not currently hold an LPG connection.',
    },
    eligibilityCriteria: [
      {
        ta: 'விண்ணப்பிக்கும் பெண் குறைந்தது 18 வயது பூர்த்தியானவராக இருக்க வேண்டும்.',
        en: 'Applicant must be an adult woman aged 18 years or above.',
      },
      {
        ta: 'வறுமைக் கோட்டிற்குக் கீழ் உள்ள / அந்த்யோதயா (AAY) / SECC-2011 / SC-ST / மிகவும் பிற்படுத்தப்பட்ட குடும்பமாக இருக்க வேண்டும்.',
        en: 'Household must belong to eligible poor categories (AAY, SECC-2011, SC/ST, MBC, PMAY-Gramin, etc.).',
      },
      {
        ta: 'அதே குடும்பத்தில் ஏற்கனவே வேறு எந்த எரிவாயு நிறுவனத்தின் LPG இணைப்பும் இருக்கக் கூடாது.',
        en: 'No existing LPG connection from any Oil Marketing Company in the same household.',
      },
    ],
    requiredDocuments: [
      { ta: 'ஆதார் அட்டை (அடையாளம் & முகவரிச் சான்று)', en: 'Aadhaar Card (Identity & Address Proof)' },
      { ta: 'குடும்ப அட்டை (ரேஷன் கார்டு)', en: 'Ration Card' },
      { ta: 'வங்கிக் கணக்கு எண் மற்றும் IFSC விவரம்', en: 'Bank Account Number and IFSC details' },
    ],
    verificationNote: {
      ta: 'அருகிலுள்ள Indane / BharatGas / HP Gas விநியோகஸ்தர் அல்லது pmuy.gov.in வழியாகத் தகுதி சரிபார்க்கப்படும்.',
      en: 'Eligibility and de-duplication are verified via pmuy.gov.in or your nearest authorized LPG distributor.',
    },
    officialLinks: [
      { label: { ta: 'PMUY அதிகாரப்பூர்வ இணையதளம்', en: 'PMUY Official Portal' }, url: 'https://www.pmuy.gov.in' },
      { label: { ta: 'myScheme இணையதளம்', en: 'View on myScheme' }, url: 'https://www.myscheme.gov.in' },
    ],
  },
  {
    id: 'sukanya-samriddhi',
    domain: 'women',
    level: { ta: 'மத்திய அரசுத் திட்டம்', en: 'Central Government Scheme' },
    name: {
      ta: 'செல்வமகள் சேமிப்புத் திட்டம் (Sukanya Samriddhi Yojana)',
      en: 'Sukanya Samriddhi Yojana (SSY)',
    },
    shortBenefit: {
      ta: '10 வயதுக்குட்பட்ட பெண் குழந்தையின் கல்வி & எதிர்காலத்திற்கான அரசு ஆதரவு உயர் வட்டி சேமிப்புக் கணக்கு',
      en: 'Government-backed small savings account with high interest and tax benefits for a girl child under 10 years',
    },
    summary: {
      ta: 'பெண் குழந்தைகளின் உயர்கல்வி மற்றும் எதிர்காலப் பாதுகாப்பிற்காக அஞ்சலகம் அல்லது அங்கீகரிக்கப்பட்ட வங்கிகளில் தொடங்கப்படும் சேமிப்புத் திட்டம்.',
      en: 'A small savings scheme under Beti Bachao Beti Padhao operated by parents or legal guardians at Post Offices or authorized banks.',
    },
    eligibilityCriteria: [
      {
        ta: '10 வயதுக்குட்பட்ட பெண் குழந்தையின் பெயரில் பெற்றோர் அல்லது சட்டப்பூர்வ பாதுகாவலர் கணக்கு தொடங்கலாம்.',
        en: 'Account must be opened by a parent or legal guardian for a girl child below 10 years of age.',
      },
      {
        ta: 'ஒரு குடும்பத்தில் அதிகபட்சம் இரண்டு பெண் குழந்தைகளுக்குக் கணக்கு தொடங்கலாம் (இரட்டையர்கள் தவிர்த்து).',
        en: 'Maximum of two accounts per family (one per girl child, with exceptions for twins/triplets).',
      },
    ],
    requiredDocuments: [
      { ta: 'பெண் குழந்தையின் பிறப்புச் சான்றிதழ்', en: 'Girl Child’s Birth Certificate' },
      { ta: 'பெற்றோர் / பாதுகாவலரின் ஆதார் மற்றும் பான் அட்டை', en: 'Parent / Guardian Aadhaar and PAN Card' },
      { ta: 'குறைந்தபட்ச தொடக்க வைப்புத்தொகை (₹250)', en: 'Minimum initial deposit (₹250)' },
    ],
    verificationNote: {
      ta: 'அருகிலுள்ள கிராம அஞ்சலகம் (India Post) அல்லது அரசு வங்கியில் நேரடியாகக் கணக்கு தொடங்கலாம்.',
      en: 'Accounts can be opened directly at any India Post Office or authorized public/private bank branch.',
    },
    officialLinks: [
      { label: { ta: 'இந்திய அஞ்சல் துறை (India Post)', en: 'India Post SSY Details' }, url: 'https://www.indiapost.gov.in' },
      { label: { ta: 'myScheme இணையதளம்', en: 'View on myScheme' }, url: 'https://www.myscheme.gov.in' },
    ],
  },

  // ================= AGRICULTURE DOMAIN =================
  {
    id: 'pm-kisan',
    domain: 'agriculture',
    level: { ta: 'மத்திய அரசுத் திட்டம்', en: 'Central Government Scheme' },
    name: {
      ta: 'பிரதம மந்திரி கிசான் சம்மான் நிதி (PM-KISAN)',
      en: 'PM-KISAN Samman Nidhi',
    },
    shortBenefit: {
      ta: 'நில உரிமையுள்ள விவசாயக் குடும்பங்களுக்கு ஆண்டுக்கு ₹6,000 (3 தவணைகளில் ₹2,000 வீதம்) நேரடி வங்கி உதவி',
      en: '₹6,000 per year income support in three equal installments of ₹2,000 via DBT',
    },
    summary: {
      ta: 'விவசாய நிலப் பட்டா உள்ள விவசாயக் குடும்பங்கள் மற்றும் பெண் விவசாயிகளுக்கு விதை, உரம் போன்ற விவசாயச் செலவுகளுக்காக வழங்கப்படும் நிதியுதவி.',
      en: 'Income support scheme for landholding farmer families across India, including rural women farmers holding cultivable land records.',
    },
    eligibilityCriteria: [
      {
        ta: 'வருவாய்த் துறை நில ஆவணங்களில் (பட்டா / சிட்டா) விவசாய நிலம் உள்ள விவசாயக் குடும்பங்கள் தகுதியுடையவை.',
        en: 'Landholding farmer families whose names appear in State land records (Patta/Chitta).',
      },
      {
        ta: 'வருமான வரி செலுத்துபவர்கள், அரசு ஊழியர்கள் மற்றும் ₹10,000-க்கு மேல் ஓய்வூதியம் பெறுபவர்கள் தகுதியற்றவர்கள்.',
        en: 'Excludes income tax payers, institutional landholders, government employees, and pensioners receiving above ₹10,000/month.',
      },
    ],
    requiredDocuments: [
      { ta: 'ஆதார் அட்டை (e-KYC கட்டாயம்)', en: 'Aadhaar Card (with e-KYC)' },
      { ta: 'விவசாய நிலப் பட்டா / சிட்டா ஆவணம்', en: 'Cultivable Land Ownership Record (Patta / Chitta)' },
      { ta: 'ஆதாருடன் இணைக்கப்பட்ட வங்கிக் கணக்கு', en: 'Aadhaar-linked Bank Account' },
    ],
    verificationNote: {
      ta: 'நில உரிமை மற்றும் e-KYC சரிபார்ப்பு pmkisan.gov.in அல்லது கிராம நிர்வாக அலுவலர் (VAO) மூலம் உறுதிப்படுத்தப்படும்.',
      en: 'Land records and Aadhaar e-KYC are verified on pmkisan.gov.in and through State revenue officials.',
    },
    officialLinks: [
      { label: { ta: 'PM-KISAN அதிகாரப்பூர்வ இணையதளம்', en: 'PM-KISAN Official Portal' }, url: 'https://pmkisan.gov.in' },
      { label: { ta: 'myScheme இணையதளம்', en: 'View on myScheme' }, url: 'https://www.myscheme.gov.in' },
    ],
  },
  {
    id: 'pm-fasal-bima',
    domain: 'agriculture',
    level: { ta: 'மத்திய & மாநில கூட்டுத் திட்டம்', en: 'Central & State Scheme' },
    name: {
      ta: 'பிரதம மந்திரி பயிர் காப்பீட்டுத் திட்டம் (PMFBY)',
      en: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    },
    shortBenefit: {
      ta: 'வறட்சி, வெள்ளம், புயல் போன்ற இயற்கைப் பேரிடர்களால் ஏற்படும் பயிர் இழப்புக்குக் காப்பீட்டு நிவாரணம்',
      en: 'Affordable crop insurance coverage protecting farmers against natural calamities, pests, and crop failure',
    },
    summary: {
      ta: 'அறிவிக்கப்பட்ட பகுதிகளில் பயிரிடும் சொந்த நில விவசாயிகள் மற்றும் குத்தகை விவசாயிகள் இருவருக்கும் குறைந்த பிரிமியத்தில் பயிர் பாதுகாப்பு வழங்குகிறது.',
      en: 'Voluntary crop insurance open to both landowning cultivators and tenant/sharecropper farmers growing notified crops.',
    },
    eligibilityCriteria: [
      {
        ta: 'அறிவிக்கப்பட்ட கிராமங்களில் அறிவிக்கப்பட்ட பயிர்களைச் சாகுபடி செய்யும் அனைத்து விவசாயிகள் (சொந்த நிலம் & குத்தகை விவசாயிகள்).',
        en: 'All farmers, including sharecroppers and tenant farmers, growing notified crops in notified areas.',
      },
      {
        ta: 'அந்தப் பருவத்தின் பயிர் சாகுபடி உரிமை (அடங்கல் / குத்தகை ஆவணம்) இருக்க வேண்டும்.',
        en: 'Must have valid insurable interest in the seasonal crop (Adangal / land or tenancy record).',
      },
    ],
    requiredDocuments: [
      { ta: 'ஆதார் அட்டை', en: 'Aadhaar Card' },
      { ta: 'சிட்டா / அடங்கல் / குத்தகை ஒப்பந்தம்', en: 'Land Record (Chitta/Adangal) or Tenancy Agreement' },
      { ta: 'வங்கிக் கணக்குப் புத்தகம்', en: 'Bank Passbook' },
    ],
    verificationNote: {
      ta: 'தமிழ்நாடு வேளாண்மைத் துறை அறிவிக்கும் பருவ காலக் கெடுவிற்குள் இ-சேவை / தொடக்க வேளாண்மைக் கூட்டுறவு வங்கி மூலம் பதிவு செய்ய வேண்டும்.',
      en: 'Enrollment must be completed before seasonal cut-off dates via pmfby.gov.in, CSC/e-Sevai, or cooperative banks.',
    },
    officialLinks: [
      { label: { ta: 'PMFBY அதிகாரப்பூர்வ இணையதளம்', en: 'PMFBY Official Portal' }, url: 'https://pmfby.gov.in' },
      { label: { ta: 'myScheme இணையதளம்', en: 'View on myScheme' }, url: 'https://www.myscheme.gov.in' },
    ],
  },
  {
    id: 'kisan-credit-card',
    domain: 'agriculture',
    level: { ta: 'மத்திய அரசுத் திட்டம்', en: 'Central Government Scheme' },
    name: {
      ta: 'கிசான் கடன் அட்டை திட்டம் (Kisan Credit Card – KCC)',
      en: 'Kisan Credit Card (KCC) Scheme',
    },
    shortBenefit: {
      ta: 'விவசாயம், பால்வளம் மற்றும் கால்நடை வளர்ப்பிற்கு குறைந்த வட்டியில் சரியான நேரத்தில் வங்கிக் கடன்',
      en: 'Timely, affordable institutional credit for crop cultivation, dairy, animal husbandry, and fisheries',
    },
    summary: {
      ta: 'சொந்த நில விவசாயிகள், குத்தகை விவசாயிகள், கால்நடை வளர்ப்போர் மற்றும் விவசாய சுயஉதவிக் குழுக்களுக்கு எளிமையான நடைமுறையில் கடன் வழங்கும் திட்டம்.',
      en: 'Provides short-term crop and allied farming credit through commercial, cooperative, and regional rural banks.',
    },
    eligibilityCriteria: [
      {
        ta: 'தனிப்பட்ட அல்லது கூட்டு நில உரிமையுள்ள விவசாயிகள்.',
        en: 'Individual or joint owner-cultivators.',
      },
      {
        ta: 'குத்தகை விவசாயிகள், பங்கு சாகுபடியாளர்கள் மற்றும் விவசாய சுயஉதவிக் குழுக்கள் (SHG / JLG).',
        en: 'Tenant farmers, oral lessees, sharecroppers, and farmer Self-Help Groups (SHGs/JLGs).',
      },
      {
        ta: 'பால்வளம், கால்நடை வளர்ப்பு மற்றும் மீன்வளர்ப்பில் ஈடுபட்டுள்ளவர்களும் விண்ணப்பிக்கலாம்.',
        en: 'Also open to women engaged in dairy, animal husbandry, poultry, and fisheries.',
      },
    ],
    requiredDocuments: [
      { ta: 'ஆதார் அட்டை & அடையாளச் சான்று', en: 'Aadhaar Card & Identity Proof' },
      { ta: 'நில ஆவணம் அல்லது கால்நடை/குத்தகை சான்று', en: 'Land Holding Record or Allied Farming / Tenancy Proof' },
      { ta: 'பாஸ்போர்ட் அளவு புகைப்படம்', en: 'Passport-size Photographs' },
    ],
    verificationNote: {
      ta: 'அருகிலுள்ள தொடக்க வேளாண்மைக் கூட்டுறவு கடன் சங்கம், தேசியமயமாக்கப்பட்ட அல்லது கிராமிய வங்கியில் விண்ணப்பிக்கலாம்.',
      en: 'Credit limit is assessed by your nearest Commercial, Cooperative, or Regional Rural Bank branch.',
    },
    officialLinks: [
      { label: { ta: 'myScheme KCC விவரம்', en: 'KCC on myScheme' }, url: 'https://www.myscheme.gov.in' },
      { label: { ta: 'இந்திய அரசு இணையதளம் (india.gov.in)', en: 'India.gov.in Portal' }, url: 'https://www.india.gov.in' },
    ],
  },

  // ================= EMPLOYMENT DOMAIN =================
  {
    id: 'mgnrega',
    domain: 'employment',
    level: { ta: 'மத்திய அரசுத் திட்டம் (கிராம ஊராட்சி)', en: 'Central Act (Gram Panchayat)' },
    name: {
      ta: 'மகாத்மா காந்தி தேசிய ஊரக வேலை உறுதித் திட்டம் (MGNREGA – 100 நாள் வேலை)',
      en: 'MGNREGA – 100 Days Guaranteed Rural Employment',
    },
    shortBenefit: {
      ta: 'கிராமப்புற குடும்பங்களுக்கு நிதியாண்டில் குறைந்தது 100 நாட்கள் உத்தரவாத கூலி வேலைவாய்ப்பு (பெண்களுக்கு முன்னுரிமை)',
      en: 'At least 100 days of guaranteed wage employment per financial year per rural household, with statutory priority for women',
    },
    summary: {
      ta: 'கிராம ஊராட்சியில் வசிக்கும் 18 வயதுக்கு மேற்பட்ட உடலுழைப்பு வேலை செய்ய விருப்பமுள்ள அனைவருக்கும் வேலை அட்டை (Job Card) மூலம் ஊதிய வேலை வழங்கும் சட்டப்பூர்வ திட்டம்.',
      en: 'Guarantees rural wage employment for adult members willing to do unskilled manual work, registered through the local Gram Panchayat.',
    },
    eligibilityCriteria: [
      {
        ta: 'இந்தியக் குடிமகனாகவும் கிராமப்புறப் பகுதியில் (கிராம ஊராட்சி) வசிப்பவராகவும் இருக்க வேண்டும்.',
        en: 'Must be an Indian citizen residing in a rural Gram Panchayat area.',
      },
      {
        ta: '18 வயது பூர்த்தியான குடும்ப உறுப்பினர்கள் உடலுழைப்பு வேலை செய்ய விருப்பமுள்ளவர்களாக இருக்க வேண்டும்.',
        en: 'Adult members (18+ years) willing to undertake unskilled manual work.',
      },
      {
        ta: 'கிராம ஊராட்சி அலுவலகத்தில் பதிவு செய்து வேலை அட்டை (Job Card) பெற வேண்டும்.',
        en: 'Must apply at the local Gram Panchayat to receive a free Job Card.',
      },
    ],
    requiredDocuments: [
      { ta: 'ஆதார் அட்டை', en: 'Aadhaar Card' },
      { ta: 'குடும்ப அட்டை / கிராம முகவரிச் சான்று', en: 'Ration Card / Rural Residence Proof' },
      { ta: 'வங்கிக் கணக்கு அல்லது அஞ்சலகக் கணக்குப் புத்தகம்', en: 'Bank or Post Office Savings Account Passbook' },
      { ta: 'புகைப்படம்', en: 'Passport-size Photograph' },
    ],
    verificationNote: {
      ta: 'கிராம ஊராட்சி அலுவலகம் அல்லது கிராம சபையில் வேலை அட்டைக்கு விண்ணப்பிக்கலாம்.',
      en: 'Register directly at your Gram Panchayat office for Job Card issuance and work allocation.',
    },
    officialLinks: [
      { label: { ta: 'MGNREGA அதிகாரப்பூர்வ இணையதளம்', en: 'MGNREGA Official Portal' }, url: 'https://nrega.nic.in' },
      { label: { ta: 'myScheme இணையதளம்', en: 'View on myScheme' }, url: 'https://www.myscheme.gov.in' },
    ],
  },
  {
    id: 'day-nrlm-mahalir-thittam',
    domain: 'employment',
    level: { ta: 'மத்திய & தமிழ்நாடு மாநிலத் திட்டம்', en: 'Central & Tamil Nadu State Mission' },
    name: {
      ta: 'மகளிர் திட்டம் / தேசிய ஊரக வாழ்வாதார இயக்கம் (DAY-NRLM / TNSRLM)',
      en: 'DAY-NRLM / Tamil Nadu Mahalir Thittam (Women SHGs)',
    },
    shortBenefit: {
      ta: 'மகளிர் சுயஉதவிக் குழுக்களுக்கு சுழல் நிதி, வங்கி இணைப்புக் கடன், திறன் பயிற்சி மற்றும் சந்தை வாய்ப்பு',
      en: 'Revolving fund, bank-linked credit, skill training, and livelihood support for rural Women Self-Help Groups (SHGs)',
    },
    summary: {
      ta: 'கிராமப்புறப் பெண்களைச் சுயஉதவிக் குழுக்களாக ஒருங்கிணைத்து பொருளாதாரத் தற்சார்பு பெற உதவும் தமிழ்நாடு மகளிர் மேம்பாட்டு நிறுவனத் திட்டம்.',
      en: 'Mobilizes rural women (18–60 years) into Self-Help Groups practicing Panchasutras to access subsidized livelihood loans and training.',
    },
    eligibilityCriteria: [
      {
        ta: '18 முதல் 60 வயதுக்குட்பட்ட கிராமப்புறப் பெண்கள் சுயஉதவிக் குழுவில் (SHG) இணையலாம்.',
        en: 'Rural women aged 18 to 60 years from eligible households joining or forming a Women SHG.',
      },
      {
        ta: 'சுழல் நிதி மற்றும் வங்கிக் கடன் பெற குழு குறைந்தது 6 மாதங்கள் செயல்பட்டு பஞ்சசூத்திர விதிகளைப் பின்பற்ற வேண்டும்.',
        en: 'For revolving fund/bank credit, the SHG must be active for at least 6 months following Panchasutras (regular meetings, savings, internal lending, repayment, records).',
      },
    ],
    requiredDocuments: [
      { ta: 'உறுப்பினர்களின் ஆதார் அட்டை', en: 'Members’ Aadhaar Cards' },
      { ta: 'குழு கூட்டத் தீர்மானப் பதிவேடு & கணக்குப் புத்தகம்', en: 'SHG Meeting Resolution & Accounting Books' },
      { ta: 'சுயஉதவிக் குழு வங்கிக் கணக்கு விவரம்', en: 'SHG Joint Bank Account Details' },
    ],
    verificationNote: {
      ta: 'கிராம வறுமை ஒழிப்புச் சங்கம் (VPRC) அல்லது வட்டார இயக்க மேலாண்மை அலகில் (BMMU) குழுவைப் பதிவு செய்யலாம்.',
      en: 'Contact your Village Poverty Reduction Committee (VPRC) or Block Mission Management Unit (BMMU) to enroll.',
    },
    officialLinks: [
      { label: { ta: 'தமிழ்நாடு மகளிர் மேம்பாட்டு நிறுவனம்', en: 'Tamil Nadu Mahalir Thittam Portal' }, url: 'https://www.tamilnadumahalir.org' },
      { label: { ta: 'myScheme DAY-NRLM விவரம்', en: 'DAY-NRLM on myScheme' }, url: 'https://www.myscheme.gov.in' },
    ],
  },
  {
    id: 'pm-mudra-yojana',
    domain: 'employment',
    level: { ta: 'மத்திய அரசுத் திட்டம்', en: 'Central Government Scheme' },
    name: {
      ta: 'பிரதம மந்திரி முத்ரா யோஜனா (PMMY)',
      en: 'Pradhan Mantri Mudra Yojana (PMMY)',
    },
    shortBenefit: {
      ta: 'சிறு மற்றும் குறு தொழில் தொடங்க பிணையமில்லா வங்கிக் கடன் (சிசு, கிஷோர், தருண் பிரிவுகள்)',
      en: 'Collateral-free micro-enterprise loans (Shishu, Kishore, Tarun categories) for non-farm income-generating businesses',
    },
    summary: {
      ta: 'தையலகம், மளிகைக் கடை, உணவு தயாரிப்பு, கைவினைப் பொருட்கள், பால்வளம்/கோழிப்பண்ணை போன்ற சிறு தொழில் தொடங்கும் பெண்களுக்கு பிணையமில்லா கடன் வழங்குகிறது.',
      en: 'Supports Indian citizens starting or expanding small businesses in manufacturing, trading, services, or agri-allied activities like dairy and beekeeping.',
    },
    eligibilityCriteria: [
      {
        ta: 'வேளாண்மை அல்லாத சிறு தொழில் அல்லது வேளாண் சார்ந்த சிறு வணிகத் திட்டம் கொண்ட 18 வயதுக்கு மேற்பட்ட இந்தியக் குடிமகன்.',
        en: 'Any Indian citizen aged 18+ with a viable plan for a non-farm or agri-allied micro/small business.',
      },
      {
        ta: 'எந்த வங்கியிலும் கடன் திருப்பிச் செலுத்தத் தவறியவராக (Defaulter) இருக்கக் கூடாது.',
        en: 'Applicant must not be a loan defaulter to any bank or financial institution.',
      },
    ],
    requiredDocuments: [
      { ta: 'ஆதார் அட்டை & பான் அட்டை', en: 'Aadhaar Card & PAN Card' },
      { ta: 'சிறு தொழில் திட்ட விவரம் / இயந்திர விலைப்புள்ளி', en: 'Business Plan / Equipment Quotation' },
      { ta: 'வங்கிக் கணக்கு அறிக்கை & புகைப்படம்', en: 'Bank Account Details & Photographs' },
    ],
    verificationNote: {
      ta: 'அருகிலுள்ள தேசியமயமாக்கப்பட்ட வங்கி, கிராமிய வங்கி அல்லது JanSamarth / Udyamimitra இணையதளம் வழியாக விண்ணப்பிக்கலாம்.',
      en: 'Loan sanction depends on bank appraisal via your local branch or official Mudra / JanSamarth portals.',
    },
    officialLinks: [
      { label: { ta: 'Mudra அதிகாரப்பூர்வ இணையதளம்', en: 'PMMY Mudra Official Portal' }, url: 'https://www.mudra.org.in' },
      { label: { ta: 'myScheme முத்ரா விவரம்', en: 'PMMY on myScheme' }, url: 'https://www.myscheme.gov.in' },
    ],
  },

  // ================= EDUCATION DOMAIN =================
  {
    id: 'pudhumai-penn',
    domain: 'education',
    level: { ta: 'தமிழ்நாடு மாநிலத் திட்டம்', en: 'Tamil Nadu State Scheme' },
    name: {
      ta: 'புதுமைப் பெண் திட்டம் (மூவலூர் ராமாமிர்தம் அம்மையார் உயர்கல்வி உறுதித் திட்டம்)',
      en: 'Pudhumai Penn Scheme (Higher Education Assurance)',
    },
    shortBenefit: {
      ta: 'கல்லூரி / டிப்ளமோ / ITI படிக்கும் மாணவிகளுக்குப் படிப்பு முடியும் வரை மாதந்தோறும் ₹1,000',
      en: '₹1,000 per month directly to the student’s bank account until completion of UG degree, diploma, or ITI course',
    },
    summary: {
      ta: 'அரசுப் பள்ளிகளில் 6 முதல் 12-ஆம் வகுப்பு வரை படித்து உயர்கல்வியில் சேரும் மாணவிகளின் இடைநிற்றலைத் தடுக்க தமிழ்நாடு அரசு வழங்கும் மாதாந்திர உதவித்தொகை.',
      en: 'Government of Tamil Nadu initiative supporting girl students transitioning from government schools into higher education, with no family income ceiling.',
    },
    eligibilityCriteria: [
      {
        ta: 'தமிழ்நாட்டைச் சேர்ந்த மாணவியாக இருக்க வேண்டும்.',
        en: 'Must be a female student residing in Tamil Nadu.',
      },
      {
        ta: '6-ஆம் வகுப்பு முதல் 12-ஆம் வகுப்பு வரை தமிழ்நாடு அரசுப் பள்ளியில் (அல்லது தகுதியான அரசு உதவி பெறும் தமிழ்வழிப் பள்ளியில்) தொடர்ச்சியாகப் படித்திருக்க வேண்டும்.',
        en: 'Studied continuously from Class 6 to Class 12 in a Tamil Nadu Government school (or eligible Government-aided Tamil-medium school).',
      },
      {
        ta: 'அங்கீகரிக்கப்பட்ட கல்லூரி பட்டப்படிப்பு, டிப்ளமோ, ITI அல்லது தொழிற்கல்வியில் நேரடி மாணவியாகச் சேர்ந்திருக்க வேண்டும் (தொலைதூரக் கல்வி தவிர்த்து).',
        en: 'Enrolled in regular UG degree, diploma, ITI, or professional courses (excludes distance/open university programs). No strict family income limit.',
      },
    ],
    requiredDocuments: [
      { ta: 'ஆதார் அட்டை & EMIS எண்', en: 'Aadhaar Card & School EMIS ID' },
      { ta: '6–12-ஆம் வகுப்பு அரசுப் பள்ளி படிப்புச் சான்றிதழ் / TC', en: 'Class 6–12 School Study Certificate / TC' },
      { ta: 'கல்லூரி சேர்க்கைச் சான்றிதழ் & மாணவி வங்கிக் கணக்கு', en: 'College Bonafide / Admission Proof & Student Bank Account' },
    ],
    verificationNote: {
      ta: 'மாணவி படிக்கும் கல்லூரியின் புதுமைப் பெண் ஒருங்கிணைப்பாளர் (Nodal Officer) மூலம் EMIS தரவு சரிபார்க்கப்பட்டுப் பதிவு செய்யப்படும்.',
      en: 'Verified and enrolled through your college’s Nodal Officer on the Pudhumai Penn portal using EMIS school records.',
    },
    officialLinks: [
      { label: { ta: 'புதுமைப் பெண் அதிகாரப்பூர்வ இணையதளம்', en: 'Pudhumai Penn Official Portal' }, url: 'https://www.pudhumaipenn.tn.gov.in' },
      { label: { ta: 'myScheme இணையதளம்', en: 'View on myScheme' }, url: 'https://www.myscheme.gov.in' },
    ],
  },
  {
    id: 'nmmss-scholarship',
    domain: 'education',
    level: { ta: 'மத்திய அரசுத் திட்டம்', en: 'Central Sector Scheme' },
    name: {
      ta: 'தேசிய வருவாய் வழி மற்றும் தகுதிப் படிப்புதவித் திட்டம் (NMMSS)',
      en: 'National Means-cum-Merit Scholarship Scheme (NMMSS)',
    },
    shortBenefit: {
      ta: '9 முதல் 12-ஆம் வகுப்பு வரை படிக்கும் தகுதியான மாணவிகளுக்கு ஆண்டுக்கு ₹12,000 கல்வி உதவித்தொகை',
      en: '₹12,000 per year scholarship from Class 9 to Class 12 for meritorious students from economically weaker families',
    },
    summary: {
      ta: 'அரசு மற்றும் அரசு உதவி பெறும் பள்ளிகளில் படிக்கும் பொருளாதாரத்தில் பின்தங்கிய மாணவிகள் 8-ஆம் வகுப்பிற்குப் பின் இடைநிற்றலைத் தடுக்க வழங்கப்படும் தேசிய உதவித்தொகை.',
      en: 'Awarded through the National Scholarship Portal to prevent school dropouts after Class 8 among meritorious students.',
    },
    eligibilityCriteria: [
      {
        ta: 'அரசு, அரசு உதவி பெறும் அல்லது உள்ளாட்சிப் பள்ளியில் படிக்கும் மாணவியாக இருக்க வேண்டும் (தனியார் / KV / JNV பள்ளிகள் தவிர்த்து).',
        en: 'Regular student in a Government, Government-aided, or local body school (excludes KVs, JNVs, and private schools).',
      },
      {
        ta: 'பெற்றோரின் ஆண்டு மொத்த வருமானம் ₹3,50,000-க்கு மிகாமல் இருக்க வேண்டும்.',
        en: 'Total annual parental income must not exceed ₹3,50,000.',
      },
      {
        ta: '7-ஆம் வகுப்பில் குறைந்தது 55% மதிப்பெண் (SC/ST-க்கு 50%) பெற்று மாநில NMMS தகுதித் தேர்வில் தேர்ச்சி பெற வேண்டும்.',
        en: 'Minimum 55% marks in Class 7 (50% for SC/ST) and qualifying the State NMMS selection examination.',
      },
    ],
    requiredDocuments: [
      { ta: 'வருமானச் சான்றிதழ்', en: 'Income Certificate' },
      { ta: 'மதிப்பெண் பட்டியல் & NMMS தேர்ச்சி விவரம்', en: 'Previous Class Marksheet & NMMS Selection Details' },
      { ta: 'ஆதார் அட்டை & வங்கிக் கணக்கு', en: 'Aadhaar Card & Bank Account Details' },
    ],
    verificationNote: {
      ta: 'தேசிய கல்வி உதவித்தொகை இணையதளத்தில் (scholarships.gov.in) பள்ளித் தலைமை ஆசிரியர் சரிபார்ப்பு மூலம் விண்ணப்பிக்க வேண்டும்.',
      en: 'Apply online via the National Scholarship Portal (scholarships.gov.in) with school headmaster verification.',
    },
    officialLinks: [
      { label: { ta: 'தேசிய கல்வி உதவித்தொகை இணையதளம் (NSP)', en: 'National Scholarship Portal' }, url: 'https://scholarships.gov.in' },
      { label: { ta: 'myScheme NMMSS விவரம்', en: 'NMMSS on myScheme' }, url: 'https://www.myscheme.gov.in' },
    ],
  },
  {
    id: 'post-matric-scholarship',
    domain: 'education',
    level: { ta: 'மத்திய & தமிழ்நாடு மாநிலத் திட்டம்', en: 'Central & Tamil Nadu State Scheme' },
    name: {
      ta: 'மெட்ரிக்-பின் கல்வி உதவித்தொகை (Post-Matric Scholarship)',
      en: 'Post-Matric Scholarship (Class 11, 12 & College)',
    },
    shortBenefit: {
      ta: '11-ஆம் வகுப்பு முதல் கல்லூரி உயர்கல்வி வரை கல்வி கட்டணம் மற்றும் பராமரிப்பு உதவித்தொகை',
      en: 'Tuition fee support and maintenance allowance for eligible SC/ST/BC/MBC/Minority students in Class 11–12 and higher education',
    },
    summary: {
      ta: 'குறைந்த வருமானக் குடும்பங்களைச் சேர்ந்த பள்ளி மேல்நிலை மற்றும் கல்லூரி மாணவிகளின் உயர்கல்விச் செலவைக் குறைக்க வழங்கப்படும் அரசு உதவித்தொகை.',
      en: 'Supports students pursuing post-matriculation studies (Class 11, Class 12, ITI, Diploma, UG/PG) from economically eligible households.',
    },
    eligibilityCriteria: [
      {
        ta: 'அங்கீகரிக்கப்பட்ட பள்ளி (11–12-ஆம் வகுப்பு) அல்லது கல்லூரியில் படிக்கும் மாணவியாக இருக்க வேண்டும்.',
        en: 'Must be studying in Class 11, Class 12, or a recognized college/technical institution.',
      },
      {
        ta: 'சாதி / சமூகப் பிரிவு மற்றும் குறிப்பிட்ட திட்டத்தின் குடும்ப வருமான வரம்பிற்குள் இருக்க வேண்டும் (பொதுவாக ₹2.50 லட்சம் வரை).',
        en: 'Must meet the applicable community category and annual family income ceiling (typically up to ₹2.50 Lakh depending on scheme).',
      },
    ],
    requiredDocuments: [
      { ta: 'சாதிச் சான்றிதழ் & வருமானச் சான்றிதழ்', en: 'Community Certificate & Income Certificate' },
      { ta: 'கல்வி நிறுவனச் சான்றிதழ் & மதிப்பெண் பட்டியல்', en: 'Bonafide Certificate & Previous Marksheet' },
      { ta: 'ஆதார் அட்டை & வங்கிக் கணக்கு', en: 'Aadhaar Card & Aadhaar-seeded Bank Account' },
    ],
    verificationNote: {
      ta: 'உங்கள் கல்லூரி / பள்ளி அலுவலகம் அல்லது scholarships.gov.in / தமிழ்நாடு அரசு உதவித்தொகை இணையதளத்தில் தகுதி பிரிவைச் சரிபார்க்கவும்.',
      en: 'Confirm your exact category scheme through your institution office or scholarships.gov.in / myscheme.gov.in.',
    },
    officialLinks: [
      { label: { ta: 'National Scholarship Portal', en: 'National Scholarship Portal' }, url: 'https://scholarships.gov.in' },
      { label: { ta: 'myScheme கல்வித் திட்டங்கள்', en: 'Education Schemes on myScheme' }, url: 'https://www.myscheme.gov.in' },
    ],
  },

  // ================= HEALTH DOMAIN =================
  {
    id: 'cmchis-tn',
    domain: 'health',
    level: { ta: 'தமிழ்நாடு மாநிலத் திட்டம்', en: 'Tamil Nadu State Scheme' },
    name: {
      ta: 'முதலமைச்சரின் விரிவான மருத்துவக் காப்பீட்டுத் திட்டம் (CMCHIS)',
      en: 'Chief Minister’s Comprehensive Health Insurance Scheme (CMCHIS)',
    },
    shortBenefit: {
      ta: 'அங்கீகரிக்கப்பட்ட அரசு மற்றும் தனியார் மருத்துவமனைகளில் குடும்பத்திற்கு ஆண்டுக்கு ₹5 லட்சம் வரை கட்டணமில்லா சிகிச்சை',
      en: 'Cashless medical and surgical hospitalization coverage up to ₹5 Lakh per family per year in empanelled hospitals',
    },
    summary: {
      ta: 'குறைந்த வருமானம் கொண்ட தமிழ்நாடு குடும்பங்களுக்குத் தரமான அறுவை சிகிச்சை மற்றும் உயர்தர மருத்துவ சிகிச்சையைக் கட்டணமின்றி வழங்கும் மாநிலக் காப்பீட்டுத் திட்டம்.',
      en: 'Provides cashless secondary and tertiary medical treatment to eligible low-income families holding a Tamil Nadu Ration Card.',
    },
    eligibilityCriteria: [
      {
        ta: 'தமிழ்நாடு குடும்ப அட்டை (ரேஷன் கார்டு) உள்ள நிரந்தர குடியிருப்பாளராக இருக்க வேண்டும்.',
        en: 'Must be a resident of Tamil Nadu with a valid Tamil Nadu Family Ration Card.',
      },
      {
        ta: 'குடும்பத்தின் ஆண்டு வருமானம் ₹1,20,000-க்குக் கீழ் இருக்க வேண்டும் (கிராம நிர்வாக அலுவலர் / வருமானச் சான்று மூலம்).',
        en: 'Annual family income must be below ₹1,20,000 (verified via VAO / Income Certificate).',
      },
    ],
    requiredDocuments: [
      { ta: 'தமிழ்நாடு ஸ்மார்ட் குடும்ப அட்டை', en: 'Tamil Nadu Smart Ration Card' },
      { ta: 'வருமானச் சான்றிதழ் (ஆண்டு வருமானம் ₹1.20 லட்சத்திற்குக் கீழ்)', en: 'Income Certificate (below ₹1.20 Lakh/year)' },
      { ta: 'குடும்ப உறுப்பினர்களின் ஆதார் அட்டைகள்', en: 'Aadhaar Cards of family members' },
    ],
    verificationNote: {
      ta: 'மாவட்ட ஆட்சியர் அலுவலக CMCHIS மையம் அல்லது அரசு இ-சேவை மையத்தில் காப்பீட்டு அட்டை பெறலாம்.',
      en: 'Enrollment and e-card issuance are processed at District Collectorate CMCHIS kiosks and empanelled hospitals.',
    },
    officialLinks: [
      { label: { ta: 'CMCHIS அதிகாரப்பூர்வ இணையதளம்', en: 'CMCHIS Official Portal' }, url: 'https://www.cmchistn.com' },
      { label: { ta: 'myScheme CMCHIS விவரம்', en: 'View on myScheme' }, url: 'https://www.myscheme.gov.in' },
    ],
  },
  {
    id: 'ayushman-bharat-pmjay',
    domain: 'health',
    level: { ta: 'மத்திய அரசுத் திட்டம்', en: 'Central Government Scheme' },
    name: {
      ta: 'ஆயுஷ்மான் பாரத் மருத்துவக் காப்பீட்டுத் திட்டம் (AB-PMJAY)',
      en: 'Ayushman Bharat – Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
    },
    shortBenefit: {
      ta: 'நாடு முழுவதும் அங்கீகரிக்கப்பட்ட மருத்துவமனைகளில் குடும்பத்திற்கு ஆண்டுக்கு ₹5 லட்சம் வரை கட்டணமில்லா மருத்துவக் காப்பீடு',
      en: 'Cashless health assurance cover of up to ₹5 Lakh per family per year across empanelled hospitals nationwide',
    },
    summary: {
      ta: 'பொருளாதாரத்தில் பின்தங்கிய கிராமப்புறக் குடும்பங்கள் (SECC-2011 / AAY / 70+ மூத்த குடிமக்கள்) மருத்துவமனைச் செலவின்றி சிகிச்சை பெற உதவும் தேசிய காப்பீட்டுத் திட்டம்.',
      en: 'Covers secondary and tertiary hospitalization expenses for rural vulnerable households identified under SECC-2011 deprivation criteria (and converged with CMCHIS in Tamil Nadu).',
    },
    eligibilityCriteria: [
      {
        ta: 'SECC-2011 கிராமப்புற அளவுகோல்களின் கீழ் இடம்பெற்றுள்ள ஏழை மற்றும் உடலுழைப்புக் குடும்பங்கள் (அல்லது தமிழ்நாட்டில் CMCHIS-உடன் இணைந்த தகுதி குடும்பங்கள்).',
        en: 'Rural households meeting SECC-2011 deprivation criteria (such as casual manual labor, low-income/AAY families, or CMCHIS-converged beneficiaries in Tamil Nadu).',
      },
      {
        ta: 'குடும்ப அளவு அல்லது வயது வரம்பு இல்லை.',
        en: 'No cap on family size or age; covers pre-existing conditions from day one.',
      },
    ],
    requiredDocuments: [
      { ta: 'ஆதார் அட்டை', en: 'Aadhaar Card' },
      { ta: 'குடும்ப அட்டை (PHH / AAY)', en: 'Ration Card (PHH / AAY)' },
      { ta: 'PMJAY / CMCHIS காப்பீட்டு அட்டை', en: 'Ayushman Card / CMCHIS Card' },
    ],
    verificationNote: {
      ta: 'உங்கள் பெயர் PM-JAY பட்டியலில் உள்ளதா என்பதை beneficiary.nha.gov.in அல்லது pmjay.gov.in-இல் ஆதார் மூலம் சரிபார்க்கலாம்.',
      en: 'Verify household inclusion on pmjay.gov.in or through an Ayushman Mitra at an empanelled hospital.',
    },
    officialLinks: [
      { label: { ta: 'PM-JAY அதிகாரப்பூர்வ இணையதளம்', en: 'Ayushman Bharat PM-JAY Portal' }, url: 'https://pmjay.gov.in' },
      { label: { ta: 'myScheme PM-JAY விவரம்', en: 'View on myScheme' }, url: 'https://www.myscheme.gov.in' },
    ],
  },
  {
    id: 'muthulakshmi-reddy-maternity',
    domain: 'health',
    level: { ta: 'தமிழ்நாடு மாநிலத் திட்டம் & NHM', en: 'Tamil Nadu State Scheme & NHM' },
    name: {
      ta: 'டாக்டர் முத்துலட்சுமி ரெட்டி மகப்பேறு நிதியுதவித் திட்டம் (MRMBS & JSY)',
      en: 'Dr. Muthulakshmi Reddy Maternity Benefit Scheme (MRMBS)',
    },
    shortBenefit: {
      ta: 'கர்ப்பிணிப் பெண்களுக்கு மகப்பேறு நிதியுதவி மற்றும் ஊட்டச்சத்துப் பெட்டகங்கள் (முதல் இரு பிரசவங்களுக்கு)',
      en: 'Maternity financial assistance and nutritional kits for pregnant and lactating mothers in Tamil Nadu (up to first two deliveries)',
    },
    summary: {
      ta: 'கர்ப்பிணிப் பெண்களின் ஊட்டச்சத்து மற்றும் பாதுகாப்பான மருத்துவமனை பிரசவத்தை உறுதிசெய்ய தமிழ்நாடு சுகாதாரத் துறை PICME பதிவு மூலம் வழங்கும் திட்டம்.',
      en: 'Coordinates with PMMVY/JSY to provide phased financial assistance and nutrition support registered via the Village Health Nurse (VHN) / PICME portal.',
    },
    eligibilityCriteria: [
      {
        ta: 'தமிழ்நாட்டைச் சேர்ந்த 18 வயது பூர்த்தியான கர்ப்பிணிப் பெண்ணாக இருக்க வேண்டும்.',
        en: 'Pregnant woman who is a resident of Tamil Nadu and aged 18 years or older.',
      },
      {
        ta: 'முதல் இரண்டு பிரசவங்களுக்குத் தகுதி உண்டு; கர்ப்பத்தின் முதல் 12 வாரங்களுக்குள் கிராம சுகாதார செவிலியரிடம் (VHN / PICME) பதிவு செய்ய வேண்டும்.',
        en: 'Applicable for up to the first two deliveries; pregnancy must be registered early (within 12 weeks) with the local VHN / PICME portal.',
      },
      {
        ta: 'அரசு ஆரம்ப சுகாதார நிலையம் / அரசு மருத்துவமனையில் பிரசவம் மற்றும் தடுப்பூசி அட்டவணை பின்பற்ற வேண்டும்.',
        en: 'Institutional delivery and scheduled antenatal/immunization checkups are required.',
      },
    ],
    requiredDocuments: [
      { ta: 'PICME பதிவு எண் (கிராம சுகாதார செவிலியர் வழியாக)', en: 'PICME Registration ID (via Village Health Nurse)' },
      { ta: 'ஆதார் அட்டை & குடும்ப அட்டை', en: 'Aadhaar Card & Ration Card' },
      { ta: 'தாய்-சேய் நல அட்டை (MCP Card) & வங்கிக் கணக்கு', en: 'Mother & Child Protection (MCP) Card & Bank Account' },
    ],
    verificationNote: {
      ta: 'உங்கள் கிராமத்தின் ஆரம்ப சுகாதார நிலையம் (PHC) அல்லது கிராம சுகாதார செவிலியரிடம் (VHN) PICME பதிவு செய்யவும்.',
      en: 'Register through your local Primary Health Centre (PHC), Village Health Nurse (VHN), or picme.tn.gov.in.',
    },
    officialLinks: [
      { label: { ta: 'PICME தமிழ்நாடு மகப்பேறு இணையதளம்', en: 'PICME Tamil Nadu Portal' }, url: 'https://picme.tn.gov.in' },
      { label: { ta: 'myScheme இணையதளம்', en: 'View on myScheme' }, url: 'https://www.myscheme.gov.in' },
    ],
  },
];
