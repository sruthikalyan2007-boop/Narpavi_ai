import { BilingualText } from '../types/app';

export type GovCardId = 'aadhaar' | 'pan' | 'voter-id' | 'ration-card' | 'passport';

export type CardChangeType = 'mobile' | 'name' | 'address' | 'dob';

export interface ChecklistDocumentItem {
  id: string;
  label: BilingualText;
  requirement: 'mandatory' | 'any-one';
  note?: BilingualText;
}

export interface OfficialLink {
  label: BilingualText;
  url: string;
}

export interface CardChangeGuide {
  changeType: CardChangeType;
  title: BilingualText;
  mode: BilingualText;
  summary: BilingualText;
  eligibilityConditions: BilingualText[];
  checklist: ChecklistDocumentItem[];
  steps: BilingualText[];
  officialLinks: OfficialLink[];
  voiceSummary: BilingualText;
}

export interface GovCardData {
  id: GovCardId;
  name: BilingualText;
  issuingAuthority: BilingualText;
  shortDescription: BilingualText;
  primaryPortalUrl: string;
  changes: Record<CardChangeType, CardChangeGuide>;
}

export const CHANGE_TYPE_LABELS: Record<CardChangeType, BilingualText> = {
  mobile: {
    ta: 'கைபேசி எண் மாற்றம்',
    en: 'Mobile Number Update',
  },
  name: {
    ta: 'பெயர் திருத்தம் / மாற்றம்',
    en: 'Name Correction / Change',
  },
  address: {
    ta: 'முகவரி மாற்றம்',
    en: 'Address Update',
  },
  dob: {
    ta: 'பிறந்த தேதி திருத்தம்',
    en: 'Date of Birth Correction',
  },
};

export const DOC_DESK_UI = {
  pageTitle: {
    ta: 'ஆவண உதவி மையம்',
    en: 'Document Help Desk',
  } as BilingualText,
  pageSubtitle: {
    ta: 'அரசு அடையாள அட்டையைத் தேர்ந்தெடுத்து, செய்ய வேண்டிய மாற்றத்திற்கான தேவையான ஆவணங்கள் மற்றும் வழிமுறைகளைச் சரிபார்க்கவும்.',
    en: 'Choose a government-issued card and the update you need to view the verified document checklist, eligibility rules, and official application steps.',
  } as BilingualText,
  step1Label: {
    ta: '1. அரசு அடையாள அட்டையைத் தேர்ந்தெடுக்கவும்',
    en: '1. Select a Government Card',
  } as BilingualText,
  step2Label: {
    ta: '2. செய்ய வேண்டிய மாற்றத்தைத் தேர்ந்தெடுக்கவும்',
    en: '2. Select the Type of Update',
  } as BilingualText,
  checklistTitle: {
    ta: 'தேவையான ஆவணங்கள் சரிபார்ப்புப் பட்டியல்',
    en: 'Required Documents Checklist',
  } as BilingualText,
  checklistHint: {
    ta: 'உங்களிடம் தயாராக உள்ள ஆவணங்களைத் தொட்டு சரிபார்க்கவும்.',
    en: 'Tap each document you already have ready to track your preparation.',
  } as BilingualText,
  mandatoryGroupLabel: {
    ta: 'கட்டாய ஆவணங்கள் / நிபந்தனைகள்',
    en: 'Mandatory Items',
  } as BilingualText,
  anyOneGroupLabel: {
    ta: 'ஏற்றுக்கொள்ளப்படும் சான்றுகள் (ஏதேனும் ஒன்று போதுமானது)',
    en: 'Acceptable Supporting Proofs (Any one required)',
  } as BilingualText,
  resetChecklist: {
    ta: 'பட்டியலை மீட்டமை',
    en: 'Reset Checklist',
  } as BilingualText,
  readyStatus: {
    ta: 'விண்ணப்பிக்கத் தேவையான ஆவணங்கள் தயார் நிலையில் உள்ளன',
    en: 'Your required document checklist is ready for submission',
  } as BilingualText,
  pendingStatus: {
    ta: 'தயாராக உள்ள ஆவணங்களைத் தேர்ந்தெடுத்து சரிபார்க்கவும்',
    en: 'Check off mandatory items and at least one supporting proof (if required)',
  } as BilingualText,
  eligibilityHeading: {
    ta: 'தகுதி மற்றும் முக்கிய விதிகள்',
    en: 'Eligibility & Important Conditions',
  } as BilingualText,
  procedureHeading: {
    ta: 'விண்ணப்பிக்கும் படிநிலைகள்',
    en: 'Application Procedure',
  } as BilingualText,
  officialLinksHeading: {
    ta: 'அதிகாரப்பூர்வ அரசு இணையதளங்கள்',
    en: 'Verified Official Links',
  } as BilingualText,
  listenGuide: {
    ta: 'இந்த வழிகாட்டியைக் கேளுங்கள்',
    en: 'Listen to This Guide',
  } as BilingualText,
  disclaimer: {
    ta: 'அனைத்து தகவல்களும் அதிகாரப்பூர்வ அரசு இணையதள விதிகளின் அடிப்படையில் வழங்கப்படுகின்றன. விண்ணப்பிப்பதற்கு முன் அசல் ஆவணங்களை எடுத்துச் செல்லவும்.',
    en: 'Information follows official government portal guidelines. Always carry original documents for verification where required.',
  } as BilingualText,
};

