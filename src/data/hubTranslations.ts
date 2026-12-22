import type { Language } from '../types/app.ts';

export interface SmartHubCopy {
  nav: {
    home: string;
    scan: string;
    assistant: string;
    weather: string;
    tools: string;
  };
  hubTitle: string;
  hubSubtitle: string;
  hubCards: {
    scan: { title: string; desc: string };
    assistant: { title: string; desc: string };
    weather: { title: string; desc: string };
    planner: { title: string; desc: string };
    market: { title: string; desc: string };
    community: { title: string; desc: string };
  };
  scanModes: {
    disease: string;
    pest: string;
    nutrient: string;
    health_stage: string;
  };
  toolsTabs: {
    planner: string;
    schedule: string;
    records: string;
    satellite: string;
    market: string;
    guide: string;
    experts: string;
    history: string;
  };
  assistant: {
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    listen: string;
    stopListen: string;
    speak: string;
    stopSpeak: string;
    attachPhoto: string;
    removePhoto: string;
    clearChat: string;
    voiceUnsupported: string;
    welcome: string;
    safetyNote: string;
    quickPrompts: string[];
  };
  weather: {
    title: string;
    subtitle: string;
    useGps: string;
    refresh: string;
    alertsTitle: string;
    noAlerts: string;
    forecastTitle: string;
    diseaseRiskTitle: string;
    pestRiskTitle: string;
    surveillanceTitle: string;
    surveillanceEmpty: string;
    surveillanceNote: string;
    riskHigh: string;
    riskModerate: string;
    riskLow: string;
    humidity: string;
    wind: string;
    rain: string;
    temp: string;
    reportProblemBtn: string;
  };
  market: {
    title: string;
    subtitle: string;
    cropLabel: string;
    districtLabel: string;
    fetchBtn: string;
    loading: string;
    sourcesTitle: string;
    disclaimer: string;
  };
  safePesticideTitle: string;
  safePesticidePoints: string[];
}

