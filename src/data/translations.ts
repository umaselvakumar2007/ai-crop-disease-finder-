export const UI_COPY: Record<
  'ta' | 'en',
  {
    brand: string;
    brandEn: string;
    tagline: string;
    taglineSecondary: string;
    nav: {
      home: string;
      scan: string;
      guide: string;
      experts: string;
      dashboard: string;
    };
    hero: {
      headline: string;
      instruction: string;
      uploadBtn: string;
      cameraBtn: string;
      disclaimerShort: string;
      heroImageAlt: string;
      languagePrompt: string;
    };
    howItWorks: {
      title: string;
      subtitle: string;
      steps: Array<{ num: string; title: string; desc: string }>;
    };
    crops: {
      title: string;
      subtitle: string;
      supportedCount: (n: number) => string;
      note: string;
      viewGuide: string;
    };
    expertBanner: {
      title: string;
      desc: string;
      cta: string;
      helplineLabel: string;
      imageAlt: string;
    };
    scan: {
      title: string;
      subtitle: string;
      uploadTab: string;
      cameraTab: string;
      dropTitle: string;
      dropSubtitle: string;
      chooseFile: string;
      openCamera: string;
      capturePhoto: string;
      stopCamera: string;
      retakePhoto: string;
      removeImage: string;
      analyzeBtn: string;
      analyzing: string;
      analyzingSub: string;
      tipsTitle: string;
      tips: string[];
      errorType: string;
      errorSize: string;
      errorCamera: string;
      errorCameraDenied: string;
      errorNetwork: string;
      errorApi: string;
      supportedLabel: string;
    };
    result: {
      backToScan: string;
      title: string;
      cropLabel: string;
      predictionLabel: string;
      confidenceLabel: string;
      healthyTitle: string;
      healthyMessage: string;
      uncertainMessage: string;
      preliminaryNotice: string;
      demoModeNotice: string;
      engineKeras: string;
      engineGemini: string;
      engineDemo: string;
      overviewTitle: string;
      symptomsTitle: string;
      preventionTitle: string;
      hygieneTitle: string;
      whenExpertTitle: string;
      saveGuidance: string;
      guidanceSaved: string;
      scanAnother: string;
      contactExpertBtn: string;
      safetyNote: string;
      emptyState: string;
    };
    guide: {
      title: string;
      subtitle: string;
      allCrops: string;
      searchPlaceholder: string;
      symptoms: string;
      prevention: string;
      hygiene: string;
      expertWhen: string;
      healthyTag: string;
      diseaseTag: string;
      safetyBanner: string;
      noResults: string;
    };
    experts: {
      title: string;
      subtitle: string;
      regionLabel: string;
      callNow: string;
      visitPortal: string;
      hoursLabel: string;
      languagesLabel: string;
      honestyNote: string;
      localOfficeHint: (region: string) => string;
      verifiedLabel: string;
    };
    dashboard: {
      title: string;
      subtitle: string;
      allTab: string;
      savedTab: string;
      totalScans: string;
      healthyCount: string;
      flaggedCount: string;
      uncertainCount: string;
      emptyHistory: string;
      emptySaved: string;
      startFirstScan: string;
      viewResult: string;
      deleteItem: string;
      storageNoticeLocal: string;
      storageNoticeCloud: string;
      clearHistory: string;
      confirmClear: string;
      cancel: string;
      dateLabel: string;
      save: string;
      saved: string;
    };
    footer: {
      copyright: string;
      disclaimer: string;
    };
  }
