import { EligibilityAnswers, GOVERNMENT_SCHEMES, GovernmentScheme } from '../data/schemesData';
import { BilingualText } from '../types/app';

export interface EligibilityMatchResult {
  scheme: GovernmentScheme;
  reasons: BilingualText[];
}

export function evaluateEligibility(answers: EligibilityAnswers): EligibilityMatchResult[] {
  const results: EligibilityMatchResult[] = [];
  const flags = new Set(answers.householdFlags);

  const isTN = answers.residence === 'rural-tn' || answers.residence === 'urban-tn';
  const isRuralTN = answers.residence === 'rural-tn';
  const isAdult18Plus =
    answers.ageGroup === '18-20' || answers.ageGroup === '21-59' || answers.ageGroup === '60-plus';
  const isAge21Plus = answers.ageGroup === '21-59' || answers.ageGroup === '60-plus';
  const isIncomeBelow120k = answers.annualIncome === 'below-1.2l';
  const isIncomeBelow250k =
    answers.annualIncome === 'below-1.2l' || answers.annualIncome === '1.2l-2.5l';
  const isIncomeBelow350k =
    isIncomeBelow250k || answers.annualIncome === '2.5l-3.5l';
  const isPHH = answers.rationCard === 'phh-aay';
  const hasRationCard = answers.rationCard === 'phh-aay' || answers.rationCard === 'nphh';
  const hasTaxOrGovtJob = flags.has('income-tax-or-govt-job');
  const hasFourWheelerOrLargeLand = flags.has('four-wheeler-or-large-land');
  const hasNoLpg = flags.has('no-lpg');

  const addMatch = (schemeId: string, reasons: BilingualText[]) => {
    const scheme = GOVERNMENT_SCHEMES.find((s) => s.id === schemeId);
    if (scheme && reasons.length > 0) {
      results.push({ scheme, reasons });
    }
  };

  // 1. Kalaignar Magalir Urimai Thogai (TN State)
  if (
    isTN &&
    isAge21Plus &&
    isIncomeBelow250k &&
    hasRationCard &&
    !hasTaxOrGovtJob &&
    !hasFourWheelerOrLargeLand
  ) {
    addMatch('kalaignar-magalir-urimai', [
      {
        ta: 'நீங்கள் தமிழ்நாட்டில் வசிக்கும் 21 வயது பூர்த்தியான பெண்.',
        en: 'You reside in Tamil Nadu and are aged 21 years or older.',
      },
      {
        ta: 'குடும்ப ஆண்டு வருமானம் ₹2.50 லட்சத்திற்குள் உள்ளது மற்றும் குடும்ப அட்டை உள்ளது.',
        en: 'Your annual household income is below ₹2.50 Lakh and you hold a Ration Card.',
      },
      {
        ta: 'வருமான வரி / அரசு ஊழியர் / சொந்த நான்கு சக்கர வாகன விலக்கு வரம்பில் இல்லை.',
        en: 'No income tax, government job, or personal four-wheeler/large land exclusion selected.',
      },
    ]);
  }

  // 2. Pradhan Mantri Ujjwala Yojana (PMUY)
  if (isAdult18Plus && hasNoLpg && (isPHH || isIncomeBelow120k)) {
    addMatch('pm-ujjwala-yojana', [
      {
        ta: 'நீங்கள் 18 வயது பூர்த்தியானவர் மற்றும் உங்கள் வீட்டில் இன்னும் LPG இணைப்பு இல்லை.',
        en: 'You are an adult woman (18+) and reported no existing LPG connection in the household.',
      },
      {
        ta: 'முன்னுரிமை (PHH/AAY) குடும்ப அட்டை அல்லது குறைந்த வருமானப் பிரிவில் உள்ளீர்கள்.',
        en: 'Your household falls within the priority ration card or low-income category.',
      },
    ]);
  }

  // 3. Sukanya Samriddhi Yojana (SSY)
  if (answers.familyStage === 'girl-child-under-10' || answers.familyStage === 'both') {
    addMatch('sukanya-samriddhi', [
      {
        ta: 'உங்கள் குடும்பத்தில் 10 வயதுக்குட்பட்ட பெண் குழந்தை உள்ளது.',
        en: 'Your household has a girl child under 10 years of age.',
      },
      {
        ta: 'அஞ்சலகம் அல்லது அங்கீகரிக்கப்பட்ட வங்கியில் வருமான வரம்பின்றி கணக்கு தொடங்கலாம்.',
        en: 'Open to parents/guardians of eligible girl children without an income ceiling.',
      },
    ]);
  }

  // 4. PM-KISAN Samman Nidhi
  if (answers.occupation === 'farmer-landowner' && !hasTaxOrGovtJob) {
    addMatch('pm-kisan', [
      {
        ta: 'நீங்கள் சொந்த விவசாய நிலம் உள்ள விவசாயி எனத் தேர்ந்தெடுத்துள்ளீர்கள்.',
        en: 'You indicated that you are a landholding farmer.',
      },
      {
        ta: 'வருமான வரி / அரசு ஊழியர் விலக்கு வரம்பில் இல்லை.',
        en: 'No income tax or government employee exclusion selected.',
      },
    ]);
  }

  // 5. PM Fasal Bima Yojana (PMFBY)
  if (answers.occupation === 'farmer-landowner' || answers.occupation === 'farmer-tenant') {
    addMatch('pm-fasal-bima', [
      {
        ta: 'சொந்த நில விவசாயிகள் மற்றும் குத்தகை விவசாயிகள் இருவரும் பயிர் காப்பீட்டிற்குத் தகுதியுடையவர்கள்.',
        en: 'Both landowning cultivators and tenant/sharecropper farmers are eligible to insure notified crops.',
      },
    ]);
  }

  // 6. Kisan Credit Card (KCC)
  if (
    answers.occupation === 'farmer-landowner' ||
    answers.occupation === 'farmer-tenant' ||
    answers.occupation === 'shg-microbusiness'
  ) {
    addMatch('kisan-credit-card', [
      {
        ta:
          answers.occupation === 'shg-microbusiness'
            ? 'விவசாயம் மற்றும் கால்நடை வளர்ப்பில் ஈடுபடும் சுயஉதவிக் குழுக்களும் KCC கடனுக்கு விண்ணப்பிக்கலாம்.'
            : 'விவசாயிகள், குத்தகை விவசாயிகள் மற்றும் கால்நடை/பால்வளத் தொழிலாளர்கள் KCC திட்டத்திற்குத் தகுதியுடையவர்கள்.',
        en:
          answers.occupation === 'shg-microbusiness'
            ? 'Women SHGs/JLGs involved in farming or allied dairy/livestock activities are also eligible for KCC.'
            : 'Landowning farmers, tenant farmers, and dairy/allied agricultural workers are eligible for KCC credit.',
      },
    ]);
  }

  // 7. MGNREGA (100 Days Rural Employment)
  if (
    isAdult18Plus &&
    isRuralTN &&
    (answers.occupation === 'rural-wage-worker' ||
      answers.occupation === 'farmer-tenant' ||
      answers.occupation === 'homemaker' ||
      answers.occupation === 'farmer-landowner')
  ) {
    addMatch('mgnrega', [
      {
        ta: 'நீங்கள் கிராமப்புற ஊராட்சியில் வசிக்கும் 18 வயது பூர்த்தியானவர்.',
        en: 'You are an adult (18+) residing in a rural Village Panchayat area.',
      },
      {
        ta: 'கிராம ஊராட்சியில் வேலை அட்டை (Job Card) பதிவு செய்து 100 நாள் கூலி வேலை கோரலாம்.',
        en: 'Eligible to register for a Gram Panchayat Job Card for guaranteed unskilled manual wage work.',
      },
    ]);
  }

  // 8. DAY-NRLM / Tamil Nadu Mahalir Thittam (SHGs)
  if (
    (answers.ageGroup === '18-20' || answers.ageGroup === '21-59') &&
    (isRuralTN || answers.occupation === 'shg-microbusiness') &&
    (isIncomeBelow250k || isPHH || answers.occupation === 'shg-microbusiness')
  ) {
    addMatch('day-nrlm-mahalir-thittam', [
      {
        ta: 'நீங்கள் 18 முதல் 60 வயதுக்குட்பட்ட கிராமப்புறப் பெண் / சுயஉதவிக் குழு உறுப்பினர்.',
        en: 'You fall within the 18–60 age range for rural women Self-Help Group participation.',
      },
      {
        ta: 'மகளிர் சுயஉதவிக் குழு மூலம் சுழல் நிதி, திறன் பயிற்சி மற்றும் வங்கி இணைப்புக் கடன் பெறலாம்.',
        en: 'Eligible to join or strengthen a Women SHG for revolving fund, training, and livelihood credit.',
      },
    ]);
  }

  // 9. Pradhan Mantri Mudra Yojana (PMMY)
  if (
    isAdult18Plus &&
    (answers.occupation === 'shg-microbusiness' ||
      answers.occupation === 'homemaker' ||
      answers.occupation === 'rural-wage-worker' ||
      answers.occupation === 'farmer-tenant')
  ) {
    addMatch('pm-mudra-yojana', [
      {
        ta: '18 வயதுக்கு மேற்பட்ட பெண்கள் சிறு தொழில் அல்லது வேளாண் சார்ந்த வணிகம் தொடங்க முத்ரா கடனுக்கு விண்ணப்பிக்கலாம்.',
        en: 'Adult women planning or expanding a small non-farm or agri-allied business (such as tailoring, dairy, or retail) can apply for Mudra loans.',
      },
    ]);
  }

  // 10. Pudhumai Penn Scheme (TN State)
  if (isTN && answers.educationStatus === 'tn-govt-school-college') {
    addMatch('pudhumai-penn', [
      {
        ta: 'தமிழ்நாடு அரசுப் பள்ளியில் 6–12-ஆம் வகுப்பு படித்து தற்போது கல்லூரி / டிப்ளமோ / ITI படிக்கும் மாணவி.',
        en: 'You studied Class 6–12 in a Tamil Nadu Government school and are enrolled in higher education.',
      },
      {
        ta: 'இந்தத் திட்டத்திற்குக் குடும்ப வருமான உச்சவரம்பு கிடையாது.',
        en: 'There is no family income limit for the Pudhumai Penn monthly ₹1,000 assurance.',
      },
    ]);
  }

  // 11. National Means-cum-Merit Scholarship (NMMSS)
  if (answers.educationStatus === 'school-class-8-12' && isIncomeBelow350k) {
    addMatch('nmmss-scholarship', [
      {
        ta: 'அரசு / அரசு உதவி பெறும் பள்ளியில் 8 முதல் 12-ஆம் வகுப்பு படிக்கும் மாணவி.',
        en: 'Enrolled in Class 8–12 in a Government or Government-aided school.',
      },
      {
        ta: 'குடும்ப ஆண்டு வருமானம் ₹3.50 லட்சத்திற்குள் உள்ளது (NMMS தேர்வுத் தேர்ச்சிக்கு உட்பட்டது).',
        en: 'Annual family income is within the ₹3.50 Lakh official ceiling (subject to clearing the NMMS test).',
      },
    ]);
  }

  // 12. Post-Matric Scholarship
  if (
    (answers.educationStatus === 'college-other' ||
      answers.educationStatus === 'tn-govt-school-college' ||
      answers.educationStatus === 'school-class-8-12') &&
    isIncomeBelow250k
  ) {
    addMatch('post-matric-scholarship', [
      {
        ta: 'மேல்நிலை அல்லது கல்லூரிப் படிப்பு மேற்கொண்டு வருகிறீர்கள்.',
        en: 'Currently enrolled in post-matric / higher secondary or college studies.',
      },
      {
        ta: 'குடும்ப ஆண்டு வருமானம் ₹2.50 லட்சத்திற்குள் உள்ளது (சாதி / பிரிவு விதிகளுக்கு உட்பட்டது).',
        en: 'Annual household income is within the typical ₹2.50 Lakh threshold (subject to category rules).',
      },
    ]);
  }

  // 13. Chief Minister's Comprehensive Health Insurance Scheme (CMCHIS)
  if (isTN && isIncomeBelow120k && hasRationCard) {
    addMatch('cmchis-tn', [
      {
        ta: 'நீங்கள் தமிழ்நாட்டில் வசிப்பவர் மற்றும் தமிழ்நாடு குடும்ப அட்டை உள்ளது.',
        en: 'You are a Tamil Nadu resident with a valid Family Ration Card.',
      },
      {
        ta: 'குடும்ப ஆண்டு வருமானம் ₹1.20 லட்சத்திற்குக் கீழ் உள்ளது.',
        en: 'Your annual family income is below the ₹1.20 Lakh CMCHIS threshold.',
      },
    ]);
  }

  // 14. Ayushman Bharat – PM-JAY
  if (isPHH || (isIncomeBelow120k && isRuralTN)) {
    addMatch('ayushman-bharat-pmjay', [
      {
        ta: 'முன்னுரிமை / அந்த்யோதயா (PHH / AAY) அல்லது குறைந்த வருமானக் கிராமப்புறக் குடும்பப் பிரிவில் உள்ளீர்கள்.',
        en: 'Your household profile aligns with Priority/AAY or rural low-income health cover categories.',
      },
      {
        ta: 'SECC-2011 அல்லது தமிழ்நாடு CMCHIS இணைப்புப் பட்டியலில் உங்கள் குடும்பத்தை pmjay.gov.in-இல் சரிபார்க்கலாம்.',
        en: 'Confirm household listing under SECC-2011 or TN CMCHIS convergence on pmjay.gov.in.',
      },
    ]);
  }

  // 15. Dr. Muthulakshmi Reddy Maternity Benefit Scheme (MRMBS & JSY)
  if (
    isTN &&
    isAdult18Plus &&
    (answers.familyStage === 'pregnant-or-new-mother' || answers.familyStage === 'both')
  ) {
    addMatch('muthulakshmi-reddy-maternity', [
      {
        ta: 'நீங்கள் தமிழ்நாட்டைச் சேர்ந்த 18 வயது பூர்த்தியான கர்ப்பிணிப் பெண் அல்லது பாலூட்டும் தாய்.',
        en: 'You are a Tamil Nadu resident aged 18+ who is currently pregnant or a new mother.',
      },
      {
        ta: 'முதல் இரு பிரசவங்களுக்கு PICME பதிவு மூலம் மகப்பேறு நிதியுதவி மற்றும் ஊட்டச்சத்துப் பெட்டகம் பெறத் தகுதி உள்ளது.',
        en: 'Eligible for phased financial assistance and nutrition kits (up to first two deliveries) via VHN / PICME registration.',
      },
    ]);
  }

  return results;
}
