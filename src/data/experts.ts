import type { ExpertResource } from '../types/app.ts';

/**
 * Verified official public agricultural extension resources only.
 * No fabricated individual expert profiles or synthetic phone numbers.
 */
export const VERIFIED_EXPERT_RESOURCES: ExpertResource[] = [
  {
    id: 'kisan-call-centre',
    name: {
      ta: 'கிசான் அழைப்பு மையம் (Kisan Call Centre)',
      en: 'Kisan Call Centre (Toll-Free Helpline)',
    },
    organization: {
      ta: 'இந்திய அரசு — வேளாண்மை மற்றும் விவசாயிகள் நலத்துறை அமைச்சகம்',
      en: 'Ministry of Agriculture & Farmers Welfare, Government of India',
    },
    type: 'helpline',
    regions: ['All India', 'Tamil Nadu'],
    description: {
      ta: 'விவசாயிகள் தங்கள் பயிர் நோய், பூச்சி மேலாண்மை மற்றும் விவசாய சந்தேகங்களுக்கு தமிழ் உள்ளிட்ட உள்ளூர் மொழிகளில் இலவசமாக வேளாண் ஆலோசனை பெறலாம்.',
      en: 'National toll-free farmer helpline connecting callers with agriculture graduates in Tamil and other regional languages for crop and pest guidance.',
    },
    phone: '1800-180-1551',
    hours: {
      ta: 'காலை 6:00 மணி முதல் இரவு 10:00 மணி வரை (அனைத்து நாட்களும்)',
      en: '6:00 AM to 10:00 PM (All days)',
    },
    languages: {
      ta: 'தமிழ், ஆங்கிலம் மற்றும் இந்திய மொழிகள்',
      en: 'Tamil, English & Regional Languages',
    },
    verifiedSourceNote: {
      ta: 'அதிகாரப்பூர்வ தேசிய கட்டணமில்லா வேளாண் உதவி எண்',
      en: 'Official national toll-free government helpline',
    },
  },
  {
    id: 'tnau-agritech',
    name: {
      ta: 'தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகம் (TNAU Agritech Portal)',
      en: 'TNAU Agritech Portal',
    },
    organization: {
      ta: 'தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகம், கோயம்புத்தூர்',
      en: 'Tamil Nadu Agricultural University (TNAU), Coimbatore',
    },
    type: 'research',
    regions: ['Tamil Nadu'],
    description: {
      ta: 'தமிழ்நாட்டின் பயிர்கள், பயிர் பாதுகாப்பு, ஒருங்கிணைந்த நோய் மேலாண்மை மற்றும் பருவகால ஆலோசனைகளைத் தமிழ் மற்றும் ஆங்கிலத்தில் வழங்கும் அதிகாரப்பூர்வ கல்வித் தளம்.',
      en: 'Official research-backed portal publishing crop protection guides, pest diagnostics, and seasonal advisories tailored for Tamil Nadu farmers.',
    },
    website: 'https://agritech.tnau.ac.in',
    languages: {
      ta: 'தமிழ் மற்றும் ஆங்கிலம்',
      en: 'Tamil & English',
    },
    verifiedSourceNote: {
      ta: 'தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகத்தின் அதிகாரப்பூர்வ இணையதளம்',
      en: 'Official university agritech portal',
    },
  },
  {
    id: 'tn-agrisnet',
    name: {
      ta: 'தமிழ்நாடு வேளாண்மைத் துறை (AGRISNET & உழவன் செயலி)',
      en: 'Tamil Nadu Agriculture Department (AGRISNET)',
    },
    organization: {
      ta: 'வேளாண்மை — உழவர் நலத்துறை, தமிழ்நாடு அரசு',
      en: 'Department of Agriculture & Farmers Welfare, Government of Tamil Nadu',
    },
    type: 'extension',
    regions: ['Tamil Nadu'],
    description: {
      ta: 'வட்டார அளவிலான வேளாண்மை விரிவாக்க மையங்கள், மண் பரிசோதனை, பயிர் காப்பீடு மற்றும் அரசு திட்டங்களின் விவரங்களை அறிய அதிகாரப்பூர்வ மாநில இணையதளம்.',
      en: 'State department portal providing block-level extension office information, soil health programs, crop advisories, and farmer welfare schemes.',
    },
    website: 'https://www.tnagrisnet.tn.gov.in',
    languages: {
      ta: 'தமிழ் மற்றும் ஆங்கிலம்',
      en: 'Tamil & English',
    },
    verifiedSourceNote: {
      ta: 'தமிழ்நாடு அரசின் அதிகாரப்பூர்வ வேளாண் இணையதளம்',
      en: 'Official state government agriculture portal',
    },
  },
  {
    id: 'icar-kvk',
    name: {
      ta: 'வேளாண் அறிவியல் மையம் (Krishi Vigyan Kendra - KVK)',
      en: 'Krishi Vigyan Kendra (KVK) Directory',
    },
    organization: {
      ta: 'இந்திய வேளாண் ஆராய்ச்சி கவுன்சில் (ICAR)',
      en: 'Indian Council of Agricultural Research (ICAR)',
    },
    type: 'research',
    regions: ['All India', 'Tamil Nadu'],
    description: {
      ta: 'உங்கள் மாவட்டத்திற்கு அருகிலுள்ள வேளாண் அறிவியல் மையத்தை (KVK) கண்டறிந்து, நேரடிப் பயிர் பரிசோதனை மற்றும் நிபுணர்களின் ஆலோசனையைப் பெறலாம்.',
      en: 'Find your district Krishi Vigyan Kendra for hands-on field verification, plant clinic diagnostics, and scientist-led farmer training.',
    },
    website: 'https://kvk.icar.gov.in',
    languages: {
      ta: 'தமிழ், ஆங்கிலம் மற்றும் மாநில மொழிகள்',
      en: 'Tamil, English & State Languages',
    },
    verifiedSourceNote: {
      ta: 'ICAR அதிகாரப்பூர்வ மாவட்ட மைய அடைவு',
      en: 'Official ICAR district centre locator',
    },
  },
];

export const REGION_OPTIONS = [
  { value: 'All India', label: { ta: 'அனைத்துப் பகுதிகள்', en: 'All Regions' } },
  { value: 'Tamil Nadu', label: { ta: 'தமிழ்நாடு', en: 'Tamil Nadu' } },
  { value: 'Coimbatore', label: { ta: 'கோயம்புத்தூர்', en: 'Coimbatore' } },
  { value: 'Erode', label: { ta: 'ஈரோடு', en: 'Erode' } },
  { value: 'Salem', label: { ta: 'சேலம்', en: 'Salem' } },
  { value: 'Dindigul', label: { ta: 'திண்டுக்கல்', en: 'Dindigul' } },
  { value: 'Madurai', label: { ta: 'மதுரை', en: 'Madurai' } },
  { value: 'Krishnagiri', label: { ta: 'கிருஷ்ணகிரி', en: 'Krishnagiri' } },
  { value: 'Nilgiris', label: { ta: 'நீலகிரி', en: 'The Nilgiris' } },
  { value: 'Thanjavur', label: { ta: 'தஞ்சாவூர்', en: 'Thanjavur' } },
];