const TA_HUB: SmartHubCopy = {
  nav: {
    home: 'முகப்பு',
    scan: 'பரிசோதனை',
    assistant: 'AI உதவியாளர்',
    weather: 'வானிலை',
    tools: 'பண்ணை',
  },
  hubTitle: 'ஸ்மார்ட் விவசாய சேவைகள்',
  hubSubtitle: 'பயிர் பாதுகாப்பு, AI ஆலோசனை, வானிலை அபாயம் மற்றும் பண்ணை நிர்வாகம் — ஒரே இடத்தில்.',
  hubCards: {
    scan: {
      title: 'படம் மூலம் முழு ஆய்வு',
      desc: 'நோய், பூச்சி, ஊட்டச்சத்து குறைபாடு மற்றும் பயிர் வளர்ச்சி நிலை அறிதல்.',
    },
    assistant: {
      title: 'குரல் & AI விவசாய உதவியாளர்',
      desc: 'பேசி அல்லது படம் அனுப்பி உங்கள் மொழியில் உடனடி ஆலோசனை பெறுங்கள்.',
    },
    weather: {
      title: 'வானிலை, பூச்சி & நோய் அபாயம்',
      desc: '7 நாள் வானிலை, மழை எச்சரிக்கை மற்றும் பகுதி நோய் கண்காணிப்பு.',
    },
    planner: {
      title: 'உரம், பாசனம் & பண்ணை திட்டமிடல்',
      desc: 'நில அளவுக்கேற்ற உரக் கணக்கு, நீர் பாசனம், செயற்கைக்கோள் & GPS அறிக்கை.',
    },
    market: {
      title: 'உள்ளூர் சந்தை / மண்டி விலை',
      desc: 'அருகிலுள்ள சந்தைகளின் சமீபத்திய பயிர் விலை விவரங்கள்.',
    },
    community: {
      title: 'வேளாண் நிபுணர் & விவசாயிகள் சமூகம்',
      desc: 'அதிகாரப்பூர்வ அரசு உதவிகள் மற்றும் விவசாயிகள் கேள்வி-பதில் தளம்.',
    },
  },
  scanModes: {
    disease: 'நோய் கண்டறிதல்',
    pest: 'பூச்சி அடையாளம்',
    nutrient: 'ஊட்டச்சத்து / மண்',
    health_stage: 'வளர்ச்சி நிலை',
  },
  toolsTabs: {
    planner: 'உரம் & பாசனம்',
    schedule: 'செயல் திட்டம்',
    records: 'பண்ணை & GPS அறிக்கை',
    satellite: 'செயற்கைக்கோள்',
    market: 'சந்தை விலை',
    guide: 'நோய் வழிகாட்டி',
    experts: 'நிபுணர் & சமூகம்',
    history: 'வரலாறு',
  },
  assistant: {
    title: 'குரல் & AI விவசாய உதவியாளர்',
    subtitle: 'டைப் செய்தோ, பேசியோ அல்லது இலைப் படத்தை இணைத்தோ விவசாயக் கேள்விகளைக் கேளுங்கள்.',
    placeholder: 'உங்கள் பயிர் அல்லது விவசாயக் கேள்வியை எழுதுங்கள்...',
    send: 'அனுப்பு',
    listen: 'பேசி கேள்',
    stopListen: 'நிறுத்து',
    speak: 'கேள்',
    stopSpeak: 'நிறுத்து',
    attachPhoto: 'படம் இணை',
    removePhoto: 'படம் நீக்கு',
    clearChat: 'உரையாடலை அழி',
    voiceUnsupported: 'இந்த உலாவியில் குரல் பதிவு ஆதரிக்கப்படவில்லை. தயவுசெய்து தட்டச்சு செய்யவும்.',
    welcome:
      'வணக்கம்! நான் பயிர் மொழி AI உதவியாளர். பயிர் நோய், பூச்சித் தாக்குதல், மண் வளம், நீர் பாசனம் அல்லது பண்ணைப் பராமரிப்பு குறித்துக் கேளுங்கள். படம் அனுப்பியும் ஆலோசனை பெறலாம்.',
    safetyNote:
      'பாதுகாப்பு குறிப்பு: இது முதற்கட்ட AI வழிகாட்டுதல் மட்டுமே. இரசாயன பூச்சிக்கொல்லி அளவுகளுக்கு எப்போதும் உள்ளூர் வேளாண் அலுவலரை அணுகவும்.',
    quickPrompts: [
      'தக்காளி இலைகள் மஞ்சளாக மாறுவது ஏன்?',
      'சொட்டு நீர் பாசனம் எப்போது, எவ்வளவு நேரம்?',
      'பூச்சிகளை இயற்கையாகக் கட்டுப்படுத்தும் வழிகள் என்ன?',
    ],
  },
  weather: {
    title: 'வானிலை & அபாயக் கணிப்பு',
    subtitle: 'நேரடி Open-Meteo வானிலைத் தரவு அடிப்படையில் மழை எச்சரிக்கை, பூச்சி மற்றும் நோய் அபாயக் கணிப்பு.',
    useGps: 'என் இருப்பிடம் (GPS)',
    refresh: 'புதுப்பி',
    alertsTitle: 'வானிலை எச்சரிக்கைகள்',
    noAlerts: 'அடுத்த 7 நாட்களில் தீவிர மழை அல்லது காற்று எச்சரிக்கை இல்லை.',
    forecastTitle: '7-நாள் வானிலை முன்னறிவிப்பு',
    diseaseRiskTitle: 'நோய் அபாயக் கணிப்பு (வானிலை அடிப்படை)',
    pestRiskTitle: 'பூச்சி வாழ்க்கை சுழற்சி அபாயம்',
    surveillanceTitle: 'பகுதி நோய் & பூச்சி கண்காணிப்பு',
    surveillanceEmpty: 'இந்த மாவட்டத்தில் சமீபத்திய விவசாயி அறிக்கைகள் இன்னும் பதிவு செய்யப்படவில்லை.',
    surveillanceNote: 'இது விவசாயிகள் நேரடியாகப் பதிவு செய்த GPS அறிக்கைகளின் தொகுப்பாகும்.',
    riskHigh: 'அதிக அபாயம்',
    riskModerate: 'மிதமான அபாயம்',
    riskLow: 'குறைந்த அபாயம்',
    humidity: 'ஈரப்பதம்',
    wind: 'காற்று',
    rain: 'மழை',
    temp: 'வெப்பம்',
    reportProblemBtn: 'பிரச்சினையைப் பதிவு செய்',
  },
  market: {
    title: 'உள்ளூர் சந்தை / மண்டி விலை',
    subtitle: 'Google Search ஆதாரங்களுடன் தமிழ்நாடு மற்றும் இந்திய சந்தைகளில் சமீபத்திய விலைத் தகவல்கள்.',
    cropLabel: 'பயிர்',
    districtLabel: 'மாவட்டம் / சந்தை',
    fetchBtn: 'சமீபத்திய விலையைப் பார்',
    loading: 'சந்தை விலைத் தகவல் தேடப்படுகிறது...',
    sourcesTitle: 'தகவல் ஆதாரங்கள்',
    disclaimer: 'சந்தை விலைகள் தினமும் மாறுபடும். விற்பனைக்கு முன் உள்ளூர் உழவர் சந்தை அல்லது மண்டி விலையை நேரடியாக உறுதிப்படுத்தவும்.',
  },
  safePesticideTitle: 'பாதுகாப்பான பூச்சிக்கொல்லி பயன்பாட்டு விழிப்புணர்வு',
  safePesticidePoints: [
    'இரசாயன மருந்து தெளிக்கும் முன் எப்போதும் உள்ளூர் வேளாண்மை அலுவலரின் பரிந்துரையைப் பெறுங்கள்.',
    'தெளிக்கும் போது முகமூடி, கையுறை மற்றும் பாதுகாப்பு ஆடைகளை அணியுங்கள்.',
    'மருந்து லேபிளில் உள்ள காத்திருப்புக் காலத்தை (PHI) பின்பற்றிய பின்பே அறுவடை செய்யுங்கள்.',
    'கூடுமானவரை ஒருங்கிணைந்த பூச்சி மேலாண்மை (IPM), ஒட்டும் பொறிகள் மற்றும் வேப்பெண்ணெய் போன்ற பாதுகாப்பான முறைகளை முதலில் பரிசீலிக்கவும்.',
  ],
};