export const GOVERNMENT_CARDS: GovCardData[] = [
  {
    id: 'aadhaar',
    name: {
      ta: 'ஆதார் அட்டை',
      en: 'Aadhaar Card',
    },
    issuingAuthority: {
      ta: 'இந்திய தனித்துவ அடையாள ஆணையம் (UIDAI)',
      en: 'Unique Identification Authority of India (UIDAI)',
    },
    shortDescription: {
      ta: 'கைபேசி எண், பெயர், முகவரி மற்றும் பிறந்த தேதி புதுப்பிப்பு வழிகாட்டி',
      en: 'Mobile, name, address, and date of birth update guide',
    },
    primaryPortalUrl: 'https://uidai.gov.in',
    changes: {
      mobile: {
        changeType: 'mobile',
        title: {
          ta: 'ஆதார் கைபேசி எண் புதுப்பிப்பு',
          en: 'Aadhaar Mobile Number Update',
        },
        mode: {
          ta: 'நேரடி மையம் (ஆதார் சேவா கேந்திரா / இ-சேவை மையம்)',
          en: 'In-Person Only (Aadhaar Seva Kendra / Enrollment Centre)',
        },
        summary: {
          ta: 'ஆதார் கைபேசி எண்ணை மாற்ற ஆவணச் சான்று எதுவும் தேவையில்லை; நேரடியாக ஆதார் மையத்திற்குச் சென்று கைரேகை / கண் கருவிழி சரிபார்ப்பு மூலம் மாற்றலாம்.',
          en: 'No documentary proof is required to link or update your mobile number in Aadhaar. It must be updated in person through biometric verification at an authorized Aadhaar centre.',
        },
        eligibilityConditions: [
          {
            ta: 'ஆதார் வைத்திருப்பவர் நேரடியாக ஆதார் மையத்திற்குச் செல்ல வேண்டும்.',
            en: 'The Aadhaar holder must visit an Aadhaar Seva Kendra or authorized centre in person.',
          },
          {
            ta: 'கைபேசி எண் மாற்றம் இணையம் வழியாகச் செய்ய முடியாது; கைரேகை அல்லது கருவிழி (Biometric) சரிபார்ப்பு அவசியம்.',
            en: 'Mobile updates cannot be completed online; biometric authentication is mandatory.',
          },
          {
            ta: 'புதிய கைபேசி எண் செயல்பாட்டில் இருக்க வேண்டும் (OTP சரிபார்ப்பிற்காக).',
            en: 'The new mobile number must be active to receive verification messages.',
          },
        ],
        checklist: [
          {
            id: 'aadhaar-mob-1',
            requirement: 'mandatory',
            label: {
              ta: 'உங்கள் 12 இலக்க ஆதார் எண் அல்லது ஆதார் அட்டை',
              en: 'Your 12-digit Aadhaar number or Aadhaar card',
            },
          },
          {
            id: 'aadhaar-mob-2',
            requirement: 'mandatory',
            label: {
              ta: 'செயல்பாட்டில் உள்ள புதிய கைபேசி எண்',
              en: 'Active new mobile number to be linked',
            },
          },
          {
            id: 'aadhaar-mob-3',
            requirement: 'mandatory',
            label: {
              ta: 'நேரடி பயோமெட்ரிக் (கைரேகை / கருவிழி) சரிபார்ப்பு',
              en: 'In-person biometric authentication at Aadhaar Seva Kendra',
            },
            note: {
              ta: 'கூடுதல் அடையாள ஆவணம் எதுவும் தேவையில்லை (UIDAI விதி).',
              en: 'No additional documentary proof is required per UIDAI rules.',
            },
          },
        ],
        steps: [
          {
            ta: 'அருகிலுள்ள ஆதார் சேவா கேந்திரா, தபால் நிலையம் அல்லது வங்கி ஆதார் மையத்திற்குச் செல்லவும் (அல்லது myaadhaar.uidai.gov.in-இல் முன்பதிவு செய்யலாம்).',
            en: 'Visit your nearest Aadhaar Seva Kendra, Post Office, or Bank Aadhaar centre (you may optionally book an appointment on uidai.gov.in).',
          },
          {
            ta: 'ஆதார் புதுப்பிப்புப் படிவத்தைப் பெற்று உங்கள் ஆதார் எண் மற்றும் புதிய கைபேசி எண்ணை எழுதவும்.',
            en: 'Fill in the Aadhaar Update Form with your Aadhaar number and new mobile number.',
          },
          {
            ta: 'அதிகாரியிடம் பயோமெட்ரிக் (கைரேகை / கருவிழி) சரிபார்ப்பை முடிக்கவும்.',
            en: 'Complete biometric authentication with the operator.',
          },
          {
            ta: 'அரசு நிர்ணயித்த சேவைக் கட்டணத்தைச் செலுத்தி, புதுப்பிப்பு கோரிக்கை எண் (URN) உள்ள ரசீதைப் பெற்றுக்கொள்ளவும்.',
            en: 'Pay the prescribed UIDAI update fee and collect the acknowledgement slip containing your Update Request Number (URN).',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'UIDAI அதிகாரப்பூர்வ இணையதளம்', en: 'UIDAI Official Portal' },
            url: 'https://uidai.gov.in',
          },
          {
            label: { ta: 'myAadhaar சேவைகள் & மையம் தேடல்', en: 'myAadhaar Services & Centre Locator' },
            url: 'https://myaadhaar.uidai.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'ஆதார் கைபேசி எண் மாற்ற ஆவணச் சான்று தேவையில்லை. உங்கள் ஆதார் எண் மற்றும் புதிய கைபேசி எண்ணுடன் அருகிலுள்ள ஆதார் மையத்திற்கு நேரில் சென்று பயோமெட்ரிக் சரிபார்ப்பு மூலம் மாற்றிக்கொள்ளலாம்.',
          en: 'No supporting documents are required to update your Aadhaar mobile number. Visit an Aadhaar Seva Kendra in person with your Aadhaar number and new mobile number for biometric verification.',
        },
      },
      name: {
        changeType: 'name',
        title: {
          ta: 'ஆதார் பெயர் திருத்தம் / மாற்றம்',
          en: 'Aadhaar Name Correction / Change',
        },
        mode: {
          ta: 'ஆதார் சேவா கேந்திரா (நேரடி சரிபார்ப்பு)',
          en: 'Aadhaar Seva Kendra (Original Document Verification)',
        },
        summary: {
          ta: 'ஆதாரில் பெயர் எழுத்துப் பிழை திருத்தம் அல்லது திருமணத்திற்குப் பின் பெயர் மாற்றத்திற்குப் புகைப்படத்துடன் கூடிய சரியான அடையாளச் சான்று (PoI) அவசியம்.',
          en: 'To correct or change your name in Aadhaar, you must present an original UIDAI-approved Proof of Identity (PoI) document bearing your photograph and correct name.',
        },
        eligibilityConditions: [
          {
            ta: 'UIDAI விதிகளின்படி வாழ்நாளில் வரையறுக்கப்பட்ட முறை மட்டுமே பெயர் மாற்றம் அனுமதிக்கப்படுகிறது (பொதுவாக 2 முறை).',
            en: 'Name updates in Aadhaar are limited under UIDAI policy (typically up to 2 times in a lifetime).',
          },
          {
            ta: 'சமர்ப்பிக்கும் அசல் ஆவணத்தில் உங்கள் புகைப்படமும் சரியான பெயரும் தெளிவாக இருக்க வேண்டும்.',
            en: 'Your original Proof of Identity must clearly show your photograph and the exact updated name.',
          },
          {
            ta: 'முழுப் பெயர் மாற்றம் எனில் அரசு அரசிதழ் (Gazette Notification) மற்றும் பழைய பெயர் சான்று தேவைப்படும்.',
            en: 'For a full name change, an Official Gazette Notification along with a supporting identity document with the old name is required.',
          },
        ],
        checklist: [
          {
            id: 'aadhaar-name-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய ஆதார் அட்டை / ஆதார் எண்',
              en: 'Existing Aadhaar Card / Aadhaar Number',
            },
          },
          {
            id: 'aadhaar-name-2',
            requirement: 'any-one',
            label: {
              ta: 'இந்திய பாஸ்போர்ட் (அசல்)',
              en: 'Indian Passport (Original)',
            },
          },
          {
            id: 'aadhaar-name-3',
            requirement: 'any-one',
            label: {
              ta: 'பான் அட்டை / இ-பான் (PAN Card)',
              en: 'PAN Card / e-PAN',
            },
          },
          {
            id: 'aadhaar-name-4',
            requirement: 'any-one',
            label: {
              ta: 'வாக்காளர் அடையாள அட்டை (Voter ID)',
              en: 'Voter ID Card / e-EPIC',
            },
          },
          {
            id: 'aadhaar-name-5',
            requirement: 'any-one',
            label: {
              ta: 'குடும்ப அட்டை / ரேஷன் கார்டு (புகைப்படத்துடன்)',
              en: 'Ration Card / PDS Photo Card',
            },
          },
          {
            id: 'aadhaar-name-6',
            requirement: 'any-one',
            label: {
              ta: 'பதிவு செய்யப்பட்ட திருமணச் சான்றிதழ் (திருமணத்திற்குப் பின் பெயர் மாற்றம் எனில்)',
              en: 'Registered Marriage Certificate (for post-marriage name change)',
            },
          },
          {
            id: 'aadhaar-name-7',
            requirement: 'any-one',
            label: {
              ta: 'அரசு அரசிதழ் அறிவிப்பு (Gazette Notification — முழுப் பெயர் மாற்றத்திற்கு)',
              en: 'Gazette Notification for Name Change (with supporting PoI of old name)',
            },
          },
        ],
        steps: [
          {
            ta: 'சரியான பெயர் கொண்ட அசல் அடையாள ஆவணத்துடன் அருகிலுள்ள ஆதார் சேவா கேந்திராவிற்குச் செல்லவும்.',
            en: 'Visit your nearest Aadhaar Seva Kendra with your original Proof of Identity document.',
          },
          {
            ta: 'ஆதார் புதுப்பிப்புப் படிவத்தில் திருத்த வேண்டிய பெயரைத் தெளிவாக நிரப்பவும்.',
            en: 'Fill in the Aadhaar Update Form specifying the exact corrected name.',
          },
          {
            ta: 'அதிகாரி உங்கள் அசல் ஆவணத்தை ஸ்கேன் செய்து திருப்பித் தருவார்; பயோமெட்ரிக் சரிபார்ப்பு செய்யப்படும்.',
            en: 'The operator scans your original document and returns it immediately, followed by biometric verification.',
          },
          {
            ta: 'ரசீதில் உள்ள URN எண்ணைக் கொண்டு myaadhaar.uidai.gov.in-இல் நிலையைச் சரிபார்க்கவும்.',
            en: 'Track your update status on myaadhaar.uidai.gov.in using the URN on your acknowledgement slip.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'UIDAI ஏற்றுக்கொள்ளப்படும் ஆவணப் பட்டியல்', en: 'UIDAI List of Supporting Documents' },
            url: 'https://uidai.gov.in',
          },
          {
            label: { ta: 'myAadhaar நிலை சரிபார்ப்பு', en: 'myAadhaar Status Check' },
            url: 'https://myaadhaar.uidai.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'ஆதாரில் பெயர் திருத்த, பாஸ்போர்ட், பான் அட்டை, வாக்காளர் அட்டை, ரேஷன் கார்டு அல்லது திருமணச் சான்றிதழ் போன்ற ஏதேனும் ஒரு அசல் புகைப்பட அடையாளச் சான்றுடன் ஆதார் மையத்திற்குச் செல்லவும்.',
          en: 'To update your name in Aadhaar, carry any one original photo identity proof such as Passport, PAN card, Voter ID, Ration Card, or Marriage Certificate to an Aadhaar Seva Kendra.',
        },
      },
      address: {
        changeType: 'address',
        title: {
          ta: 'ஆதார் முகவரி மாற்றம்',
          en: 'Aadhaar Address Update',
        },
        mode: {
          ta: 'இணையம் வழியாக (myAadhaar) அல்லது ஆதார் சேவா கேந்திரா',
          en: 'Online via myAadhaar (if mobile linked) or Aadhaar Seva Kendra',
        },
        summary: {
          ta: 'கைபேசி எண் ஆதாருடன் இணைக்கப்பட்டிருந்தால் myAadhaar இணையதளத்திலேயே புதிய முகவரிச் சான்றைப் பதிவேற்றி முகவரியை மாற்றலாம்; இல்லையெனில் ஆதார் மையத்தில் மாற்றலாம்.',
          en: 'If your mobile number is linked to Aadhaar, you can update your address online on myAadhaar by uploading a valid Proof of Address (PoA), or visit an Aadhaar Seva Kendra.',
        },
        eligibilityConditions: [
          {
            ta: 'இணையம் வழியாக மாற்ற ஆதாருடன் இணைக்கப்பட்ட கைபேசி எண் செயல்பாட்டில் இருக்க வேண்டும்.',
            en: 'Online address update requires an active mobile number linked to your Aadhaar for OTP login.',
          },
          {
            ta: 'முகவரிச் சான்று உங்கள் பெயரில் இருக்க வேண்டும் மற்றும் புதிய முகவரி முழுமையாக இருக்க வேண்டும்.',
            en: 'The Proof of Address must be in your name and display the complete new address.',
          },
          {
            ta: 'குடும்பத் தலைவர் (Head of Family) அடிப்படையிலும் உறவுச் சான்று மூலம் முகவரி மாற்றம் செய்யலாம்.',
            en: 'Women without individual utility bills may also update address via the Head of Family (HoF) process with proof of relationship.',
          },
        ],
        checklist: [
          {
            id: 'aadhaar-addr-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய ஆதார் எண் மற்றும் இணைக்கப்பட்ட கைபேசி (ஆன்லைன் முறைக்கு)',
              en: 'Aadhaar number and linked mobile phone (for online update)',
            },
          },
          {
            id: 'aadhaar-addr-2',
            requirement: 'any-one',
            label: {
              ta: 'குடும்ப அட்டை / ரேஷன் கார்டு (புதிய முகவரியுடன்)',
              en: 'Ration Card showing new address',
            },
          },
          {
            id: 'aadhaar-addr-3',
            requirement: 'any-one',
            label: {
              ta: 'வாக்காளர் அடையாள அட்டை / பாஸ்போர்ட் / ஓட்டுநர் உரிமம்',
              en: 'Voter ID / Indian Passport / Driving Licence',
            },
          },
          {
            id: 'aadhaar-addr-4',
            requirement: 'any-one',
            label: {
              ta: 'மின்சாரம் / குடிநீர் / எரிவாயு கட்டண ரசீது (3 மாதங்களுக்குள்)',
              en: 'Electricity, Water, or Gas Bill (not older than 3 months)',
            },
          },
          {
            id: 'aadhaar-addr-5',
            requirement: 'any-one',
            label: {
              ta: 'வங்கி அல்லது அஞ்சலக சேமிப்புக் கணக்கு புத்தகம் (புகைப்படம் & முகவரியுடன்)',
              en: 'Bank Passbook or Post Office Passbook with address',
            },
          },
          {
            id: 'aadhaar-addr-6',
            requirement: 'any-one',
            label: {
              ta: 'கிராம ஊராட்சித் தலைவர் / வட்டாட்சியர் வழங்கும் UIDAI முகவரிச் சான்றிதழ்',
              en: 'UIDAI Standard Address Certificate issued by Village Panchayat Head or Tehsildar',
            },
          },
          {
            id: 'aadhaar-addr-7',
            requirement: 'any-one',
            label: {
              ta: 'பதிவு செய்யப்பட்ட வாடகை ஒப்பந்தம் அல்லது சொத்து வரி ரசீது (1 ஆண்டிற்குள்)',
              en: 'Registered Rent Agreement or Property Tax Receipt (within 1 year)',
            },
          },
        ],
        steps: [
          {
            ta: 'myaadhaar.uidai.gov.in இணையதளத்திற்குச் சென்று ஆதார் எண் மற்றும் OTP மூலம் உள்நுழையவும் (அல்லது ஆதார் மையத்திற்கு நேரில் செல்லவும்).',
            en: 'Log in at myaadhaar.uidai.gov.in using your Aadhaar number and OTP (or visit an Aadhaar Seva Kendra).',
          },
          {
            ta: '“Address Update” விருப்பத்தைத் தேர்ந்தெடுத்து புதிய முகவரியை தமிழ் மற்றும் ஆங்கிலத்தில் சரியாகப் பதிவிடவும்.',
            en: 'Select “Address Update” and carefully enter your new residential address.',
          },
          {
            ta: 'ஏற்றுக்கொள்ளப்படும் ஏதேனும் ஒரு முகவரிச் சான்றின் தெளிவான நகலைப் பதிவேற்றவும்.',
            en: 'Upload a clear scan of any one accepted Proof of Address document.',
          },
          {
            ta: 'கட்டணத்தைச் செலுத்தி SRN/URN எண்ணைப் பாதுகாத்து, புதுப்பிப்பு நிலையைச் சரிபார்க்கவும்.',
            en: 'Pay the prescribed fee and save the SRN/URN receipt to track approval.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'myAadhaar முகவரி மாற்ற இணையதளம்', en: 'myAadhaar Online Address Update' },
            url: 'https://myaadhaar.uidai.gov.in',
          },
          {
            label: { ta: 'UIDAI அதிகாரப்பூர்வ இணையதளம்', en: 'UIDAI Official Portal' },
            url: 'https://uidai.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'ஆதார் முகவரி மாற்ற ரேஷன் கார்டு, வாக்காளர் அட்டை, வங்கிப் புத்தகம், சமீபத்திய மின்சார ரசீது அல்லது கிராம ஊராட்சித் தலைவர் சான்றிதழ் ஆகியவற்றில் ஏதேனும் ஒன்று போதுமானது. கைபேசி இணைக்கப்பட்டிருந்தால் ஆன்லைனிலும் மாற்றலாம்.',
          en: 'To update your Aadhaar address, provide any one accepted proof such as Ration Card, Voter ID, Bank Passbook, recent utility bill, or a Village Panchayat Head certificate in UIDAI format.',
        },
      },
      dob: {
        changeType: 'dob',
        title: {
          ta: 'ஆதார் பிறந்த தேதி திருத்தம்',
          en: 'Aadhaar Date of Birth Correction',
        },
        mode: {
          ta: 'ஆதார் சேவா கேந்திரா (நேரடி அசல் சான்று சரிபார்ப்பு)',
          en: 'Aadhaar Seva Kendra (Original Document Verification)',
        },
        summary: {
          ta: 'ஆதாரில் பிறந்த தேதியைத் திருத்த பிறப்புச் சான்றிதழ், 10-ஆம் வகுப்பு மதிப்பெண் பட்டியல் அல்லது பாஸ்போர்ட் போன்ற அசல் பிறந்த தேதி சான்றுடன் ஆதார் மையத்திற்குச் செல்ல வேண்டும்.',
          en: 'To correct your Date of Birth in Aadhaar, visit an Aadhaar Seva Kendra with an original UIDAI-accepted Date of Birth proof such as a Birth Certificate, SSLC Marksheet, or Passport.',
        },
        eligibilityConditions: [
          {
            ta: 'UIDAI விதிகளின்படி பிறந்த தேதி திருத்தம் பொதுவாக வாழ்நாளில் ஒரு முறை மட்டுமே அனுமதிக்கப்படுகிறது.',
            en: 'Under UIDAI guidelines, Date of Birth correction is generally permitted only once in a lifetime.',
          },
          {
            ta: 'ஆவணத்தில் உள்ள பெயரும் ஆதாரில் உள்ள பெயரும் ஒத்துப்போக வேண்டும்.',
            en: 'The name on the Date of Birth document must match your name in Aadhaar.',
          },
        ],
        checklist: [
          {
            id: 'aadhaar-dob-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய ஆதார் அட்டை / ஆதார் எண்',
              en: 'Existing Aadhaar Card / Aadhaar Number',
            },
          },
          {
            id: 'aadhaar-dob-2',
            requirement: 'any-one',
            label: {
              ta: 'பிறப்புச் சான்றிதழ் (அரசு பதிவாளர் வழங்கியது)',
              en: 'Birth Certificate issued by Municipal / Birth Registrar',
            },
          },
          {
            id: 'aadhaar-dob-3',
            requirement: 'any-one',
            label: {
              ta: '10-ஆம் வகுப்பு (SSLC) சான்றிதழ் அல்லது அரசு வாரிய மதிப்பெண் பட்டியல்',
              en: 'SSLC Book / Class 10 Marksheet issued by Government Board',
            },
          },
          {
            id: 'aadhaar-dob-4',
            requirement: 'any-one',
            label: {
              ta: 'இந்திய பாஸ்போர்ட்',
              en: 'Indian Passport',
            },
          },
          {
            id: 'aadhaar-dob-5',
            requirement: 'any-one',
            label: {
              ta: 'பள்ளி மாற்றுச் சான்றிதழ் (TC / School Leaving Certificate)',
              en: 'School Leaving Certificate (SLC) / Transfer Certificate with Name & DoB',
            },
          },
        ],
        steps: [
          {
            ta: 'பிறப்புச் சான்றிதழ் அல்லது 10-ஆம் வகுப்பு சான்றிதழ் போன்ற அசல் ஆவணத்துடன் ஆதார் மையத்திற்குச் செல்லவும்.',
            en: 'Visit an Aadhaar Seva Kendra with your original Birth Certificate or SSLC/Passport proof.',
          },
          {
            ta: 'ஆதார் திருத்தப் படிவத்தில் சரியான பிறந்த தேதியை எழுதவும்.',
            en: 'Fill out the Aadhaar Update Form with the correct Date of Birth.',
          },
          {
            ta: 'அசல் ஆவண ஸ்கேன் மற்றும் பயோமெட்ரிக் சரிபார்ப்பை முடிக்கவும்.',
            en: 'Complete original document scanning and biometric authentication.',
          },
          {
            ta: 'URN ரசீதைப் பெற்று புதுப்பிப்பு நிலையை myaadhaar.uidai.gov.in-இல் பார்க்கவும்.',
            en: 'Collect the URN acknowledgement receipt and check status online at myaadhaar.uidai.gov.in.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'UIDAI அதிகாரப்பூர்வ இணையதளம்', en: 'UIDAI Official Portal' },
            url: 'https://uidai.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'ஆதாரில் பிறந்த தேதி திருத்த பிறப்புச் சான்றிதழ், பத்தாம் வகுப்பு சான்றிதழ், பாஸ்போர்ட் அல்லது பள்ளி மாற்றுச் சான்றிதழ் ஆகியவற்றில் ஏதேனும் ஒன்றின் அசல் நகலுடன் ஆதார் மையத்திற்குச் செல்லவும்.',
          en: 'To correct Date of Birth in Aadhaar, carry an original Birth Certificate, SSLC Marksheet, Passport, or School Transfer Certificate to an Aadhaar Seva Kendra.',
        },
      },
    },
  },
  {
    id: 'pan',
    name: {
      ta: 'பான் அட்டை (PAN)',
      en: 'PAN Card',
    },
    issuingAuthority: {
      ta: 'வருமான வரித் துறை (Protean NSDL / UTIITSL)',
      en: 'Income Tax Department (Protean NSDL / UTIITSL)',
    },
    shortDescription: {
      ta: 'வங்கி மற்றும் வரிச் சேவைகளுக்கான பான் அட்டை திருத்த வழிகாட்டி',
      en: 'Correction guide for PAN mobile, name, address, and date of birth',
    },
    primaryPortalUrl: 'https://www.incometax.gov.in',
    changes: {
      mobile: {
        changeType: 'mobile',
        title: {
          ta: 'பான் அட்டை கைபேசி எண் புதுப்பிப்பு',
          en: 'PAN Mobile Number Update',
        },
        mode: {
          ta: 'இணையம் வழியாக (Protean NSDL / UTIITSL — Aadhaar e-KYC)',
          en: 'Online via Protean (NSDL) or UTIITSL Portal',
        },
        summary: {
          ta: 'பான் விவரங்களில் கைபேசி எண்ணை மாற்ற ஆதாருடன் இணைக்கப்பட்ட e-KYC மூலம் இணையத்திலேயே ஆவண நகல் இன்றிப் புதுப்பிக்கலாம்.',
          en: 'You can update your mobile number in PAN records online through Protean (NSDL) or UTIITSL using Aadhaar e-KYC without submitting physical documents.',
        },
        eligibilityConditions: [
          {
            ta: 'தற்போதைய 10 இலக்க பான் எண் (PAN) இருக்க வேண்டும்.',
            en: 'You must hold a valid existing 10-character PAN.',
          },
          {
            ta: 'காகிதமில்லா ஆன்லைன் புதுப்பிப்பிற்கு ஆதாருடன் கைபேசி எண் இணைக்கப்பட்டிருக்க வேண்டும்.',
            en: 'For paperless online update, your Aadhaar must be linked to an active mobile number for OTP.',
          },
        ],
        checklist: [
          {
            id: 'pan-mob-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய பான் எண் / பான் அட்டை நகல்',
              en: 'Existing PAN Number / Copy of PAN Card',
            },
          },
          {
            id: 'pan-mob-2',
            requirement: 'mandatory',
            label: {
              ta: 'ஆதார் எண் (e-KYC சரிபார்ப்பிற்கு)',
              en: 'Aadhaar Number (for Aadhaar e-KYC / e-Sign verification)',
            },
          },
          {
            id: 'pan-mob-3',
            requirement: 'mandatory',
            label: {
              ta: 'புதிய கைபேசி எண் மற்றும் மின்னஞ்சல் (விருப்பத்திற்கு)',
              en: 'New active mobile number (and optional email ID)',
            },
          },
        ],
        steps: [
          {
            ta: 'Protean (onlineservices.nsdl.com) அல்லது UTIITSL (pan.utiitsl.com) இணையதளத்தில் “Changes or Correction in existing PAN Data” என்பதைத் தேர்ந்தெடுக்கவும்.',
            en: 'Visit Protean (onlineservices.nsdl.com) or UTIITSL (pan.utiitsl.com) and select “Changes or Correction in existing PAN Data”.',
          },
          {
            ta: 'உங்கள் பான் எண்ணை உள்ளிட்டு, தொலைபேசி எண் / மின்னஞ்சல் மாற்றப் பகுதியைத் தேர்ந்தெடுக்கவும்.',
            en: 'Enter your PAN and check the box for Telephone Number / Email ID update.',
          },
          {
            ta: 'ஆதார் e-KYC OTP சரிபார்ப்பை முடித்து விண்ணப்பத்தைச் சமர்ப்பிக்கவும்.',
            en: 'Verify via Aadhaar OTP e-KYC and submit the request.',
          },
          {
            ta: 'ஒப்புகை எண்ணை (Acknowledgement Number) சேமித்து நிலையைச் சரிபார்க்கவும்.',
            en: 'Save the 15-digit Acknowledgement Number to track update confirmation.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'வருமான வரித் துறை இணையதளம்', en: 'Income Tax e-Filing Portal' },
            url: 'https://www.incometax.gov.in',
          },
          {
            label: { ta: 'Protean (NSDL) PAN சேவைகள்', en: 'Protean (NSDL) PAN Correction' },
            url: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html',
          },
          {
            label: { ta: 'UTIITSL PAN சேவைகள்', en: 'UTIITSL PAN Portal' },
            url: 'https://www.pan.utiitsl.com',
          },
        ],
        voiceSummary: {
          ta: 'பான் அட்டையில் கைபேசி எண்ணை மாற்ற உங்கள் பான் எண் மற்றும் ஆதார் e-KYC மூலம் NSDL அல்லது UTIITSL இணையதளத்தில் ஆன்லைனிலேயே புதுப்பிக்கலாம்.',
          en: 'You can update your mobile number in PAN records online through Protean NSDL or UTIITSL portals using your existing PAN and Aadhaar e-KYC.',
        },
      },
      name: {
        changeType: 'name',
        title: {
          ta: 'பான் அட்டை பெயர் திருத்தம் / திருமணத்திற்குப் பின் பெயர் மாற்றம்',
          en: 'PAN Card Name Correction / Post-Marriage Change',
        },
        mode: {
          ta: 'இணையம் (Protean NSDL / UTIITSL) அல்லது இ-சேவை மையம்',
          en: 'Online (Protean NSDL / UTIITSL) or Authorized PAN Centre',
        },
        summary: {
          ta: 'சிறிய எழுத்துப் பிழை திருத்தத்திற்கு ஆதார் / வாக்காளர் அட்டை போதும்; திருமணத்திற்குப் பின் பெயர் மாற்றத்திற்கு திருமணச் சான்றிதழ் அல்லது அரசிதழ் அறிவிப்பு தேவை.',
          en: 'Minor spelling corrections require a valid photo ID like Aadhaar, whereas post-marriage or major name changes require a Marriage Certificate or Official Gazette publication.',
        },
        eligibilityConditions: [
          {
            ta: 'ஆதார் அட்டையில் உள்ள பெயருடன் ஒத்துப்போகும் வகையில் பான் பெயரைத் திருத்துவது வங்கி மற்றும் அரசு திட்டங்களுக்கு உதவும்.',
            en: 'Aligning your PAN name with your Aadhaar name ensures smooth PAN-Aadhaar linking and DBT benefits.',
          },
          {
            ta: 'முழுப் பெயர் மாற்றம் (திருமணம் அல்லாதவை) என்றால் அரசிதழ் (Official Gazette) வெளியீடு அவசியம்.',
            en: 'For a major name change unrelated to marriage, publication in the Official Gazette is mandatory.',
          },
        ],
        checklist: [
          {
            id: 'pan-name-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய பான் அட்டை நகல் (அல்லது பான் ஒதுக்கீட்டு கடிதம்)',
              en: 'Copy of existing PAN Card (or PAN allotment letter)',
            },
          },
          {
            id: 'pan-name-2',
            requirement: 'any-one',
            label: {
              ta: 'ஆதார் அட்டை (சரியான பெயருடன்)',
              en: 'Aadhaar Card showing correct name',
            },
          },
          {
            id: 'pan-name-3',
            requirement: 'any-one',
            label: {
              ta: 'திருமணச் சான்றிதழ் / திருமண அழைப்பிதழ் (திருமணத்திற்குப் பின் பெயர் மாற்றத்திற்கு)',
              en: 'Marriage Certificate or Marriage Invitation Card (for married women changing surname)',
            },
          },
          {
            id: 'pan-name-4',
            requirement: 'any-one',
            label: {
              ta: 'வாக்காளர் அடையாள அட்டை / பாஸ்போர்ட் (கணவர் பெயருடன் கூடிய பாஸ்போர்ட்)',
              en: 'Voter ID Card or Passport (including passport showing husband’s name)',
            },
          },
          {
            id: 'pan-name-5',
            requirement: 'any-one',
            label: {
              ta: 'அரசிதழ் அறிவிப்பு (Gazette Notification) அல்லது அரசிதழ் அதிகாரி சான்றிதழ்',
              en: 'Official Gazette Notification or Gazetted Officer Certificate',
            },
          },
        ],
        steps: [
          {
            ta: 'Protean (NSDL) அல்லது UTIITSL இணையதளத்தில் “Changes or Correction in existing PAN Data” படிவத்தைத் திறக்கவும்.',
            en: 'Open the “Changes or Correction in existing PAN Data” form on Protean (NSDL) or UTIITSL.',
          },
          {
            ta: 'பெயர் திருத்தப் பெட்டியைத் தேர்ந்தெடுத்து சரியான பெயரைப் பதிவிடவும்.',
            en: 'Tick the Name Correction checkbox and enter the corrected name.',
          },
          {
            ta: 'ஆதார் / திருமணச் சான்றிதழ் போன்ற ஆதார நகலைப் பதிவேற்றி e-Sign அல்லது ஆவண சமர்ப்பிப்பு செய்யவும்.',
            en: 'Upload the supporting proof (such as Aadhaar or Marriage Certificate) and complete e-Sign or document submission.',
          },
          {
            ta: 'கட்டணத்தைச் செலுத்தி ஒப்புகை ரசீதைப் பதிவிறக்கம் செய்யவும்.',
            en: 'Pay the prescribed fee and download the acknowledgement slip to track delivery of the updated PAN card.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'Protean (NSDL) PAN திருத்தம்', en: 'Protean (NSDL) PAN Correction' },
            url: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html',
          },
          {
            label: { ta: 'UTIITSL PAN திருத்தம்', en: 'UTIITSL PAN Portal' },
            url: 'https://www.pan.utiitsl.com',
          },
        ],
        voiceSummary: {
          ta: 'பான் அட்டையில் பெயர் திருத்த பழைய பான் நகலுடன் ஆதார் அட்டை, பாஸ்போர்ட் அல்லது திருமணச் சான்றிதழ் ஆகியவற்றில் ஏதேனும் ஒன்றை சமர்ப்பித்து NSDL அல்லது UTIITSL இணையதளத்தில் விண்ணப்பிக்கலாம்.',
          en: 'To correct your name on your PAN card, submit a copy of your existing PAN along with Aadhaar, Passport, or Marriage Certificate via Protean NSDL or UTIITSL.',
        },
      },
      address: {
        changeType: 'address',
        title: {
          ta: 'பான் அட்டை முகவரி மாற்றம்',
          en: 'PAN Address Update',
        },
        mode: {
          ta: 'இணையம் (Protean NSDL / UTIITSL) அல்லது PAN மையம்',
          en: 'Online via Protean NSDL / UTIITSL or PAN Centre',
        },
        summary: {
          ta: 'பான் அட்டை உங்கள் புதிய முகவரிக்கு வர, ஆதார் அல்லது ஏற்றுக்கொள்ளப்படும் முகவரிச் சான்றைப் பதிவேற்றி முகவரியைப் புதுப்பிக்கலாம்.',
          en: 'Update your communication address in PAN records online by submitting Aadhaar or any approved Proof of Address document.',
        },
        eligibilityConditions: [
          {
            ta: 'ஆதாரில் புதிய முகவரி ஏற்கனவே புதுப்பிக்கப்பட்டிருந்தால் Aadhaar e-KYC மூலம் மிக விரைவாக முகவரி மாற்றம் செய்யலாம்.',
            en: 'If your Aadhaar already carries the new address, updating via Aadhaar e-KYC is the fastest method.',
          },
        ],
        checklist: [
          {
            id: 'pan-addr-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய பான் அட்டை நகல்',
              en: 'Copy of existing PAN Card',
            },
          },
          {
            id: 'pan-addr-2',
            requirement: 'any-one',
            label: {
              ta: 'ஆதார் அட்டை (புதிய முகவரியுடன்)',
              en: 'Aadhaar Card with updated address',
            },
          },
          {
            id: 'pan-addr-3',
            requirement: 'any-one',
            label: {
              ta: 'வாக்காளர் அடையாள அட்டை / பாஸ்போர்ட் / ஓட்டுநர் உரிமம்',
              en: 'Voter ID / Passport / Driving Licence',
            },
          },
          {
            id: 'pan-addr-4',
            requirement: 'any-one',
            label: {
              ta: 'மின்சாரம் / குடிநீர் / எரிவாயு ரசீது (3 மாதங்களுக்குள்)',
              en: 'Electricity, Water, or Piped Gas Bill (not older than 3 months)',
            },
          },
          {
            id: 'pan-addr-5',
            requirement: 'any-one',
            label: {
              ta: 'வங்கி கணக்கு அறிக்கை அல்லது அஞ்சலக சேமிப்புப் புத்தகம்',
              en: 'Bank Account Statement or Post Office Passbook',
            },
          },
        ],
        steps: [
          {
            ta: 'Protean (NSDL) அல்லது UTIITSL இணையதளத்தில் “Address Update” அல்லது “Correction in PAN Data” என்பதைத் தேர்ந்தெடுக்கவும்.',
            en: 'Go to Protean (NSDL) or UTIITSL and choose “Address Update” or “Changes/Correction in PAN Data”.',
          },
          {
            ta: 'புதிய முகவரியை முழுமையாகப் பதிவிட்டு முகவரிச் சான்றைப் பதிவேற்றவும் (அல்லது Aadhaar e-KYC தேர்ந்தெடுக்கவும்).',
            en: 'Enter your complete new address and upload a Proof of Address (or use Aadhaar e-KYC).',
          },
          {
            ta: 'OTP சரிபார்ப்பு முடித்து விண்ணப்பத்தைச் சமர்ப்பித்து ஒப்புகை எண்ணைச் சேமிக்கவும்.',
            en: 'Complete OTP verification, submit, and save your acknowledgement number.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'Protean (NSDL) முகவரி மாற்றம்', en: 'Protean (NSDL) PAN Services' },
            url: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html',
          },
          {
            label: { ta: 'UTIITSL PAN சேவைகள்', en: 'UTIITSL PAN Services' },
            url: 'https://www.pan.utiitsl.com',
          },
        ],
        voiceSummary: {
          ta: 'பான் முகவரி மாற்ற பழைய பான் நகலுடன் ஆதார் அட்டை, வாக்காளர் அட்டை, வங்கி அறிக்கை அல்லது சமீபத்திய மின்சார ரசீது ஆகியவற்றில் ஏதேனும் ஒன்று தேவை.',
          en: 'To update your PAN communication address, provide your existing PAN copy with any one address proof such as Aadhaar, Voter ID, Bank Statement, or a recent utility bill.',
        },
      },
      dob: {
        changeType: 'dob',
        title: {
          ta: 'பான் அட்டை பிறந்த தேதி திருத்தம்',
          en: 'PAN Card Date of Birth Correction',
        },
        mode: {
          ta: 'இணையம் (Protean NSDL / UTIITSL) அல்லது PAN மையம்',
          en: 'Online via Protean NSDL / UTIITSL or Authorized PAN Centre',
        },
        summary: {
          ta: 'பான் அட்டையில் பிறந்த தேதி தவறாக இருந்தால் ஆதார், பிறப்புச் சான்றிதழ் அல்லது 10-ஆம் வகுப்பு சான்றிதழ் சமர்ப்பித்துத் திருத்தலாம்.',
          en: 'Correct an incorrect Date of Birth on your PAN card by submitting Aadhaar, Birth Certificate, Matriculation Certificate, or Passport.',
        },
        eligibilityConditions: [
          {
            ta: 'ஆதாரில் உள்ள பிறந்த தேதியும் பானில் உள்ள பிறந்த தேதியும் ஒன்றாக இருக்க வேண்டும்.',
            en: 'Your Date of Birth in PAN should match your Aadhaar record for seamless verification.',
          },
        ],
        checklist: [
          {
            id: 'pan-dob-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய பான் அட்டை நகல்',
              en: 'Copy of existing PAN Card',
            },
          },
          {
            id: 'pan-dob-2',
            requirement: 'any-one',
            label: {
              ta: 'ஆதார் அட்டை (சரியான பிறந்த தேதியுடன்)',
              en: 'Aadhaar Card with correct Date of Birth',
            },
          },
          {
            id: 'pan-dob-3',
            requirement: 'any-one',
            label: {
              ta: 'நகராட்சி / ஊராட்சி பிறப்புச் சான்றிதழ்',
              en: 'Birth Certificate issued by Municipal Authority / Registrar',
            },
          },
          {
            id: 'pan-dob-4',
            requirement: 'any-one',
            label: {
              ta: '10-ஆம் வகுப்பு (SSLC) சான்றிதழ் / பள்ளி மாற்றுச் சான்றிதழ்',
              en: 'Matriculation Certificate / School Leaving Certificate',
            },
          },
          {
            id: 'pan-dob-5',
            requirement: 'any-one',
            label: {
              ta: 'இந்திய பாஸ்போர்ட் / அரசு புகைப்பட அடையாள அட்டை',
              en: 'Indian Passport or Central/State Government Photo ID Card',
            },
          },
        ],
        steps: [
          {
            ta: 'Protean (NSDL) அல்லது UTIITSL இணையதளத்தில் PAN திருத்தப் படிவத்தைத் தேர்ந்தெடுக்கவும்.',
            en: 'Select the PAN Correction form on Protean (NSDL) or UTIITSL portal.',
          },
          {
            ta: 'பிறந்த தேதி திருத்தப் பெட்டியைத் தேர்ந்தெடுத்து சரியான தேதியைப் பதிவிடவும்.',
            en: 'Check the Date of Birth box and enter the correct date.',
          },
          {
            ta: 'பிறப்புச் சான்றிதழ், ஆதார் அல்லது 10-ஆம் வகுப்பு சான்றிதழ் நகலைப் பதிவேற்றி விண்ணப்பத்தைச் சமர்ப்பிக்கவும்.',
            en: 'Upload any one accepted Date of Birth proof, pay the prescribed fee, and submit.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'Protean (NSDL) PAN திருத்தம்', en: 'Protean (NSDL) PAN Portal' },
            url: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html',
          },
          {
            label: { ta: 'UTIITSL PAN சேவைகள்', en: 'UTIITSL PAN Portal' },
            url: 'https://www.pan.utiitsl.com',
          },
        ],
        voiceSummary: {
          ta: 'பான் அட்டையில் பிறந்த தேதி திருத்த பழைய பான் நகலுடன் ஆதார், பிறப்புச் சான்றிதழ், பத்தாம் வகுப்பு சான்றிதழ் அல்லது பாஸ்போர்ட் ஆகியவற்றில் ஏதேனும் ஒன்று தேவை.',
          en: 'To correct Date of Birth on your PAN card, submit your existing PAN copy along with Aadhaar, Birth Certificate, SSLC Certificate, or Passport.',
        },
      },
    },
  },
  {
    id: 'voter-id',
    name: {
      ta: 'வாக்காளர் அடையாள அட்டை (Voter ID)',
      en: 'Voter ID Card (EPIC)',
    },
    issuingAuthority: {
      ta: 'இந்திய தேர்தல் ஆணையம் (ECI – படிவம் 8)',
      en: 'Election Commission of India (ECI – Form 8)',
    },
    shortDescription: {
      ta: 'படிவம் 8 மூலம் கைபேசி எண், பெயர், முகவரி மற்றும் பிறந்த தேதி திருத்தம்',
      en: 'Form 8 guide for mobile, name, address shifting, and date of birth updates',
    },
    primaryPortalUrl: 'https://voters.eci.gov.in',
    changes: {
      mobile: {
        changeType: 'mobile',
        title: {
          ta: 'வாக்காளர் அட்டையில் கைபேசி எண் இணைப்பு / மாற்றம்',
          en: 'Voter ID Mobile Number Linking / Update',
        },
        mode: {
          ta: 'இணையம் (voters.eci.gov.in / Voter Helpline App — படிவம் 8)',
          en: 'Online via Voters’ Service Portal (Form 8) or Voter Helpline App',
        },
        summary: {
          ta: 'இந்திய தேர்தல் ஆணையத்தின் படிவம் 8 (Form 8) மூலம் வாக்காளர் அட்டையுடன் உங்கள் கைபேசி எண்ணை எளிதாக இணைக்கலாம் அல்லது மாற்றலாம்.',
          en: 'You can link or update your mobile number on your Electoral Photo Identity Card (EPIC) online for free using ECI Form 8 so you can download e-EPIC.',
        },
        eligibilityConditions: [
          {
            ta: 'வாக்காளர் பட்டியலில் உங்கள் பெயர் மற்றும் EPIC எண் பதிவு செய்யப்பட்டிருக்க வேண்டும்.',
            en: 'You must be a registered voter with a valid EPIC number.',
          },
          {
            ta: 'கட்டணம் ஏதுமில்லை — தேர்தல் ஆணைய சேவை முற்றிலும் இலவசம்.',
            en: 'This service is completely free of cost on the official ECI portal.',
          },
        ],
        checklist: [
          {
            id: 'voter-mob-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய வாக்காளர் அடையாள அட்டை எண் (EPIC Number)',
              en: 'Existing Voter ID (EPIC) Number',
            },
          },
          {
            id: 'voter-mob-2',
            requirement: 'mandatory',
            label: {
              ta: 'செயல்பாட்டில் உள்ள கைபேசி எண் (OTP சரிபார்ப்பிற்கு)',
              en: 'Active mobile number for OTP verification',
            },
            note: {
              ta: 'கைபேசி எண் இணைப்பிற்கு மட்டும் தனி ஆவணப் பதிவேற்றம் தேவையில்லை.',
              en: 'No separate supporting document upload is required for mobile number update alone.',
            },
          },
        ],
        steps: [
          {
            ta: 'voters.eci.gov.in இணையதளத்திற்குச் சென்று உங்கள் கைபேசி எண் மூலம் கணக்கைத் தொடங்கி உள்நுழையவும்.',
            en: 'Visit voters.eci.gov.in and log in (or sign up) using your mobile number.',
          },
          {
            ta: '“Fill Form 8” என்பதைத் தேர்ந்தெடுத்து “Correction of Entries in Existing Electoral Roll” என்பதைக் கிளிக் செய்யவும்.',
            en: 'Choose “Fill Form 8” and select “Correction of Entries in Existing Electoral Roll”.',
          },
          {
            ta: '“Mobile Number” விருப்பத்தைத் தேர்ந்தெடுத்து உங்கள் புதிய கைபேசி எண்ணை OTP மூலம் உறுதிசெய்து சமர்ப்பிக்கவும்.',
            en: 'Tick “Mobile Number”, verify the new number via OTP, and submit the form.',
          },
          {
            ta: 'குறிப்பு எண்ணை (Reference ID) வைத்து நிலையைக் கண்காணிக்கவும்; அங்கீகரிக்கப்பட்ட பின் e-EPIC பதிவிறக்கம் செய்யலாம்.',
            en: 'Track status using the generated Reference ID; once approved, you can download e-EPIC online.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'தேர்தல் ஆணைய வாக்காளர் சேவை இணையதளம்', en: 'ECI Voters’ Service Portal (Form 8)' },
            url: 'https://voters.eci.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'வாக்காளர் அட்டையில் கைபேசி எண்ணை இணைக்க voters.eci.gov.in இணையதளத்தில் படிவம் 8 மூலம் உங்கள் EPIC எண் மற்றும் கைபேசி OTP கொடுத்து இலவசமாகப் புதுப்பிக்கலாம்.',
          en: 'To link or update your mobile number in your Voter ID, submit Form 8 for free on voters.eci.gov.in using your EPIC number and OTP verification.',
        },
      },
      name: {
        changeType: 'name',
        title: {
          ta: 'வாக்காளர் அட்டை பெயர் திருத்தம் (படிவம் 8)',
          en: 'Voter ID Name Correction (Form 8)',
        },
        mode: {
          ta: 'இணையம் (voters.eci.gov.in — படிவம் 8) அல்லது BLO அலுவலர்',
          en: 'Online via Voters’ Service Portal (Form 8) or Booth Level Officer (BLO)',
        },
        summary: {
          ta: 'வாக்காளர் அட்டையில் பெயர் எழுத்துப் பிழை அல்லது திருமணத்திற்குப் பின் பெயர் மாற்றத்திற்கு படிவம் 8 உடன் சுய கையொப்பமிட்ட அடையாளச் சான்றைப் பதிவேற்றவும்.',
          en: 'Submit ECI Form 8 online along with a self-attested copy of any approved name proof document to correct your name on the electoral roll.',
        },
        eligibilityConditions: [
          {
            ta: 'சுய கையொப்பமிட்ட (Self-attested) தெளிவான ஆவண நகலைப் பதிவேற்ற வேண்டும்.',
            en: 'A clear, self-attested scan of one approved identity proof must be uploaded.',
          },
        ],
        checklist: [
          {
            id: 'voter-name-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய வாக்காளர் அட்டை எண் (EPIC Number)',
              en: 'Existing Voter ID (EPIC) Number',
            },
          },
          {
            id: 'voter-name-2',
            requirement: 'any-one',
            label: {
              ta: 'ஆதார் அட்டை (சரியான பெயருடன்)',
              en: 'Aadhaar Card showing correct name',
            },
          },
          {
            id: 'voter-name-3',
            requirement: 'any-one',
            label: {
              ta: 'பான் அட்டை / ஓட்டுநர் உரிமம் / இந்திய பாஸ்போர்ட்',
              en: 'PAN Card / Driving Licence / Indian Passport',
            },
          },
          {
            id: 'voter-name-4',
            requirement: 'any-one',
            label: {
              ta: '10-ஆம் / 12-ஆம் வகுப்பு மதிப்பெண் பட்டியல் அல்லது பள்ளி சான்றிதழ்',
              en: 'Class 10 / Class 12 Marksheet or School Leaving Certificate',
            },
          },
          {
            id: 'voter-name-5',
            requirement: 'any-one',
            label: {
              ta: 'திருமணச் சான்றிதழ் (திருமணத்திற்குப் பின் பெயர் மாற்றத்திற்கு)',
              en: 'Marriage Certificate (for post-marriage name change)',
            },
          },
        ],
        steps: [
          {
            ta: 'voters.eci.gov.in இணையதளத்தில் உள்நுழைந்து படிவம் 8 (Form 8) தேர்ந்தெடுக்கவும்.',
            en: 'Log in at voters.eci.gov.in and open Form 8.',
          },
          {
            ta: '“Correction of Entries” தேர்வு செய்து “Name” பெட்டியைத் தேர்ந்தெடுத்து சரியான பெயரைப் பதிவிடவும்.',
            en: 'Select “Correction of Entries”, tick “Name”, and enter your correct name.',
          },
          {
            ta: 'சுய கையொப்பமிட்ட அடையாளச் சான்றைப் பதிவேற்றிச் சமர்ப்பிக்கவும்.',
            en: 'Upload a self-attested copy of your supporting name proof and submit.',
          },
          {
            ta: 'BLO சரிபார்ப்புக்குப் பின் திருத்தப்பட்ட பெயர் வாக்காளர் பட்டியலில் புதுப்பிக்கப்படும்.',
            en: 'After Booth Level Officer (BLO) verification, your corrected name will appear on the electoral roll.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'ECI வாக்காளர் சேவை இணையதளம் (படிவம் 8)', en: 'ECI Voters’ Service Portal (Form 8)' },
            url: 'https://voters.eci.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'வாக்காளர் அட்டையில் பெயர் திருத்த படிவம் 8 உடன் ஆதார், பான், பாஸ்போர்ட், பத்தாம் வகுப்பு சான்றிதழ் அல்லது திருமணச் சான்றிதழ் ஆகியவற்றில் ஏதேனும் ஒன்றைப் பதிவேற்றவும்.',
          en: 'To correct your name in your Voter ID, submit Form 8 on voters.eci.gov.in with any one self-attested proof such as Aadhaar, PAN, Passport, Class 10 certificate, or Marriage Certificate.',
        },
      },
      address: {
        changeType: 'address',
        title: {
          ta: 'வாக்காளர் அட்டை முகவரி மாற்றம் / தொகுதி மாற்றம் (படிவம் 8)',
          en: 'Voter ID Address Update / Shifting of Residence (Form 8)',
        },
        mode: {
          ta: 'இணையம் (voters.eci.gov.in — படிவம் 8) அல்லது BLO அலுவலர்',
          en: 'Online via Voters’ Service Portal (Form 8) or Booth Level Officer (BLO)',
        },
        summary: {
          ta: 'புதிய ஊருக்கு அல்லது புதிய முகவரிக்குக் குடிபெயர்ந்தால் படிவம் 8-இல் “Shifting of Residence” மூலம் புதிய முகவரிச் சான்றுடன் மாற்றலாம்.',
          en: 'If you have moved to a new home or constituency, use the “Shifting of Residence” option in ECI Form 8 with one self-attested Proof of Address.',
        },
        eligibilityConditions: [
          {
            ta: 'நீங்கள் தற்போது வசிக்கும் புதிய முகவரிக்கான சான்று அவசியம்.',
            en: 'You must be ordinarily resident at the new address and provide a self-attested proof.',
          },
        ],
        checklist: [
          {
            id: 'voter-addr-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய வாக்காளர் அட்டை எண் (EPIC Number)',
              en: 'Existing Voter ID (EPIC) Number',
            },
          },
          {
            id: 'voter-addr-2',
            requirement: 'any-one',
            label: {
              ta: 'ஆதார் அட்டை (புதிய முகவரியுடன்)',
              en: 'Aadhaar Card with new address',
            },
          },
          {
            id: 'voter-addr-3',
            requirement: 'any-one',
            label: {
              ta: 'குடிநீர் / மின்சாரம் / எரிவாயு இணைப்பு ரசீது (குறைந்தது 1 ஆண்டு)',
              en: 'Water / Electricity / Gas Connection Bill (at least 1 year old)',
            },
          },
          {
            id: 'voter-addr-4',
            requirement: 'any-one',
            label: {
              ta: 'தேசியமயமாக்கப்பட்ட வங்கி அல்லது அஞ்சலக சேமிப்புப் புத்தகம்',
              en: 'Current Passbook of Nationalized/Scheduled Bank or Post Office',
            },
          },
          {
            id: 'voter-addr-5',
            requirement: 'any-one',
            label: {
              ta: 'இந்திய பாஸ்போர்ட் / வருவாய்த் துறை பட்டா / வாடகை ஒப்பந்தம்',
              en: 'Indian Passport / Revenue Land Patta / Registered Rent or Sale Deed',
            },
          },
        ],
        steps: [
          {
            ta: 'voters.eci.gov.in-இல் உள்நுழைந்து படிவம் 8 (Form 8) திறக்கவும்.',
            en: 'Log in at voters.eci.gov.in and open Form 8.',
          },
          {
            ta: '“Shifting of Residence” (தொகுதிக்குள் அல்லது வேறு தொகுதிக்கு) என்பதைத் தேர்ந்தெடுக்கவும்.',
            en: 'Choose “Shifting of Residence” (within constituency or outside constituency).',
          },
          {
            ta: 'புதிய முகவரியை முழுமையாகப் பதிவிட்டு சுய கையொப்பமிட்ட முகவரிச் சான்றைப் பதிவேற்றவும்.',
            en: 'Enter your full new address and upload a self-attested Proof of Address.',
          },
          {
            ta: 'சமர்ப்பித்த பின் குறிப்பு எண்ணைக் கொண்டு BLO சரிபார்ப்பு நிலையைக் கண்காணிக்கவும்.',
            en: 'Submit and track BLO verification using your Reference ID.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'ECI வாக்காளர் சேவை இணையதளம்', en: 'ECI Voters’ Service Portal' },
            url: 'https://voters.eci.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'வாக்காளர் அட்டை முகவரி மாற்ற படிவம் 8-இல் Shifting of Residence தேர்ந்தெடுத்து, ஆதார், வங்கிப் புத்தகம், மின்சார ரசீது, பட்டா அல்லது வாடகை ஒப்பந்தம் ஆகியவற்றில் ஏதேனும் ஒன்றைப் பதிவேற்றவும்.',
          en: 'To change your address on your Voter ID, select Shifting of Residence in Form 8 on voters.eci.gov.in and upload any one proof such as Aadhaar, Bank Passbook, utility bill, land patta, or rent deed.',
        },
      },
      dob: {
        changeType: 'dob',
        title: {
          ta: 'வாக்காளர் அட்டை பிறந்த தேதி / வயது திருத்தம் (படிவம் 8)',
          en: 'Voter ID Date of Birth / Age Correction (Form 8)',
        },
        mode: {
          ta: 'இணையம் (voters.eci.gov.in — படிவம் 8)',
          en: 'Online via Voters’ Service Portal (Form 8)',
        },
        summary: {
          ta: 'வாக்காளர் பட்டியலில் உள்ள பிறந்த தேதி அல்லது வயதுப் பிழையைத் திருத்த படிவம் 8 உடன் பிறந்த தேதி சான்றைப் பதிவேற்றவும்.',
          en: 'Correct your Date of Birth or age entry in the electoral roll by submitting Form 8 with one self-attested age/DOB proof.',
        },
        eligibilityConditions: [
          {
            ta: 'வயது குறைந்தது 18 பூர்த்தியாகியிருக்க வேண்டும்.',
            en: 'Applicant must meet the minimum voting age of 18 years.',
          },
        ],
        checklist: [
          {
            id: 'voter-dob-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய வாக்காளர் அட்டை எண் (EPIC Number)',
              en: 'Existing Voter ID (EPIC) Number',
            },
          },
          {
            id: 'voter-dob-2',
            requirement: 'any-one',
            label: {
              ta: 'பிறப்புச் சான்றிதழ் (நகராட்சி / பிறப்பு-இறப்பு பதிவாளர்)',
              en: 'Birth Certificate issued by Municipal Authority or Registrar',
            },
          },
          {
            id: 'voter-dob-3',
            requirement: 'any-one',
            label: {
              ta: 'ஆதார் அட்டை / பான் அட்டை / ஓட்டுநர் உரிமம்',
              en: 'Aadhaar Card / PAN Card / Driving Licence',
            },
          },
          {
            id: 'voter-dob-4',
            requirement: 'any-one',
            label: {
              ta: '10-ஆம் அல்லது 12-ஆம் வகுப்பு கல்வி வாரிய சான்றிதழ் / பாஸ்போர்ட்',
              en: 'Class 10 or Class 12 Board Certificate / Indian Passport',
            },
          },
        ],
        steps: [
          {
            ta: 'voters.eci.gov.in இணையதளத்தில் படிவம் 8 திறந்து “Correction of Entries” என்பதைத் தேர்ந்தெடுக்கவும்.',
            en: 'Open Form 8 on voters.eci.gov.in and choose “Correction of Entries”.',
          },
          {
            ta: '“Date of Birth / Age” விருப்பத்தைத் தேர்ந்தெடுத்து சரியான பிறந்த தேதியைப் பதிவிடவும்.',
            en: 'Select “Date of Birth / Age” and enter your verified birth date.',
          },
          {
            ta: 'சுய கையொப்பமிட்ட பிறந்த தேதி சான்றைப் பதிவேற்றிச் சமர்ப்பிக்கவும்.',
            en: 'Upload a self-attested age proof document and submit.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'ECI வாக்காளர் சேவை இணையதளம்', en: 'ECI Voters’ Service Portal' },
            url: 'https://voters.eci.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'வாக்காளர் அட்டையில் பிறந்த தேதி திருத்த படிவம் 8 உடன் பிறப்புச் சான்றிதழ், ஆதார், பான் அட்டை, பத்தாம் வகுப்பு சான்றிதழ் அல்லது பாஸ்போர்ட் ஆகியவற்றில் ஏதேனும் ஒன்றைப் பதிவேற்றவும்.',
          en: 'To correct Date of Birth on your Voter ID, submit Form 8 with any one proof such as Birth Certificate, Aadhaar, PAN, Class 10 certificate, or Passport.',
        },
      },
    },
  },
  {
    id: 'ration-card',
    name: {
      ta: 'குடும்ப அட்டை (தமிழ்நாடு ரேஷன் கார்டு)',
      en: 'Tamil Nadu Smart Ration Card',
    },
    issuingAuthority: {
      ta: 'தமிழ்நாடு பொது விநியோகத் திட்டம் (TNPDS)',
      en: 'Tamil Nadu Public Distribution System (TNPDS)',
    },
    shortDescription: {
      ta: 'TNPDS ஸ்மார்ட் குடும்ப அட்டை திருத்தம் மற்றும் முகவரி மாற்ற வழிகாட்டி',
      en: 'TNPDS smart family card update guide for mobile, name, address, and DOB',
    },
    primaryPortalUrl: 'https://www.tnpds.gov.in',
    changes: {
      mobile: {
        changeType: 'mobile',
        title: {
          ta: 'குடும்ப அட்டை கைபேசி எண் மாற்றம்',
          en: 'Ration Card Registered Mobile Number Update',
        },
        mode: {
          ta: 'இணையம் (பழைய எண் இருந்தால்) அல்லது வட்ட வழங்கல் அலுவலகம் (TSO)',
          en: 'Online on TNPDS (if old mobile works) or Taluk Supply Office (TSO)',
        },
        summary: {
          ta: 'பழைய கைபேசி எண் செயல்பாட்டில் இருந்தால் tnpds.gov.in-இல் மாற்றலாம். பழைய எண் தொலைந்துவிட்டால் அல்லது செயல்படாமல் இருந்தால் வட்ட வழங்கல் அலுவலரிடம் (TSO) கோரிக்கைக் கடிதம் அளிக்க வேண்டும்.',
          en: 'If you have access to your old mobile number, update it after OTP login on tnpds.gov.in. If your old number is lost or inactive, submit a written request to your local Taluk Supply Officer (TSO).',
        },
        eligibilityConditions: [
          {
            ta: 'குடும்பத் தலைவரின் பெயரில் தமிழ்நாடு ஸ்மார்ட் குடும்ப அட்டை இருக்க வேண்டும்.',
            en: 'You must hold a valid Tamil Nadu Smart Family Card.',
          },
          {
            ta: 'பழைய எண் இல்லையென்றால் TNPDS ஆன்லைன் OTP வராது; எனவே TSO / இ-சேவை வழியாக நேரடி விண்ணப்பம் அவசியம்.',
            en: 'Because TNPDS login relies on OTP, lost mobile numbers must be updated through the Taluk Supply Officer (TSO).',
          },
        ],
        checklist: [
          {
            id: 'ration-mob-1',
            requirement: 'mandatory',
            label: {
              ta: 'ஸ்மார்ட் குடும்ப அட்டை நகல் (குடும்ப அட்டை எண் & நியாய விலைக் கடை எண்)',
              en: 'Photocopy of Smart Ration Card (with Family Card / UFC Number & Fair Price Shop Code)',
            },
          },
          {
            id: 'ration-mob-2',
            requirement: 'mandatory',
            label: {
              ta: 'குடும்பத் தலைவரின் ஆதார் அட்டை நகல்',
              en: 'Photocopy of Family Head’s Aadhaar Card',
            },
          },
          {
            id: 'ration-mob-3',
            requirement: 'mandatory',
            label: {
              ta: 'வட்ட வழங்கல் அலுவலருக்கு (TSO) எழுதிய கோரிக்கைக் கடிதம் (பழைய எண் இல்லையெனில்)',
              en: 'Signed requisition letter to Taluk Supply Officer (if old mobile number is inactive)',
            },
          },
          {
            id: 'ration-mob-4',
            requirement: 'mandatory',
            label: {
              ta: 'புதிதாக இணைக்க வேண்டிய செயல்பாட்டில் உள்ள கைபேசி எண்',
              en: 'New active mobile number to be linked',
            },
          },
        ],
        steps: [
          {
            ta: 'பழைய எண் செயல்பாட்டில் இருந்தால்: tnpds.gov.in-இல் OTP மூலம் உள்நுழைந்து சுயவிவரத்தில் (Profile) கைபேசி எண்ணைப் புதுப்பிக்கவும்.',
            en: 'If old number works: Log in at tnpds.gov.in with OTP and update your mobile number under Smart Card Services.',
          },
          {
            ta: 'பழைய எண் இல்லையென்றால்: குடும்ப அட்டை எண், நியாய விலைக் கடை எண் மற்றும் புதிய கைபேசி எண் குறிப்பிட்டு TSO-வுக்கு கோரிக்கைக் கடிதம் எழுதவும்.',
            en: 'If old number is lost: Write a request letter to your Taluk Supply Officer mentioning your card number, ration shop code, and new mobile number.',
          },
          {
            ta: 'ஸ்மார்ட் கார்டு மற்றும் குடும்பத் தலைவர் ஆதார் நகலை இணைத்து வட்ட வழங்கல் அலுவலகத்தில் சமர்ப்பிக்கவும்.',
            en: 'Attach photocopies of your Smart Ration Card and Family Head’s Aadhaar and submit at the Taluk Supply Office.',
          },
          {
            ta: 'அதிகாரி புதுப்பித்த பின் புதிய கைபேசி எண்ணில் TNPDS OTP பெற்று உள்நுழையலாம்.',
            en: 'Once approved by the TSO, your new number will start receiving TNPDS OTPs.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'தமிழ்நாடு பொது விநியோகத் திட்ட இணையதளம் (TNPDS)', en: 'TNPDS Official Portal' },
            url: 'https://www.tnpds.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'குடும்ப அட்டையில் கைபேசி எண் மாற்ற பழைய எண் இருந்தால் tnpds.gov.in இணையதளத்தில் மாற்றலாம். பழைய எண் இல்லையென்றால் ஸ்மார்ட் கார்டு நகல், குடும்பத் தலைவர் ஆதார் நகல் மற்றும் கோரிக்கைக் கடிதத்துடன் வட்ட வழங்கல் அலுவலகத்தில் சமர்ப்பிக்கவும்.',
          en: 'To change your Tamil Nadu Ration Card mobile number, update it on tnpds.gov.in if your old number works. If lost, submit a request letter with your Smart Card copy and Family Head Aadhaar copy at the Taluk Supply Office.',
        },
      },
      name: {
        changeType: 'name',
        title: {
          ta: 'குடும்ப அட்டை பெயர் திருத்தம் / உறுப்பினர் விவரத் திருத்தம்',
          en: 'Ration Card Name Correction',
        },
        mode: {
          ta: 'இணையம் (tnpds.gov.in) அல்லது அரசு இ-சேவை மையம்',
          en: 'Online via TNPDS Portal or Tamil Nadu e-Sevai Centre',
        },
        summary: {
          ta: 'குடும்ப அட்டையில் உறுப்பினர் பெயர் எழுத்துப் பிழை திருத்த tnpds.gov.in இணையதளத்தில் ஆதார் நகலைப் பதிவேற்றி விண்ணப்பிக்கலாம்.',
          en: 'Submit a member name correction request online at tnpds.gov.in by uploading the member’s Aadhaar card reflecting the correct spelling.',
        },
        eligibilityConditions: [
          {
            ta: 'குடும்ப அட்டையுடன் இணைக்கப்பட்ட கைபேசி எண் OTP உள்நுழைவிற்குத் தேவை.',
            en: 'Registered mobile number is required for OTP login on TNPDS.',
          },
          {
            ta: 'திருத்த வேண்டிய பெயர் உறுப்பினரின் ஆதார் அட்டையில் சரியாக இருக்க வேண்டும்.',
            en: 'The member’s Aadhaar card should already show the correct name.',
          },
        ],
        checklist: [
          {
            id: 'ration-name-1',
            requirement: 'mandatory',
            label: {
              ta: 'சரியான பெயர் கொண்ட உறுப்பினரின் ஆதார் அட்டை நகல்',
              en: 'Member’s Aadhaar Card showing the correct name',
            },
          },
          {
            id: 'ration-name-2',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய ஸ்மார்ட் குடும்ப அட்டை விவரம்',
              en: 'Existing Smart Ration Card details',
            },
          },
          {
            id: 'ration-name-3',
            requirement: 'any-one',
            label: {
              ta: 'பிறப்புச் சான்றிதழ் / பள்ளி மாற்றுச் சான்றிதழ் (TC) / 10-ஆம் வகுப்பு சான்றிதழ்',
              en: 'Birth Certificate / School TC / Class 10 Marksheet (additional proof if needed)',
            },
          },
          {
            id: 'ration-name-4',
            requirement: 'any-one',
            label: {
              ta: 'திருமணச் சான்றிதழ் / வாக்காளர் அட்டை / பாஸ்போர்ட்',
              en: 'Marriage Certificate / Voter ID / Passport',
            },
          },
        ],
        steps: [
          {
            ta: 'tnpds.gov.in இணையதளத்தில் பதிவு செய்யப்பட்ட கைபேசி எண் மற்றும் OTP மூலம் உள்நுழையவும்.',
            en: 'Log in to tnpds.gov.in using your registered mobile number and OTP.',
          },
          {
            ta: '“மின்னணு அட்டை தொடர்பான சேவைகள்” கீழ் உறுப்பினர் விவரத் திருத்தம் என்பதைத் தேர்ந்தெடுக்கவும்.',
            en: 'Under “Smart Card Related Services”, select the member details correction option.',
          },
          {
            ta: 'சரியான பெயரை தமிழ் மற்றும் ஆங்கிலத்தில் பதிவிட்டு ஆதார் நகலைப் பதிவேற்றவும்.',
            en: 'Enter the corrected name and upload a clear copy of the supporting Aadhaar card.',
          },
          {
            ta: 'குறிப்பு எண்ணைக் குறித்துக்கொண்டு “அட்டை விண்ணப்ப நிலை” மூலம் TSO ஒப்புதலைப் பார்க்கவும்.',
            en: 'Note the Reference Number and track TSO approval under “Smart Card Application Status”.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'TNPDS ஸ்மார்ட் கார்டு சேவைகள்', en: 'TNPDS Smart Card Services' },
            url: 'https://www.tnpds.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'குடும்ப அட்டையில் பெயர் திருத்த tnpds.gov.in இணையதளத்தில் உள்நுழைந்து, சரியான பெயர் கொண்ட ஆதார் நகலைப் பதிவேற்றி விண்ணப்பிக்கலாம்.',
          en: 'To correct a name on your Tamil Nadu Ration Card, log in to tnpds.gov.in and upload the member’s Aadhaar card showing the correct name.',
        },
      },
      address: {
        changeType: 'address',
        title: {
          ta: 'குடும்ப அட்டை முகவரி மாற்றம்',
          en: 'Ration Card Address Change',
        },
        mode: {
          ta: 'இணையம் (tnpds.gov.in) அல்லது இ-சேவை மையம்',
          en: 'Online via TNPDS Portal or e-Sevai Centre',
        },
        summary: {
          ta: 'புதிய முகவரிக்குக் குடிபெயர்ந்தால் tnpds.gov.in இணையதளத்தில் “முகவரி மாற்றம்” சேவையில் புதிய முகவரிச் சான்றைப் பதிவேற்றி மாற்றலாம்.',
          en: 'Request an address change online on tnpds.gov.in by uploading any approved proof of your new residence.',
        },
        eligibilityConditions: [
          {
            ta: 'புதிய முகவரிக்கான சான்று குடும்பத் தலைவர் அல்லது உறுப்பினர் பெயரில் இருக்க வேண்டும்.',
            en: 'The new address proof must bear the Family Head’s or member’s name.',
          },
          {
            ta: 'முகவரி மாற்றம் அங்கீகரிக்கப்பட்ட பின் புதிய பகுதிக்குரிய நியாய விலைக் கடை ஒதுக்கப்படும்.',
            en: 'Upon TSO approval, your family card will be mapped to the nearest Fair Price Shop in the new locality.',
          },
        ],
        checklist: [
          {
            id: 'ration-addr-1',
            requirement: 'mandatory',
            label: {
              ta: 'பதிவு செய்யப்பட்ட கைபேசி எண் (OTP உள்நுழைவிற்கு)',
              en: 'Registered mobile number for TNPDS OTP login',
            },
          },
          {
            id: 'ration-addr-2',
            requirement: 'any-one',
            label: {
              ta: 'புதிய முகவரியுடன் கூடிய ஆதார் அட்டை',
              en: 'Aadhaar Card updated with new address',
            },
          },
          {
            id: 'ration-addr-3',
            requirement: 'any-one',
            label: {
              ta: 'சமீபத்திய மின்சாரக் கட்டண ரசீது / எரிவாயு இணைப்பு அட்டை',
              en: 'Recent Electricity Bill or Gas Consumer Card / Bill',
            },
          },
          {
            id: 'ration-addr-4',
            requirement: 'any-one',
            label: {
              ta: 'பதிவு செய்யப்பட்ட வாடகை ஒப்பந்தம் / வீட்டு வரி ரசீது',
              en: 'Registered Rent Agreement or Property Tax Receipt',
            },
          },
          {
            id: 'ration-addr-5',
            requirement: 'any-one',
            label: {
              ta: 'வாக்காளர் அடையாள அட்டை / ஓட்டுநர் உரிமம் / பாஸ்போர்ட் (புதிய முகவரியுடன்)',
              en: 'Voter ID / Driving Licence / Passport with new address',
            },
          },
        ],
        steps: [
          {
            ta: 'tnpds.gov.in இணையதளத்தில் “முகவரி மாற்றம்” (Address Change) என்பதைத் தேர்ந்தெடுக்கவும்.',
            en: 'Open tnpds.gov.in and select “Address Change” under Smart Card Application Services.',
          },
          {
            ta: 'கைபேசி OTP மூலம் உள்நுழைந்து புதிய மாவட்டம், வட்டம், கிராமம் மற்றும் முகவரியை நிரப்பவும்.',
            en: 'Log in via OTP and fill in the new District, Taluk, Village/Locality, and street address.',
          },
          {
            ta: 'புதிய முகவரிச் சான்றைப் பதிவேற்றி விண்ணப்பத்தைச் சமர்ப்பிக்கவும்.',
            en: 'Upload one accepted Proof of Address and submit the application.',
          },
          {
            ta: 'குறிப்பு எண்ணைக் கொண்டு TSO ஒப்புதல் நிலையைச் சரிபார்க்கவும்.',
            en: 'Track TSO verification and approval using your reference number.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'TNPDS முகவரி மாற்ற இணையதளம்', en: 'TNPDS Official Portal' },
            url: 'https://www.tnpds.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'குடும்ப அட்டை முகவரி மாற்ற tnpds.gov.in இணையதளத்தில் புதிய முகவரியுடன் கூடிய ஆதார் அட்டை, மின்சார ரசீது, எரிவாயு ரசீது, வாடகை ஒப்பந்தம் அல்லது வீட்டு வரி ரசீது ஆகியவற்றில் ஏதேனும் ஒன்றைப் பதிவேற்றவும்.',
          en: 'To change your address on your Tamil Nadu Ration Card, submit an Address Change request on tnpds.gov.in with any one proof such as updated Aadhaar, Electricity Bill, Gas Card, Rent Agreement, or Property Tax Receipt.',
        },
      },
      dob: {
        changeType: 'dob',
        title: {
          ta: 'குடும்ப அட்டை பிறந்த தேதி திருத்தம்',
          en: 'Ration Card Date of Birth Correction',
        },
        mode: {
          ta: 'இணையம் (tnpds.gov.in) அல்லது வட்ட வழங்கல் அலுவலகம் / இ-சேவை',
          en: 'Online via TNPDS Portal or e-Sevai / Taluk Supply Office',
        },
        summary: {
          ta: 'குடும்ப அட்டையில் உறுப்பினரின் பிறந்த தேதி தவறாக இருந்தால் ஆதார் மற்றும் பிறப்பு / கல்விச் சான்றிதழ் மூலம் திருத்த விண்ணப்பிக்கலாம்.',
          en: 'Correct a family member’s Date of Birth on the TNPDS smart card profile by uploading Aadhaar along with Birth Certificate or School Certificate.',
        },
        eligibilityConditions: [
          {
            ta: 'உறுப்பினர் பெயர் ஏற்கனவே குடும்ப அட்டையில் இணைக்கப்பட்டிருக்க வேண்டும்.',
            en: 'The member must already be listed on the Smart Ration Card.',
          },
        ],
        checklist: [
          {
            id: 'ration-dob-1',
            requirement: 'mandatory',
            label: {
              ta: 'சரியான பிறந்த தேதி கொண்ட ஆதார் அட்டை நகல்',
              en: 'Aadhaar Card showing the correct Date of Birth',
            },
          },
          {
            id: 'ration-dob-2',
            requirement: 'any-one',
            label: {
              ta: 'பிறப்புச் சான்றிதழ்',
              en: 'Birth Certificate',
            },
          },
          {
            id: 'ration-dob-3',
            requirement: 'any-one',
            label: {
              ta: 'பள்ளி மாற்றுச் சான்றிதழ் (TC) / 10-ஆம் வகுப்பு மதிப்பெண் பட்டியல்',
              en: 'School Transfer Certificate (TC) / Class 10 or 12 Marksheet',
            },
          },
          {
            id: 'ration-dob-4',
            requirement: 'any-one',
            label: {
              ta: 'பான் அட்டை / பாஸ்போர்ட்',
              en: 'PAN Card / Passport',
            },
          },
        ],
        steps: [
          {
            ta: 'tnpds.gov.in இணையதளத்தில் OTP மூலம் உள்நுழைந்து “திருத்தம் / சேவைக் கோரிக்கை” என்பதைத் தேர்ந்தெடுக்கவும்.',
            en: 'Log in at tnpds.gov.in with OTP and choose the Smart Card details correction service.',
          },
          {
            ta: 'உறுப்பினரைத் தேர்ந்தெடுத்து சரியான பிறந்த தேதியைப் பதிவிடவும்.',
            en: 'Select the family member and enter the correct Date of Birth.',
          },
          {
            ta: 'ஆதார் மற்றும் பிறப்பு / பள்ளி சான்றிதழைப் பதிவேற்றி சமர்ப்பித்து குறிப்பு எண்ணைச் சேமிக்கவும்.',
            en: 'Upload Aadhaar and supporting DOB proof, submit, and note your Reference Number.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'TNPDS அதிகாரப்பூர்வ இணையதளம்', en: 'TNPDS Official Portal' },
            url: 'https://www.tnpds.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'குடும்ப அட்டையில் பிறந்த தேதி திருத்த ஆதார் அட்டை மற்றும் பிறப்புச் சான்றிதழ் அல்லது பள்ளி சான்றிதழ் நகலுடன் tnpds.gov.in இணையதளத்தில் விண்ணப்பிக்கலாம்.',
          en: 'To correct Date of Birth on your Ration Card, upload Aadhaar along with a Birth Certificate, School TC, Marksheet, PAN, or Passport on tnpds.gov.in.',
        },
      },
    },
  },
  {
    id: 'passport',
    name: {
      ta: 'இந்திய பாஸ்போர்ட் (கடவுச்சீட்டு)',
      en: 'Indian Passport',
    },
    issuingAuthority: {
      ta: 'வெளியுறவுத் துறை அமைச்சகம் (Passport Seva)',
      en: 'Ministry of External Affairs (Passport Seva)',
    },
    shortDescription: {
      ta: 'பாஸ்போர்ட் மறுவெளியீடு (Re-issue) மற்றும் சுயவிவர மாற்ற ஆவண வழிகாட்டி',
      en: 'Passport Seva re-issue and personal particulars update checklist',
    },
    primaryPortalUrl: 'https://www.passportindia.gov.in',
    changes: {
      mobile: {
        changeType: 'mobile',
        title: {
          ta: 'பாஸ்போர்ட் சேவா கணக்கு கைபேசி எண் மாற்றம்',
          en: 'Passport Seva Account Mobile Number Update',
        },
        mode: {
          ta: 'இணையம் (passportindia.gov.in — சுயவிவரப் புதுப்பிப்பு / Re-issue விண்ணப்பம்)',
          en: 'Online on Passport Seva Portal / Updated during Re-issue Appointment',
        },
        summary: {
          ta: 'பாஸ்போர்ட் புத்தகத்தில் கைபேசி எண் அச்சிடப்படுவதில்லை. புதிய பாஸ்போர்ட் விண்ணப்பம் அல்லது மறுவெளியீட்டின் போது உங்கள் புதிய கைபேசி எண்ணை passportindia.gov.in கணக்கில் பதிவு செய்யலாம்.',
          en: 'Mobile numbers are not printed inside an Indian Passport booklet. To receive SMS alerts on a new number, update your contact number in your Passport Seva portal profile or provide it during your next Re-issue application.',
        },
        eligibilityConditions: [
          {
            ta: 'கைபேசி எண் மாற்றத்திற்காக மட்டுமே புதிய பாஸ்போர்ட் மறுவெளியீடு செய்யத் தேவையில்லை.',
            en: 'You do not need to apply for a Passport Re-issue solely to change your mobile number.',
          },
          {
            ta: 'உங்கள் Passport Seva கணக்கில் புதிய கைபேசி எண்ணைப் பதிவு செய்து SMS அறிவிப்புகளைப் பெறலாம்.',
            en: 'Register your active mobile number in your Passport Seva online account for appointment and police verification alerts.',
          },
        ],
        checklist: [
          {
            id: 'pass-mob-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய பாஸ்போர்ட் விவரம் மற்றும் Passport Seva உள்நுழைவு மின்னஞ்சல்',
              en: 'Existing Passport details and Passport Seva portal login ID',
            },
          },
          {
            id: 'pass-mob-2',
            requirement: 'mandatory',
            label: {
              ta: 'செயல்பாட்டில் உள்ள புதிய கைபேசி எண்',
              en: 'Active new mobile number for SMS alerts',
            },
          },
        ],
        steps: [
          {
            ta: 'passportindia.gov.in இணையதளத்தில் உங்கள் கணக்கில் உள்நுழையவும் (அல்லது புதிய கைபேசி எண்ணுடன் புதிய கணக்கு உருவாக்கலாம்).',
            en: 'Log in to passportindia.gov.in (or register an account using your current email and mobile number).',
          },
          {
            ta: 'அடுத்த பாஸ்போர்ட் மறுவெளியீடு அல்லது சேவை விண்ணப்பத்தில் புதிய கைபேசி எண்ணை உள்ளிடவும்.',
            en: 'Enter your new active mobile number in the applicant contact section of any new service or re-issue form.',
          },
          {
            ta: 'PSK நேர்காணலின் போது SMS சேவைக்காக புதிய எண்ணை உறுதிப்படுத்தவும்.',
            en: 'Confirm your updated phone number at the Passport Seva Kendra (PSK) counter if attending an appointment.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'Passport Seva அதிகாரப்பூர்வ இணையதளம்', en: 'Passport Seva Official Portal' },
            url: 'https://www.passportindia.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'பாஸ்போர்ட்டில் கைபேசி எண் அச்சிடப்படுவதில்லை. எனவே கைபேசி எண் மாற்ற மட்டுமே மறுவெளியீடு தேவையில்லை; உங்கள் Passport Seva இணையதள கணக்கில் புதிய எண்ணைப் பதிவு செய்யலாம்.',
          en: 'Mobile numbers are not printed on Indian Passports, so no re-issue is needed just to update your phone number. Update your active number in your Passport Seva portal account or during your next appointment.',
        },
      },
      name: {
        changeType: 'name',
        title: {
          ta: 'பாஸ்போர்ட் பெயர் மாற்றம் (Re-issue)',
          en: 'Passport Name Change (Re-issue)',
        },
        mode: {
          ta: 'இணைய விண்ணப்பம் + PSK / POPSK நேரடி நேர்காணல்',
          en: 'Online Application on Passport Seva + In-Person PSK Appointment',
        },
        summary: {
          ta: 'திருமணத்திற்குப் பின் பெயர் மாற்றத்திற்கு திருமணச் சான்றிதழ் அல்லது Annexure J தேவை; பொதுவான பெயர் மாற்றத்திற்கு இரண்டு செய்தித்தாள் விளம்பரங்கள், அரசிதழ் அறிவிப்பு மற்றும் இரண்டு அடையாள ஆவணங்கள் அவசியம்.',
          en: 'Post-marriage name changes require a Marriage Certificate or Joint Declaration (Annexure J). General name changes require two newspaper clippings, Gazette publication, and two public IDs in the new name.',
        },
        eligibilityConditions: [
          {
            ta: 'பாஸ்போர்ட் சேவா கேந்திராவில் (PSK) அனைத்து அசல் ஆவணங்களும் சுய கையொப்பமிட்ட நகல்களும் சரிபார்க்கப்படும்.',
            en: 'Original documents plus self-attested photocopies must be presented at your PSK appointment.',
          },
          {
            ta: 'திருமணம் மூலம் குடும்பப் பெயர் மாற்றும் பெண்களுக்குச் செய்தித்தாள் விளம்பரம் தேவையில்லை — திருமணச் சான்றிதழ் அல்லது Annexure J போதும்.',
            en: 'Married women updating their surname after marriage only need a Marriage Certificate or Joint Photo Declaration (Annexure J), not newspaper ads.',
          },
        ],
        checklist: [
          {
            id: 'pass-name-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய அசல் பாஸ்போர்ட் + முதல் மற்றும் கடைசி பக்கங்களின் சுய கையொப்பமிட்ட நகல்',
              en: 'Original existing Passport + self-attested copy of first and last pages',
            },
          },
          {
            id: 'pass-name-2',
            requirement: 'any-one',
            label: {
              ta: 'திருமணப் பதிவாளர் வழங்கிய திருமணச் சான்றிதழ் அல்லது இணை ஒளிப்பட உறுதிமொழி (Annexure J — திருமணத்திற்குப் பின்)',
              en: 'Marriage Certificate or Joint Photo Declaration (Annexure J) for post-marriage change',
            },
          },
          {
            id: 'pass-name-3',
            requirement: 'any-one',
            label: {
              ta: 'விவாகரத்து நீதிமன்ற உத்தரவு நகல் (விவாகரத்திற்குப் பின் பெயர் மாற்றம் எனில்)',
              en: 'Certified Divorce Decree / Order (for post-divorce name change)',
            },
          },
          {
            id: 'pass-name-4',
            requirement: 'any-one',
            label: {
              ta: 'பொதுப் பெயர் மாற்றம்: 2 செய்தித்தாள் விளம்பரங்கள் + அரசிதழ் அறிவிப்பு + புதிய பெயரில் 2 அரசு அடையாள அட்டைகள்',
              en: 'General name change: 2 Newspaper clippings + Gazette Notification + 2 Public/School IDs in new name',
            },
          },
        ],
        steps: [
          {
            ta: 'passportindia.gov.in-இல் உள்நுழைந்து “Apply for Fresh Passport / Re-issue of Passport” தேர்ந்தெடுக்கவும்.',
            en: 'Log in at passportindia.gov.in and select “Apply for Fresh Passport / Re-issue of Passport”.',
          },
          {
            ta: 'மறுவெளியீட்டிற்கான காரணத்தில் “Change in Existing Personal Particulars → Name” என்பதைத் தேர்ந்தெடுக்கவும்.',
            en: 'Select “Change in Existing Personal Particulars” and tick “Name”.',
          },
          {
            ta: 'கட்டணத்தை ஆன்லைனில் செலுத்தி அருகிலுள்ள PSK / அஞ்சலக பாஸ்போர்ட் சேவா மையத்தில் நேர்காணல் முன்பதிவு செய்யவும்.',
            en: 'Pay the fee online and schedule an appointment at your nearest PSK or Post Office Passport Seva Kendra (POPSK).',
          },
          {
            ta: 'அசல் பாஸ்போர்ட் மற்றும் பெயர் மாற்ற ஆதார ஆவணங்களுடன் நேரில் ஆஜராகவும்.',
            en: 'Attend the appointment with your original passport and supporting name change documents.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'Passport Seva ஆவண ஆலோசகர்', en: 'Passport Seva Document Advisor' },
            url: 'https://www.passportindia.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'பாஸ்போர்ட்டில் திருமணத்திற்குப் பின் பெயர் மாற்ற அசல் பாஸ்போர்ட்டுடன் திருமணச் சான்றிதழ் அல்லது Annexure J இணைத்து Passport Seva இணையதளத்தில் Re-issue விண்ணப்பிக்கவும்.',
          en: 'For a post-marriage name change in your Passport, apply for Re-issue on passportindia.gov.in with your original passport and a Marriage Certificate or Joint Declaration Annexure J.',
        },
      },
      address: {
        changeType: 'address',
        title: {
          ta: 'பாஸ்போர்ட் முகவரி மாற்றம் (Re-issue)',
          en: 'Passport Address Change (Re-issue)',
        },
        mode: {
          ta: 'இணைய விண்ணப்பம் + PSK / POPSK நேர்காணல்',
          en: 'Online Application + PSK / POPSK Appointment',
        },
        summary: {
          ta: 'பாஸ்போர்ட்டில் புதிய முகவரியை அச்சிட மறுவெளியீட்டிற்கு (Re-issue) விண்ணப்பித்து, ஏற்றுக்கொள்ளப்படும் புதிய முகவரிச் சான்றை PSK மையத்தில் சமர்ப்பிக்க வேண்டும்.',
          en: 'To print a new address in your passport, apply for Re-issue on passportindia.gov.in and bring one original Proof of Present Address to your PSK appointment.',
        },
        eligibilityConditions: [
          {
            ta: 'முகவரி மாற்றத்திற்குக் காவல்துறை சரிபார்ப்பு (Police Verification) தேவைப்படலாம்.',
            en: 'Police verification at the new residential address may be required.',
          },
          {
            ta: 'அசல் ஆவணங்களுடன் சுய கையொப்பமிட்ட நகல்களையும் எடுத்துச் செல்ல வேண்டும்.',
            en: 'Carry original documents along with self-attested copies to the PSK.',
          },
        ],
        checklist: [
          {
            id: 'pass-addr-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய அசல் பாஸ்போர்ட் + முதல் மற்றும் கடைசி பக்க நகல்',
              en: 'Original existing Passport + self-attested copy of first & last pages',
            },
          },
          {
            id: 'pass-addr-2',
            requirement: 'any-one',
            label: {
              ta: 'ஆதார் அட்டை / இ-ஆதார் (புதிய முகவரியுடன்)',
              en: 'Aadhaar Card / e-Aadhaar with current address',
            },
          },
          {
            id: 'pass-addr-3',
            requirement: 'any-one',
            label: {
              ta: 'வாக்காளர் அடையாள அட்டை (Voter ID)',
              en: 'Election Commission Photo ID Card (Voter ID)',
            },
          },
          {
            id: 'pass-addr-4',
            requirement: 'any-one',
            label: {
              ta: 'மின்சாரம் / குடிநீர் / எரிவாயு இணைப்பு ரசீது / தொலைபேசி ரசீது',
              en: 'Electricity, Water, Gas Connection, or Postpaid Telephone Bill',
            },
          },
          {
            id: 'pass-addr-5',
            requirement: 'any-one',
            label: {
              ta: 'புகைப்படத்துடன் கூடிய வங்கி சேமிப்புப் புத்தகம் (Scheduled / RRB Bank)',
              en: 'Photo Bank Passbook from a Scheduled or Regional Rural Bank',
            },
          },
          {
            id: 'pass-addr-6',
            requirement: 'any-one',
            label: {
              ta: 'கணவரின் பாஸ்போர்ட் நகல் (அதில் அதே முகவரி இருந்தால்) அல்லது பதிவு வாடகை ஒப்பந்தம்',
              en: 'Spouse’s Passport copy (with matching address) or Registered Rent Agreement',
            },
          },
        ],
        steps: [
          {
            ta: 'passportindia.gov.in-இல் “Re-issue of Passport → Change in Existing Personal Particulars → Address” என்பதைத் தேர்ந்தெடுக்கவும்.',
            en: 'Apply for Passport Re-issue on passportindia.gov.in selecting “Address” under Change in Existing Personal Particulars.',
          },
          {
            ta: 'புதிய முகவரியைப் பதிவிட்டு கட்டணம் செலுத்தி PSK நேர்காணல் முன்பதிவு செய்யவும்.',
            en: 'Enter your new address, pay the fee online, and book your PSK appointment.',
          },
          {
            ta: 'அசல் பாஸ்போர்ட் மற்றும் புதிய முகவரிச் சான்றுடன் PSK மையத்தில் சரிபார்ப்பை முடிக்கவும்.',
            en: 'Present your original passport and address proof at the PSK for verification.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'Passport Seva அதிகாரப்பூர்வ இணையதளம்', en: 'Passport Seva Official Portal' },
            url: 'https://www.passportindia.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'பாஸ்போர்ட் முகவரி மாற்ற அசல் பாஸ்போர்ட்டுடன் ஆதார் அட்டை, வாக்காளர் அட்டை, வங்கிப் புத்தகம், மின்சார ரசீது அல்லது கணவரின் பாஸ்போர்ட் நகல் ஆகியவற்றில் ஏதேனும் ஒன்றை எடுத்துச் செல்லவும்.',
          en: 'To change your Passport address, apply for Re-issue on passportindia.gov.in and carry your original passport plus any one address proof such as Aadhaar, Voter ID, Photo Bank Passbook, or utility bill.',
        },
      },
      dob: {
        changeType: 'dob',
        title: {
          ta: 'பாஸ்போர்ட் பிறந்த தேதி திருத்தம் (Re-issue)',
          en: 'Passport Date of Birth Correction (Re-issue)',
        },
        mode: {
          ta: 'இணைய விண்ணப்பம் + PSK நேரடி ஆவண சரிபார்ப்பு',
          en: 'Online Application + In-Person PSK Verification',
        },
        summary: {
          ta: 'பாஸ்போர்ட்டில் பிறந்த தேதி பிழையைத் திருத்த அசல் பிறப்புச் சான்றிதழ், 10-ஆம் வகுப்பு சான்றிதழ், ஆதார் அல்லது பான் அட்டை ஆகியவற்றுடன் Re-issue விண்ணப்பிக்க வேண்டும்.',
          en: 'Date of Birth changes in passports are strictly verified. Apply for Re-issue on passportindia.gov.in and present original documentary proof at the PSK.',
        },
        eligibilityConditions: [
          {
            ta: 'பாஸ்போர்ட் அதிகாரி உங்கள் அசல் பிறந்த தேதி ஆவணத்தின் நம்பகத்தன்மையைக் கண்டிப்பாகச் சரிபார்ப்பார்.',
            en: 'The Passport Issuing Authority strictly verifies the authenticity of Date of Birth change requests.',
          },
        ],
        checklist: [
          {
            id: 'pass-dob-1',
            requirement: 'mandatory',
            label: {
              ta: 'தற்போதைய அசல் பாஸ்போர்ட் + சுய கையொப்பமிட்ட நகல்கள்',
              en: 'Original existing Passport + self-attested copies',
            },
          },
          {
            id: 'pass-dob-2',
            requirement: 'any-one',
            label: {
              ta: 'பிறப்பு மற்றும் இறப்பு பதிவாளர் வழங்கிய பிறப்புச் சான்றிதழ்',
              en: 'Birth Certificate issued by Registrar of Births & Deaths / Municipal Corporation',
            },
          },
          {
            id: 'pass-dob-3',
            requirement: 'any-one',
            label: {
              ta: '10-ஆம் வகுப்பு / பள்ளி மாற்றுச் சான்றிதழ் (அங்கீகரிக்கப்பட்ட கல்வி வாரியம்)',
              en: 'Matriculation / School Leaving / Transfer Certificate from recognized board',
            },
          },
          {
            id: 'pass-dob-4',
            requirement: 'any-one',
            label: {
              ta: 'ஆதார் அட்டை / பான் அட்டை (சரியான பிறந்த தேதியுடன்)',
              en: 'Aadhaar Card or PAN Card with verified Date of Birth',
            },
          },
        ],
        steps: [
          {
            ta: 'passportindia.gov.in இணையதளத்தில் Re-issue விண்ணப்பத்தில் “Date of Birth” மாற்றத்தைத் தேர்ந்தெடுக்கவும்.',
            en: 'Start a Passport Re-issue application at passportindia.gov.in and select “Date of Birth” under Change in Existing Personal Particulars.',
          },
          {
            ta: 'சரியான பிறந்த தேதியைப் பதிவிட்டு கட்டணம் செலுத்தி PSK நேர்காணல் முன்பதிவு செய்யவும்.',
            en: 'Enter the accurate Date of Birth, pay the fee, and book a PSK appointment.',
          },
          {
            ta: 'அசல் பிறப்புச் சான்றிதழ் / பள்ளிச் சான்றிதழ் மற்றும் பழைய பாஸ்போர்ட்டுடன் PSK மையத்தில் சரிபார்ப்பை முடிக்கவும்.',
            en: 'Attend the PSK appointment with your original Birth/School certificate and existing passport.',
          },
        ],
        officialLinks: [
          {
            label: { ta: 'Passport Seva அதிகாரப்பூர்வ இணையதளம்', en: 'Passport Seva Official Portal' },
            url: 'https://www.passportindia.gov.in',
          },
        ],
        voiceSummary: {
          ta: 'பாஸ்போர்ட்டில் பிறந்த தேதி திருத்த அசல் பாஸ்போர்ட்டுடன் பிறப்புச் சான்றிதழ், பத்தாம் வகுப்பு சான்றிதழ், ஆதார் அல்லது பான் அட்டை எடுத்துக்கொண்டு PSK மையத்திற்குச் செல்லவும்.',
          en: 'To correct Date of Birth on your Passport, apply for Re-issue at passportindia.gov.in and present your original passport with Birth Certificate, Matriculation Certificate, Aadhaar, or PAN at the PSK.',
        },
      },
    },
  },
];