> = {
  ta: {
    brand: 'பயிர் மொழி',
    brandEn: 'Paiyir Mozhi',
    tagline: 'பயிரின் மொழியை அறிந்து, விவசாயத்தை பாதுகாப்போம்.',
    taglineSecondary: 'Understand Your Crops. Protect Your Farming.',
    nav: {
      home: 'முகப்பு',
      scan: 'பரிசோதனை',
      guide: 'வழிகாட்டி',
      experts: 'நிபுணர்கள்',
      dashboard: 'வரலாறு',
    },
    hero: {
      headline: 'பயிரின் மொழியை அறிந்து, விவசாயத்தை பாதுகாப்போம்.',
      instruction: 'உங்கள் பயிரின் இலைப் படத்தை பதிவேற்றுங்கள். நோயைக் கண்டறிய உதவுகிறோம்.',
      uploadBtn: 'இலைப் படம் பதிவேற்று',
      cameraBtn: 'புகைப்படம் எடு',
      disclaimerShort: 'குடைமிளகாய், உருளைக்கிழங்கு, தக்காளி பயிர்களுக்கான முதற்கட்ட AI வழிகாட்டுதல்.',
      heroImageAlt: 'காலை சூரிய ஒளியில் பசுமையான தக்காளி மற்றும் குடைமிளகாய் தோட்டம்',
      languagePrompt: 'மொழி',
    },
    howItWorks: {
      title: 'எப்படிப் பயன்படுத்துவது?',
      subtitle: 'மூன்று எளிய படிகளில் உங்கள் பயிர் இலையைப் பரிசோதிக்கலாம்.',
      steps: [
        {
          num: '01',
          title: 'இலையைத் தெளிவாகப் படமெடுக்கவும்',
          desc: 'நல்ல பகல் வெளிச்சத்தில் பாதிக்கப்பட்ட அல்லது ஆரோக்கியமான இலையை அருகில் இருந்து படமெடுக்கவும்.',
        },
        {
          num: '02',
          title: 'முதற்கட்ட AI ஆய்வு',
          desc: 'குடைமிளகாய், உருளைக்கிழங்கு, தக்காளி ஆகிய 15 இலை வகைகளில் ஒன்றை அமைப்பு பகுப்பாய்வு செய்யும்.',
        },
        {
          num: '03',
          title: 'பாதுகாப்பு வழிகாட்டுதல் பெறுக',
          desc: 'எளிய தடுப்பு முறைகள், தோட்ட சுத்தம் மற்றும் தேவைப்படின் வேளாண் நிபுணர் உதவியைப் பெறுங்கள்.',
        },
      ],
    },
    crops: {
      title: 'ஆதரிக்கப்படும் பயிர்கள்',
      subtitle: 'தற்போது கீழ்க்கண்ட 3 பயிர்களின் 15 வகை இலை நிலைகளை மட்டுமே இந்த அமைப்பு அடையாளம் காணும்.',
      supportedCount: (n: number) => `${n} இலை வகைகள்`,
      note: 'பிற பயிர்களின் படங்களை பதிவேற்றினால், தவறான முடிவைக் காட்டாமல் நிச்சயமற்ற முடிவு எனத் தெரிவிக்கும்.',
      viewGuide: 'நோய் வழிகாட்டியைப் பார்',
    },
    expertBanner: {
      title: 'வேளாண் நிபுணர் உதவி',
      desc: 'நோய் தீவிரமாக இருந்தாலோ அல்லது படம் தெளிவாக இல்லாவிட்டாலோ அதிகாரப்பூர்வ வேளாண் விரிவாக்க மையங்கள் மற்றும் கிசான் அழைப்பு மையத்தைத் தொடர்பு கொள்ளவும்.',
      cta: 'நிபுணர் விவரங்களைப் பார்',
      helplineLabel: 'இலவச கிசான் அழைப்பு மையம்: 1800-180-1551',
      imageAlt: 'பகல் வெளிச்சத்தில் விவசாயி ஒருவர் மொபைல் மூலம் பயிர் இலையைப் பரிசோதிக்கிறார்',
    },
    scan: {
      title: 'பயிர் இலைப் பரிசோதனை',
      subtitle: 'JPG, JPEG அல்லது PNG வடிவ இலைப் படத்தைப் பதிவேற்றவும் அல்லது கேமரா மூலம் படமெடுக்கவும்.',
      uploadTab: 'படம் பதிவேற்று',
      cameraTab: 'கேமரா',
      dropTitle: 'இலைப் படத்தைத் தேர்ந்தெடுக்க இங்கே தட்டவும்',
      dropSubtitle: 'JPG, JPEG, PNG மட்டுமே · அதிகபட்ச அளவு 5 MB',
      chooseFile: 'கோப்பைத் தேர்ந்தெடு',
      openCamera: 'கேமராவைத் திற',
      capturePhoto: 'புகைப்படம் எடு',
      stopCamera: 'கேமராவை நிறுத்து',
      retakePhoto: 'மீண்டும் எடு',
      removeImage: 'படத்தை நீக்கு',
      analyzeBtn: 'படத்தை ஆய்வு செய்',
      analyzing: 'இலைப் படம் ஆய்வு செய்யப்படுகிறது...',
      analyzingSub: 'தயவுசெய்து சில விநாடிகள் காத்திருக்கவும்.',
      tipsTitle: 'தெளிவான முடிவிற்கான குறிப்புகள்',
      tips: [
        'இலை மீது நேரடி நிழல் இல்லாத பகல் வெளிச்சத்தைப் பயன்படுத்தவும்.',
        'ஒரு இலையை மையமாக வைத்து தெளிவாகப் படமெடுக்கவும்.',
        'பின்புலம் எளிமையாக இருக்கும்படி கவனிக்கவும்.',
      ],
      errorType: 'தவறான கோப்பு வகை. தயவுசெய்து JPG, JPEG அல்லது PNG படத்தை மட்டும் பதிவேற்றவும்.',
      errorSize: 'படத்தின் அளவு 5 MB-ஐ விட அதிகமாக உள்ளது. சிறிய அளவிலான படத்தைத் தேர்ந்தெடுக்கவும்.',
      errorCamera: 'இந்தச் சாதனத்தில் நேரடி கேமராவைத் தொடங்க முடியவில்லை. அதற்குப் பதிலாக படத்தைப் பதிவேற்றவும்.',
      errorCameraDenied: 'கேமரா அனுமதி மறுக்கப்பட்டுள்ளது. உலாவி அமைப்புகளில் அனுமதி அளித்து மீண்டும் முயற்சிக்கவும்.',
      errorNetwork: 'சேவையகத்துடன் இணைக்க முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
      errorApi: 'படத்தை ஆய்வு செய்வதில் சிக்கல் ஏற்பட்டது. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.',
      supportedLabel: 'ஆதரிக்கப்படும் பயிர்கள்: குடைமிளகாய் · உருளைக்கிழங்கு · தக்காளி',
    },
    result: {
      backToScan: 'புதிய பரிசோதனை',
      title: 'ஆய்வு முடிவு',
      cropLabel: 'கண்டறியப்பட்ட பயிர்',
      predictionLabel: 'சாத்தியமான நிலை',
      confidenceLabel: 'நம்பிக்கை அளவு',
      healthyTitle: 'நல்ல செய்தி — இலை ஆரோக்கியமாக உள்ளது',
      healthyMessage: 'இந்த இலையில் வெளிப்படையான நோய் அறிகுறிகள் எதுவும் கண்டறியப்படவில்லை. தொடர்ந்து வழக்கமான பராமரிப்பைத் தொடருங்கள்.',
      uncertainMessage: 'நோயை உறுதியாகக் கண்டறிய முடியவில்லை. தெளிவான படத்தைப் பதிவேற்றவும் அல்லது வேளாண் நிபுணரை அணுகவும்.',
      preliminaryNotice: 'இந்த AI முடிவு முதற்கட்ட வழிகாட்டுதல் மட்டுமே. இது உறுதிப்படுத்தப்பட்ட வேளாண் பரிசோதனை அல்லது அதிகாரப்பூர்வ கண்டறிதல் அல்ல.',
      demoModeNotice: 'பயிற்சி பெற்ற Keras மாதிரி கோப்பு இன்னும் இணைக்கப்படவில்லை; இந்த முடிவு மாதிரி முறை விளக்கமாகக் காட்டப்படுகிறது.',
      engineKeras: 'MobileNetV2 (Keras)',
      engineGemini: 'AI பார்வை ஆய்வு',
      engineDemo: 'மாதிரி முறை',
      overviewTitle: 'நோய் பற்றிய அறிமுகம்',
      symptomsTitle: 'அடிப்படை அறிகுறிகள்',
      preventionTitle: 'பொதுவான தடுப்பு முறைகள்',
      hygieneTitle: 'தோட்ட சுகாதார ஆலோசனைகள்',
      whenExpertTitle: 'எப்போது வேளாண் நிபுணரை அணுக வேண்டும்?',
      saveGuidance: 'வழிகாட்டுதலைச் சேமி',
      guidanceSaved: 'சேமிக்கப்பட்டது',
      scanAnother: 'மற்றொரு படத்தை ஆய்வு செய்',
      contactExpertBtn: 'வேளாண் நிபுணரைத் தொடர்பு கொள்',
      safetyNote: 'பாதுகாப்பு குறிப்பு: உறுதிப்படுத்தப்படாத பூச்சிக்கொல்லி அளவுகள் அல்லது இரசாயனக் கலவை பரிந்துரைகள் இங்கு வழங்கப்படவில்லை. மருந்து ஆலோசனைக்கு எப்போதும் உள்ளூர் வேளாண் அலுவலரை அணுகவும்.',
      emptyState: 'காண்பிக்க எந்த ஆய்வு முடிவும் இல்லை. முதலில் ஒரு இலைப் படத்தைப் பதிவேற்றவும்.',
    },
    guide: {
      title: 'பயிர் நோய் வழிகாட்டி',
      subtitle: 'ஆதரிக்கப்படும் 3 பயிர்களின் 15 வகை இலை நிலைகள், அறிகுறிகள் மற்றும் பாதுகாப்பான தடுப்பு முறைகள்.',
      allCrops: 'அனைத்துப் பயிர்கள்',
      searchPlaceholder: 'நோய் அல்லது பயிர் பெயரைத் தேடுங்கள்...',
      symptoms: 'அறிகுறிகள்',
      prevention: 'தடுப்பு முறைகள்',
      hygiene: 'தோட்ட சுத்தம்',
      expertWhen: 'நிபுணரை அணுக வேண்டிய நேரம்',
      healthyTag: 'ஆரோக்கியம்',
      diseaseTag: 'நோய்',
      safetyBanner: 'இங்கு உள்ள தகவல்கள் பொதுவான தடுப்பு மற்றும் தோட்ட சுகாதார வழிகாட்டுதல்கள் மட்டுமே. இரசாயன மருந்து அளவுகளுக்கு வேளாண் அலுவலரை அணுகவும்.',
      noResults: 'உங்கள் தேடலுக்குப் பொருந்தும் நோய் தகவல் கிடைக்கவில்லை.',
    },
    experts: {
      title: 'வேளாண் நிபுணர் உதவி',
      subtitle: 'பயிர் நோய் உறுதிப்படுத்தலுக்கும் நேரடி ஆலோசனைக்கும் அதிகாரப்பூர்வ வேளாண் துறை வளங்கள்.',
      regionLabel: 'பகுதியைத் தேர்ந்தெடுக்கவும்',
      callNow: 'அழைக்கவும்',
      visitPortal: 'இணையதளம் செல்க',
      hoursLabel: 'நேரம்',
      languagesLabel: 'மொழிகள்',
      honestyNote: 'போலி நிபுணர் பெயர்கள் அல்லது உறுதிப்படுத்தப்படாத தனிநபர் தொலைபேசி எண்கள் இங்கு இடம்பெறவில்லை. கீழே உள்ளவை அனைத்தும் அதிகாரப்பூர்வ பொது வேளாண் வளங்கள் மட்டுமே.',
      localOfficeHint: (region: string) =>
        `${region} பகுதிக்கான உள்ளூர் உதவி வேளாண்மை அலுவலர் அல்லது மாவட்ட வேளாண் அறிவியல் மையத்தை (KVK) கண்டறிய கீழே உள்ள ICAR/TNAU இணைப்புகளையும் கிசான் அழைப்பு மையத்தையும் பயன்படுத்தவும்.`,
      verifiedLabel: 'அதிகாரப்பூர்வ வளம்',
    },
    dashboard: {
      title: 'எனது பரிசோதனை வரலாறு',
      subtitle: 'நீங்கள் முன்பு செய்த இலைப் பரிசோதனைகள் மற்றும் சேமித்த வழிகாட்டுதல்களை இங்கே பார்க்கலாம்.',
      allTab: 'அனைத்துப் பரிசோதனைகள்',
      savedTab: 'சேமித்தவை',
      totalScans: 'மொத்தப் பரிசோதனைகள்',
      healthyCount: 'ஆரோக்கியமானவை',
      flaggedCount: 'நோய் அறிகுறிகள்',
      uncertainCount: 'உறுதியற்றவை',
      emptyHistory: 'இதுவரை எந்த இலைப் படமும் பரிசோதிக்கப்படவில்லை.',
      emptySaved: 'நீங்கள் இன்னும் எந்த வழிகாட்டுதலையும் சேமிக்கவில்லை.',
      startFirstScan: 'முதல் பரிசோதனையைத் தொடங்கு',
      viewResult: 'முடிவைப் பார்',
      deleteItem: 'நீக்கு',
      storageNoticeLocal: 'உங்கள் பரிசோதனை வரலாறு இந்தச் சாதனத்தில் பாதுகாப்பாகச் சேமிக்கப்படுகிறது. Supabase இணைக்கப்பட்டால் அனைத்துச் சாதனங்களிலும் ஒத்திசைக்கப்படும்.',
      storageNoticeCloud: 'உங்கள் பரிசோதனை வரலாறு Supabase தரவுத்தளத்தில் பாதுகாப்பாகச் சேமிக்கப்படுகிறது.',
      clearHistory: 'வரலாற்றை அழி',
      confirmClear: 'அனைத்தையும் அழிக்கவா?',
      cancel: 'ரத்து',
      dateLabel: 'தேதி',
      save: 'சேமி',
      saved: 'சேமிக்கப்பட்டது',
    },
    footer: {
      copyright: 'பயிர் மொழி (Paiyir Mozhi) · விவசாயிகளுக்கான முதற்கட்ட பயிர் நோய் வழிகாட்டி',
      disclaimer: 'AI முடிவுகள் முதற்கட்ட தகவல் மட்டுமே; உறுதிப்படுத்த வேளாண் நிபுணரை அணுகவும்.',
    },
  },
  en: {
    brand: 'பயிர் மொழி',
    brandEn: 'Paiyir Mozhi',
    tagline: 'Understand Your Crops. Protect Your Farming.',
    taglineSecondary: 'பயிரின் மொழியை அறிந்து, விவசாயத்தை பாதுகாப்போம்.',
    nav: {
      home: 'Home',
      scan: 'Scan Leaf',
      guide: 'Guide',
      experts: 'Experts',
      dashboard: 'History',
    },
    hero: {
      headline: 'Understand Your Crops. Protect Your Farming.',
      instruction: 'Upload your crop leaf image to check for possible diseases.',
      uploadBtn: 'Upload Crop Image',
      cameraBtn: 'Take Photo',
      disclaimerShort: 'Preliminary AI guidance supporting pepper, potato, and tomato crops.',
      heroImageAlt: 'Sunlit tomato and bell pepper farm rows during morning light',
      languagePrompt: 'Language',
    },
    howItWorks: {
      title: 'How It Works',
      subtitle: 'Check your crop leaf in three simple steps.',
      steps: [
        {
          num: '01',
          title: 'Take or upload a clear photo',
          desc: 'Capture one leaf in good natural daylight without heavy shadows or blur.',
        },
        {
          num: '02',
          title: 'Preliminary AI analysis',
          desc: 'Our system evaluates the leaf across 15 supported categories for pepper, potato, and tomato.',
        },
        {
          num: '03',
          title: 'Read preventive guidance',
          desc: 'View simple preventive steps, farm hygiene tips, and official agricultural expert contacts.',
        },
      ],
    },
    crops: {
      title: 'Supported Crops',
      subtitle: 'This system currently covers 15 leaf classes across three crops only.',
      supportedCount: (n: number) => `${n} leaf categories`,
      note: 'If an unsupported crop or unclear photo is uploaded, the system will return an uncertain result rather than guessing.',
      viewGuide: 'Browse disease guide',
    },
    expertBanner: {
      title: 'Agricultural Expert Assistance',
      desc: 'When symptoms appear severe or results are uncertain, reach out to official extension services and the Kisan Call Centre for direct verification.',
      cta: 'View expert resources',
      helplineLabel: 'Toll-Free Kisan Call Centre: 1800-180-1551',
      imageAlt: 'Farmer gently holding a crop leaf outdoors while photographing it with a smartphone',
    },
    scan: {
      title: 'Crop Leaf Check',
      subtitle: 'Upload a JPG, JPEG, or PNG leaf photo or capture one directly with your camera.',
      uploadTab: 'Upload Image',
      cameraTab: 'Camera',
      dropTitle: 'Tap here to choose a crop leaf image',
      dropSubtitle: 'JPG, JPEG, or PNG only · Maximum 5 MB',
      chooseFile: 'Choose File',
      openCamera: 'Open Camera',
      capturePhoto: 'Capture Photo',
      stopCamera: 'Stop Camera',
      retakePhoto: 'Retake',
      removeImage: 'Remove Image',
      analyzeBtn: 'Analyze Leaf',
      analyzing: 'Analyzing leaf image...',
      analyzingSub: 'Please wait a few seconds.',
      tipsTitle: 'Tips for a clear result',
      tips: [
        'Photograph in bright, even daylight without dark shadows.',
        'Center one leaf clearly inside the frame.',
        'Avoid blurred images or distant full-field shots.',
      ],
      errorType: 'Unsupported file type. Please upload a JPG, JPEG, or PNG image only.',
      errorSize: 'File size exceeds 5 MB. Please select a smaller image.',
      errorCamera: 'Could not start the camera on this device. Please use file upload instead.',
      errorCameraDenied: 'Camera access was denied. Please allow camera permission in your browser settings.',
      errorNetwork: 'Unable to reach the analysis server. Please check your connection and try again.',
      errorApi: 'Could not analyze the image right now. Please try again shortly.',
      supportedLabel: 'Supported crops: Pepper · Potato · Tomato',
    },
    result: {
      backToScan: 'New Check',
      title: 'Analysis Result',
      cropLabel: 'Detected Crop',
      predictionLabel: 'Possible Condition',
      confidenceLabel: 'Confidence',
      healthyTitle: 'Healthy Leaf Detected',
      healthyMessage: 'No visible signs of supported leaf diseases were found. Continue routine care and weekly monitoring.',
      uncertainMessage: 'Unable to identify the disease reliably. Please upload a clearer image or contact an agricultural expert.',
      preliminaryNotice: 'This AI prediction is preliminary guidance only and not a confirmed agricultural diagnosis.',
      demoModeNotice: 'No trained Keras model file is connected yet; this result is clearly labelled as demo mode.',
      engineKeras: 'MobileNetV2 (Keras)',
      engineGemini: 'AI Vision Check',
      engineDemo: 'Demo Mode',
      overviewTitle: 'Condition Overview',
      symptomsTitle: 'Basic Symptoms',
      preventionTitle: 'General Preventive Practices',
      hygieneTitle: 'Farm Hygiene Suggestions',
      whenExpertTitle: 'When to Contact an Agricultural Expert',
      saveGuidance: 'Save Guidance',
      guidanceSaved: 'Saved',
      scanAnother: 'Check Another Leaf',
      contactExpertBtn: 'Contact Agricultural Expert',
      safetyNote: 'Safety note: Unverified pesticide dosages or chemical mixing instructions are never provided here. Always consult a qualified agricultural officer for treatment prescriptions.',
      emptyState: 'No analysis result to display yet. Please upload a leaf image first.',
    },
    guide: {
      title: 'Disease Information Guide',
      subtitle: 'Browse all 15 supported leaf conditions, symptoms, and safe preventive care across pepper, potato, and tomato.',
      allCrops: 'All Crops',
      searchPlaceholder: 'Search crop or disease name...',
      symptoms: 'Symptoms',
      prevention: 'Preventive Practices',
      hygiene: 'Farm Hygiene',
      expertWhen: 'When to Contact an Expert',
      healthyTag: 'Healthy',
      diseaseTag: 'Disease',
      safetyBanner: 'Information below covers general preventive practices and farm hygiene only. Consult local extension staff for treatment prescriptions.',
      noResults: 'No matching disease entries found for your search.',
    },
    experts: {
      title: 'Agricultural Expert Assistance',
      subtitle: 'Verified official extension services and research portals for confirmed field diagnosis.',
      regionLabel: 'Filter by Region',
      callNow: 'Call Helpline',
      visitPortal: 'Visit Portal',
      hoursLabel: 'Hours',
      languagesLabel: 'Languages',
      honestyNote: 'No fake expert profiles or unverified personal phone numbers are listed. Every contact below is an official public agricultural resource.',
      localOfficeHint: (region: string) =>
        `To reach the local agricultural extension officer or Krishi Vigyan Kendra (KVK) serving ${region}, use the official ICAR/TNAU portals below or call the toll-free Kisan Call Centre.`,
      verifiedLabel: 'Official Resource',
    },
    dashboard: {
      title: 'Prediction History',
      subtitle: 'Review your previous crop leaf analyses and saved preventive guidance.',
      allTab: 'All Checks',
      savedTab: 'Saved Guidance',
      totalScans: 'Total Checks',
      healthyCount: 'Healthy',
      flaggedCount: 'Needs Review',
      uncertainCount: 'Uncertain',
      emptyHistory: 'You have not analyzed any leaf images yet.',
      emptySaved: 'You have not saved any guidance entries yet.',
      startFirstScan: 'Start First Check',
      viewResult: 'View Result',
      deleteItem: 'Delete',
      storageNoticeLocal: 'History is stored securely on this device. Connect Supabase environment variables to enable cloud sync across devices.',
      storageNoticeCloud: 'History is synced with your Supabase database.',
      clearHistory: 'Clear History',
      confirmClear: 'Clear all history?',
      cancel: 'Cancel',
      dateLabel: 'Date',
      save: 'Save',
      saved: 'Saved',
    },
    footer: {
      copyright: 'பயிர் மொழி (Paiyir Mozhi) · Preliminary Crop Health Guidance',
      disclaimer: 'AI predictions are preliminary guidance only. Confirm with an agricultural expert.',
    },
  },
};