const EN_HUB: SmartHubCopy = {
  nav: {
    home: 'Home',
    scan: 'Scan',
    assistant: 'Assistant',
    weather: 'Weather',
    tools: 'Tools',
  },
  hubTitle: 'Smart Farming Suite',
  hubSubtitle: 'Diagnostics, voice AI guidance, weather risks, farm planning, and market insights in one place.',
  hubCards: {
    scan: {
      title: 'Multi-Mode Leaf & Field Scan',
      desc: 'Detect diseases, pests, nutrient deficiencies, and crop growth stage.',
    },
    assistant: {
      title: 'Voice & Photo AI Assistant',
      desc: 'Speak, type, or attach a crop photo to get answers in your language.',
    },
    weather: {
      title: 'Weather, Pest & Disease Risk',
      desc: 'Live 7-day forecast, weather alerts, pest cycles, and outbreak tracking.',
    },
    planner: {
      title: 'Fertilizer, Irrigation & Records',
      desc: 'Field-size fertilizer plan, watering guide, GPS scouting, and satellite links.',
    },
    market: {
      title: 'Local Market / Mandi Prices',
      desc: 'Check latest grounded crop price updates for nearby markets.',
    },
    community: {
      title: 'Experts & Farmer Community',
      desc: 'Verified official extension services plus peer farmer Q&A board.',
    },
  },
  scanModes: {
    disease: 'Disease Detection',
    pest: 'Pest Identification',
    nutrient: 'Nutrient & Soil',
    health_stage: 'Health & Stage',
  },
  toolsTabs: {
    planner: 'Fertilizer & Water',
    schedule: 'Schedule',
    records: 'Records & GPS',
    satellite: 'Satellite',
    market: 'Market Prices',
    guide: 'Disease Guide',
    experts: 'Experts & Community',
    history: 'History',
  },
  assistant: {
    title: 'Voice & Photo AI Farming Assistant',
    subtitle: 'Type, speak aloud, or attach a crop photo to ask farming questions in Tamil, English, Hindi, Telugu, or Kannada.',
    placeholder: 'Ask about crop care, pests, soil, or irrigation...',
    send: 'Send',
    listen: 'Speak',
    stopListen: 'Stop',
    speak: 'Listen',
    stopSpeak: 'Stop',
    attachPhoto: 'Attach Photo',
    removePhoto: 'Remove',
    clearChat: 'Clear Chat',
    voiceUnsupported: 'Voice input is not supported in this browser. Please type your question.',
    welcome:
      'Hello! I am the Paiyir Mozhi AI farming assistant. Ask me about crop diseases, pests, soil health, irrigation scheduling, or safe farm practices—by typing, speaking, or attaching a photo.',
    safetyNote:
      'Safety notice: Preliminary AI guidance only. Always confirm chemical pesticide choices and dosages with a local agricultural officer.',
    quickPrompts: [
      'Why are my tomato leaves turning yellow?',
      'When and how much should I irrigate bell peppers?',
      'What are safe IPM practices to reduce whiteflies?',
    ],
  },
  weather: {
    title: 'Weather & Risk Forecast',
    subtitle: 'Live Open-Meteo weather data paired with transparent pest life-cycle and disease risk indicators.',
    useGps: 'Use My GPS',
    refresh: 'Refresh',
    alertsTitle: 'Weather Alerts',
    noAlerts: 'No severe rain, heat, or high-wind alerts in the next 7 days.',
    forecastTitle: '7-Day Forecast',
    diseaseRiskTitle: 'Disease Risk Prediction',
    pestRiskTitle: 'Pest Life-Cycle Outlook',
    surveillanceTitle: 'District Outbreak Surveillance',
    surveillanceEmpty: 'No geotagged farmer scouting reports have been submitted for this district yet.',
    surveillanceNote: 'Aggregated directly from geotagged scouting reports submitted inside Paiyir Mozhi.',
    riskHigh: 'High Risk',
    riskModerate: 'Moderate',
    riskLow: 'Low Risk',
    humidity: 'Humidity',
    wind: 'Wind',
    rain: 'Rain',
    temp: 'Temp',
    reportProblemBtn: 'Report Field Problem',
  },
  market: {
    title: 'Local Market / Mandi Prices',
    subtitle: 'Latest web-grounded mandi price snapshots for Tamil Nadu and regional markets.',
    cropLabel: 'Crop',
    districtLabel: 'District / Market',
    fetchBtn: 'Check Latest Prices',
    loading: 'Searching latest market rates...',
    sourcesTitle: 'Grounded Sources',
    disclaimer: 'Market rates fluctuate daily. Confirm final selling prices at your local mandi or Uzhavar Santhai before transport.',
  },
  safePesticideTitle: 'Safe Pesticide Usage Awareness',
  safePesticidePoints: [
    'Always consult a qualified agricultural officer before applying any chemical pesticide.',
    'Wear protective gloves, mask, and covered clothing during mixing or spraying.',
    'Respect the recommended pre-harvest interval (PHI) listed on official product labels.',
    'Prioritize preventive Integrated Pest Management (IPM), field hygiene, and sticky traps first.',
  ],
};

export function getHubCopy(lang: Language): SmartHubCopy {
  if (lang === 'ta') return TA_HUB;
  if (lang === 'hi') {
    return {
      ...EN_HUB,
      nav: {
        home: 'होम',
        scan: 'जांच',
        assistant: 'AI सहायक',
        weather: 'मौसम',
        tools: 'खेत',
      },
      assistant: {
        ...EN_HUB.assistant,
        title: 'आवाज़ और फ़ोटो AI कृषि सहायक',
        placeholder: 'अपनी फसल से जुड़ा प्रश्न लिखें या बोलें...',
        welcome: 'नमस्ते! मैं पयिर मोழி AI कृषि सहायक हूँ। हिंदी में फसल रोग, कीट, मिट्टी और सिंचाई पर पूछें।',
      },
    };
  }
  if (lang === 'te') {
    return {
      ...EN_HUB,
      nav: {
        home: 'హోమ్',
        scan: 'పరీక్ష',
        assistant: 'AI సహాయకుడు',
        weather: 'వాతావరణం',
        tools: 'పొలం',
      },
      assistant: {
        ...EN_HUB.assistant,
        title: 'వాయిస్ & ఫోటో AI వ్యవసాయ సహాయకుడు',
        placeholder: 'మీ పంట గురించి ప్రశ్న రాయండి లేదా మాట్లాడండి...',
        welcome: 'నమస్కారం! తెలుగులో పంట రోగాలు, పురుగులు, నేల ఆరోగ్యం మరియు నీటిపారుదలపై అడగండి.',
      },
    };
  }
  if (lang === 'kn') {
    return {
      ...EN_HUB,
      nav: {
        home: 'ಮುಖಪುಟ',
        scan: 'ಪರೀಕ್ಷೆ',
        assistant: 'AI ಸಹಾಯಕ',
        weather: 'ಹವಾಮಾನ',
        tools: 'ತೋಟ',
      },
      assistant: {
        ...EN_HUB.assistant,
        title: 'ಧ್ವನಿ ಮತ್ತು ಫೋಟೋ AI ಕೃಷಿ ಸಹಾಯಕ',
        placeholder: 'ನಿಮ್ಮ ಬೆಳೆಯ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ ಅಥವಾ ಮಾತನಾಡಿ...',
        welcome: 'ನಮಸ್ಕಾರ! ಕನ್ನಡದಲ್ಲಿ ಬೆಳೆ ರೋಗ, ಕೀಟ, ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಮತ್ತು ನೀರಾವರಿ ಬಗ್ಗೆ ಕೇಳಿ.',
      },
    };
  }
  return EN_HUB;
}

export function getUiBaseLang(lang: Language): 'ta' | 'en' {
  return lang === 'ta' ? 'ta' : 'en';
}
