import type { DiseaseInfo, ModelClassName } from '../types/app.ts';

export const DISEASE_DATABASE: DiseaseInfo[] = [
  {
    id: 'Pepper__bell___Bacterial_spot',
    crop: 'Pepper',
    cropName: { ta: 'குடைமிளகாய் (மிளகாய்)', en: 'Pepper (Bell)' },
    name: { ta: 'பாக்டீரியா இலைப் புள்ளி நோய்', en: 'Bacterial Spot' },
    isHealthy: false,
    severity: 'high',
    overview: {
      ta: 'குடைமிளகாய் இலைகளில் சிறிய நீர் ஊறிய புள்ளிகள் தோன்றி, பின்னர் அவை பழுப்பு அல்லது கருப்பு நிறமாக மாறும் பாக்டீரியா தொற்றாகும். ஈரப்பதம் அதிகமான காலநிலை மற்றும் மேலிருந்து நீர் பாய்ச்சுதலின் போது இது விரைவாகப் பரவுகிறது.',
      en: 'A bacterial infection that causes small water-soaked spots on pepper leaves, which gradually turn dark brown or black. It spreads quickly during warm, humid weather and with overhead splashing water.',
    },
    symptoms: {
      ta: [
        'இலைகளில் சிறிய, வட்டமான அல்லது ஒழுங்கற்ற பழுப்பு-கருப்பு புள்ளிகள் தோன்றுதல்',
        'புள்ளிகளைச் சுற்றி மஞ்சள் நிற வளையம் காணப்படுதல்',
        'கடுமையாக பாதிக்கப்பட்ட இலைகள் மஞ்சளாகி உதிர்ந்து விடுதல்',
        'காய்களில் சொரசொரப்பான, சற்று உயர்ந்த புள்ளிகள் தென்படுதல்',
      ],
      en: [
        'Small, circular to irregular dark brown or black spots on leaves',
        'Yellowish halos developing around older leaf spots',
        'Severely affected leaves turning yellow and dropping early',
        'Raised, rough scabby spots occasionally appearing on fruits',
      ],
    },
    preventivePractices: {
      ta: [
        'சான்றளிக்கப்பட்ட, நோயில்லா விதைகள் மற்றும் ஆரோக்கியமான நாற்றுகளைப் பயன்படுத்தவும்',
        'இலைகள் மீது நீர் தெறிக்காமல் இருக்க சொட்டு நீர் பாசனத்தை (Drip Irrigation) தேர்வு செய்யவும்',
        'செடிகளுக்கு இடையே நல்ல காற்றோட்டம் இருக்கும் வகையில் சரியான இடைவெளியில் நடவு செய்யவும்',
        'ஒவ்வொரு பருவத்திலும் பயிர் சுழற்சி (Crop Rotation) முறையைக் கடைபிடிக்கவும்',
      ],
      en: [
        'Start with certified, disease-free seeds and healthy seedlings',
        'Use drip irrigation instead of overhead watering to keep leaves dry',
        'Maintain proper plant spacing for strong airflow between rows',
        'Practice crop rotation with non-host crops between seasons',
      ],
    },
    farmHygiene: {
      ta: [
        'இலைகள் ஈரமாக இருக்கும் போது தோட்டத்தில் வேலை செய்வதையும் செடிகளைக் கையாள்வதையும் தவிர்க்கவும்',
        'கடுமையாக பாதிக்கப்பட்ட இலைகள் மற்றும் செடி கழிவுகளை அகற்றி பாதுகாப்பாக அப்புறப்படுத்தவும்',
        'தோட்டத்தில் பயன்படுத்தும் கத்திரி மற்றும் கருவிகளை சுத்தமாகக் கழுவிய பின் பயன்படுத்தவும்',
      ],
      en: [
        'Avoid working in the field when foliage is wet to limit bacterial spread',
        'Remove and safely dispose of heavily infected leaves and crop residue',
        'Clean and wash hand tools after working near affected plants',
      ],
    },
    whenToContactExpert: {
      ta: 'இலை உதிர்வு வேகமாக அதிகரித்தாலோ, காய்களிலும் புள்ளிகள் பரவினாலோ அல்லது அடுத்தடுத்த பாத்திகளில் தொற்று கண்டறியப்பட்டாலோ அருகிலுள்ள வேளாண் விரிவாக்க அலுவலர் அல்லது வேளாண் அறிவியல் மையத்தை (KVK) அணுகவும்.',
      en: 'Contact your local agricultural extension officer or Krishi Vigyan Kendra (KVK) if leaf drop accelerates, fruit spotting appears, or symptoms spread across multiple rows.',
    },
  },
  {
    id: 'Pepper__bell___healthy',
    crop: 'Pepper',
    cropName: { ta: 'குடைமிளகாய் (மிளகாய்)', en: 'Pepper (Bell)' },
    name: { ta: 'ஆரோக்கியமான இலை', en: 'Healthy' },
    isHealthy: true,
    severity: 'healthy',
    overview: {
      ta: 'இந்தக் குடைமிளகாய் இலையில் வெளிப்படையான நோய் அறிகுறிகள் எதுவும் இல்லை. இலை நிறம், வடிவம் மற்றும் மேற்பரப்பு சீராகவும் ஆரோக்கியமாகவும் காணப்படுகிறது.',
      en: 'This pepper leaf shows no visible signs of disease. Leaf color, surface texture, and structure appear uniform and healthy.',
    },
    symptoms: {
      ta: [
        'சீரான அடர் பச்சை நிற இலைப் பரப்பு',
        'புள்ளிகள், மஞ்சள் நிறம் அல்லது சுருக்கங்கள் இல்லை',
        'இலை விளிம்புகள் மற்றும் நரம்புகள் ஆரோக்கியமாக உள்ளன',
      ],
      en: [
        'Even, vibrant green leaf surface',
        'No spots, yellowing halos, or curling',
        'Smooth edges and clear, healthy veins',
      ],
    },
    preventivePractices: {
      ta: [
        'தொடர்ந்து வேர் பகுதியில் மட்டும் சமச்சீரான நீர் பாசனம் அளிக்கவும்',
        'வாரத்திற்கு ஒருமுறை செடியின் அடி மற்றும் மேல் இலைகளைப் பரிசோதிக்கவும்',
        'மண்ணின் ஈரப்பதத்தை சமமாகப் பராமரிக்கவும், தேங்கி நிற்கும் நீரை வடிக்கவும்',
      ],
      en: [
        'Continue balanced watering at the root zone',
        'Inspect both upper and lower leaf surfaces once a week',
        'Maintain good soil drainage to prevent waterlogging',
      ],
    },
    farmHygiene: {
      ta: [
        'தோட்ட வரப்புகளை களைகள் இன்றி சுத்தமாக வைத்திருக்கவும்',
        'காய்ந்த அல்லது உதிர்ந்த இலைகளை அவ்வப்போது அகற்றவும்',
      ],
      en: [
        'Keep field borders clear of weeds that can harbor pests',
        'Clear away fallen or dry leaves regularly',
      ],
    },
    whenToContactExpert: {
      ta: 'தற்போது ஆரோக்கியமாக இருந்தாலும், இலைகளில் திடீர் நிற மாற்றம், பூச்சித் தாக்குதல் அல்லது வாடல் தென்பட்டால் உடனடியாக வேளாண் நிபுணரைத் தொடர்பு கொள்ளவும்.',
      en: 'No urgent action needed. Reach out to an agricultural expert if you later notice sudden yellowing, wilting, or unusual spots.',
    },
  },
  {
    id: 'Potato___Early_blight',
    crop: 'Potato',
    cropName: { ta: 'உருளைக்கிழங்கு', en: 'Potato' },
    name: { ta: 'முன்பருவ இலை கருகல் நோய்', en: 'Early Blight' },
    isHealthy: false,
    severity: 'moderate',
    overview: {
      ta: 'உருளைக்கிழங்கில் காணப்படும் ஒரு பூஞ்சை நோயாகும். முதலில் பழைய, கீழ்புற இலைகளில் வளைய வடிவிலான (Target-like) பழுப்புப் புள்ளிகள் தோன்றி, பின்னர் மேல் இலைகளுக்கும் பரவக்கூடும்.',
      en: 'A common fungal condition that typically begins on older, lower potato leaves as dark brown spots with concentric rings, resembling a target pattern.',
    },
    symptoms: {
      ta: [
        'கீழ்புற இலைகளில் அடர் பழுப்பு நிற வளையப் புள்ளிகள்',
        'புள்ளிகளைச் சுற்றி இலை மஞ்சளாக மாறுதல்',
        'பாதிக்கப்பட்ட இலைகள் காய்ந்து உலர்ந்து போதல்',
      ],
      en: [
        'Dark brown spots with concentric ring patterns on lower leaves',
        'Yellowing of leaf tissue surrounding the spots',
        'Older leaves gradually drying out and turning brittle',
      ],
    },
    preventivePractices: {
      ta: [
        'சீரான இடைவெளி மற்றும் போதுமான சூரிய ஒளி, காற்றோட்டம் கிடைக்கும்படி நடவு செய்யவும்',
        'தழைச்சத்து உள்ளிட்ட ஊட்டச்சத்துக்களை மண் பரிசோதனைப்படி சமச்சீராக இடவும்',
        'மேலிருந்து நீர் பாய்ச்சுவதைக் குறைத்து காலை நேரங்களில் பாசனம் செய்யவும்',
        'அடுத்தடுத்த பருவங்களில் உருளைக்கிழங்கு அல்லாத மாற்றுப் பயிர்களை பயிரிடவும்',
      ],
      en: [
        'Space plants well to ensure sunlight penetration and airflow',
        'Maintain balanced soil nutrition to keep foliage resilient',
        'Avoid late-evening overhead irrigation so leaves dry quickly',
        'Rotate with non-solanaceous crops in subsequent seasons',
      ],
    },
    farmHygiene: {
      ta: [
        'அறுவடைக்குப் பின் தோட்டத்தில் எஞ்சியுள்ள செடி கழிவுகளை முழுமையாக அகற்றவும்',
        'பாதிக்கப்பட்ட கீழ் இலைகளை சேகரித்து வயலுக்கு வெளியே அப்புறப்படுத்தவும்',
      ],
      en: [
        'Remove remaining plant debris promptly after harvest',
        'Collect and remove severely spotted lower leaves from the field',
      ],
    },
    whenToContactExpert: {
      ta: 'கருப்புப் புள்ளிகள் தண்டு பகுதிக்கோ அல்லது புதிய மேல் இலைகளுக்கோ வேகமாகப் பரவினால், உங்கள் பகுதி வேளாண் அலுவலரின் ஆலோசனையைப் பெறவும்.',
      en: 'Consult a local agricultural extension officer if lesions move rapidly up onto newer leaves or stems.',
    },
  },
  {
    id: 'Potato___Late_blight',
    crop: 'Potato',
    cropName: { ta: 'உருளைக்கிழங்கு', en: 'Potato' },
    name: { ta: 'பின்பருவ இலை கருகல் நோய்', en: 'Late Blight' },
    isHealthy: false,
    severity: 'high',
    overview: {
      ta: 'குளிர்ந்த, அதிக ஈரப்பதமான காலநிலையில் மிக வேகமாகப் பரவும் தீவிரமான பூஞ்சை/நீர்ப்பூஞ்சை நோயாகும். தக்க நேரத்தில் கவனிக்காவிட்டால் இலைகள் மற்றும் கிழங்குகளைப் பாதிக்கக்கூடும்.',
      en: 'A serious, fast-spreading disease favored by cool, damp, and overcast weather. Early detection and quick consultation with agricultural experts are essential.',
    },
    symptoms: {
      ta: [
        'இலை ஓரங்களிலும் நுனிகளிலும் ஒழுங்கற்ற பச்சை-கருப்பு அல்லது பழுப்பு நீர் ஊறிய திட்டுகள்',
        'காலை ஈரப்பதத்தின் போது இலையின் அடிப்பகுதியில் வெண்மையான பஞ்சு போன்ற வளர்ச்சி',
        'தண்டுகளில் கருமையான திட்டுகள் மற்றும் விரைவான வாடல்',
      ],
      en: [
        'Irregular, water-soaked dark green to brown blotches along leaf edges and tips',
        'Fine white fuzzy growth sometimes visible under leaves in humid mornings',
        'Dark lesions on stems and rapid collapsing of foliage',
      ],
    },
    preventivePractices: {
      ta: [
        'நோய் எதிர்ப்பு திறன் கொண்ட, சான்றளிக்கப்பட்ட விதை கிழங்குகளை மட்டும் தேர்ந்தெடுக்கவும்',
        'வயலில் மழைநீர் அல்லது பாசன நீர் தேங்காமல் நல்ல வடிகால் அமைப்பை ஏற்படுத்தவும்',
        'குளிர் மற்றும் பனி மூட்டமான நாட்களில் பயிரை தினமும் கண்காணிக்கவும்',
      ],
      en: [
        'Use certified disease-free seed tubers and tolerant varieties when available',
        'Ensure strong field drainage to prevent standing moisture',
        'Scout fields daily during cool, humid, or cloudy weather',
      ],
    },
    farmHygiene: {
      ta: [
        'தொற்று கண்ட செடிகளை உடனடியாகத் தனிமைப்படுத்தி வேளாண் அலுவலரின் வழிகாட்டுதலின்படி அகற்றவும்',
        'பயிர்கள் ஈரமாக இருக்கும்போது வயலுக்குள் செல்லாமல் இருக்கவும்',
        'கிடங்குகளில் ஆரோக்கியமற்ற அல்லது அழுகிய கிழங்குகளை சேமிக்க வேண்டாம்',
      ],
      en: [
        'Isolate affected patches and manage infected debris as advised by extension officers',
        'Limit walking through wet fields to reduce spore transfer',
        'Avoid storing damaged or suspicious tubers with healthy stock',
      ],
    },
    whenToContactExpert: {
      ta: 'இந்த நோய்க்கான அறிகுறிகள் தென்பட்டால் உடனடியாக அருகிலுள்ள வேளாண் துறை அலுவலகம் அல்லது கிசான் அழைப்பு மையத்தை (1800-180-1551) தொடர்பு கொண்டு நேரடிப் பரிசோதனை செய்யவும்.',
      en: 'Seek immediate expert verification from your local agriculture department or call the Kisan Call Centre (1800-180-1551), as late blight can spread rapidly across neighboring fields.',
    },
  },
  {
    id: 'Potato___healthy',
    crop: 'Potato',
    cropName: { ta: 'உருளைக்கிழங்கு', en: 'Potato' },
    name: { ta: 'ஆரோக்கியமான இலை', en: 'Healthy' },
    isHealthy: true,
    severity: 'healthy',
    overview: {
      ta: 'இந்த உருளைக்கிழங்கு இலை ஆரோக்கியமானதாகக் காணப்படுகிறது. கருகல் புள்ளிகள், வாடல் அல்லது நிற மாற்றம் எதுவும் தெரியவில்லை.',
      en: 'This potato leaf appears healthy, with no visible blight blotches, yellowing rings, or abnormal lesions.',
    },
    symptoms: {
      ta: [
        'தெளிவான பச்சை நிறம் மற்றும் நரம்புகளின் சீரான அமைப்பு',
        'இலை நுனிகளில் கருகல் அல்லது ஈரத் திட்டுகள் இல்லை',
      ],
      en: [
        'Bright green leaf coloration with uniform vein structure',
        'No dark tips, water-soaked margins, or fuzzy undersides',
      ],
    },
    preventivePractices: {
      ta: [
        'குளிர் மற்றும் பனி நாட்களில் தொடர்ந்து வாரம் இருமுறை இலைகளைச் சரிபார்க்கவும்',
        'சீரான வடிகால் மற்றும் வேர் பகுதி பாசனத்தைப் பராமரிக்கவும்',
      ],
      en: [
        'Keep monitoring lower and upper leaves twice a week during humid spells',
        'Maintain proper soil drainage and steady root-zone watering',
      ],
    },
    farmHygiene: {
      ta: [
        'களைகளைக் கட்டுப்படுத்தி காற்றோட்டத்தை உறுதி செய்யவும்',
        'விவசாயக் கருவிகளை சுத்தமாக வைத்திருக்கவும்',
      ],
      en: [
        'Manage weeds around ridges to maintain air circulation',
        'Keep farm tools clean between field blocks',
      ],
    },
    whenToContactExpert: {
      ta: 'இலை நுனிகளில் திடீரென பழுப்பு நிறத் திட்டுகளோ அல்லது ஈரமான புள்ளிகளோ தோன்றினால் உடனடியாக வேளாண் நிபுணரை அணுகவும்.',
      en: 'Contact an expert if sudden dark water-soaked patches or concentric rings appear on foliage.',
    },
  },
  {
    id: 'Tomato_Bacterial_spot',
    crop: 'Tomato',
    cropName: { ta: 'தக்காளி', en: 'Tomato' },
    name: { ta: 'பாக்டீரியா இலைப் புள்ளி நோய்', en: 'Bacterial Spot' },
    isHealthy: false,
    severity: 'high',
    overview: {
      ta: 'தக்காளி இலைகள், தண்டுகள் மற்றும் காய்களில் சிறிய பழுப்பு/கருப்பு புள்ளிகளை உருவாக்கும் பாக்டீரியா தொற்றாகும். மழை மற்றும் ஈரப்பதமான காலநிலையில் எளிதில் பரவும்.',
      en: 'A bacterial disease producing small dark spots on tomato leaves, stems, and fruit. It commonly spreads via rain splash, wet handling, and contaminated seeds.',
    },
    symptoms: {
      ta: [
        'சிறிய, அடர் பழுப்பு முதல் கருப்பு நிற புள்ளிகள் இலைகளில் தோன்றுதல்',
        'புள்ளிகள் ஒன்றிணைந்து இலை விளிம்புகள் கருகியது போல காணப்படுதல்',
        'இளம் காய்களில் சிறிய சொரசொரப்பான புள்ளிகள் ஏற்படுதல்',
      ],
      en: [
        'Small dark brown to black spots across leaf surfaces',
        'Spots merging together and causing scorched leaf edges',
        'Small raised rough spots appearing on developing fruit',
      ],
    },
    preventivePractices: {
      ta: [
        'தரமான, நோயில்லா விதைகள் மற்றும் நாற்றுப் பண்ணையில் இருந்து ஆரோக்கியமான நாற்றுகளை வாங்கவும்',
        'மேலிருந்து நீர் ஊற்றுவதைத் தவிர்த்து வேர் பகுதிக்கு மட்டும் நீர் விடவும்',
        'தக்காளி செடிகளுக்கு குச்சி கட்டி (Staking) காற்றோட்டம் ஏற்படுத்தவும்',
        'பயிர் சுழற்சியை தவறாமல் பின்பற்றவும்',
      ],
      en: [
        'Use certified disease-free seeds and inspect seedlings before transplanting',
        'Water at the base of the plant to avoid splashing soil onto leaves',
        'Stake and prune plants lightly for improved air movement',
        'Rotate tomatoes away from pepper and potato beds in following seasons',
      ],
    },
    farmHygiene: {
      ta: [
        'இலைகளில் பனி அல்லது மழை நீர் இருக்கும் போது வயலில் வேலை செய்ய வேண்டாம்',
        'பாதிக்கப்பட்ட செடி பாகங்களை அகற்றி, வயலுக்கு வெளியே அப்புறப்படுத்தவும்',
        'கருவிகள் மற்றும் கைகளை சுத்தமாக வைத்திருக்கவும்',
      ],
      en: [
        'Avoid handling tomato foliage when leaves are damp',
        'Clear out heavily affected foliage and end-of-season crop debris',
        'Wash tools and hands before moving between plots',
      ],
    },
    whenToContactExpert: {
      ta: 'பூக்கள் உதிர்வது அதிகரித்தாலோ அல்லது காய்கள் மீது அதிக புள்ளிகள் தோன்றினாலோ வேளாண் விரிவாக்க மையத்தை அணுகவும்.',
      en: 'Reach out to a local extension officer if blossoms drop heavily or fruit spotting becomes widespread.',
    },
  },
  {
    id: 'Tomato_Early_blight',
    crop: 'Tomato',
    cropName: { ta: 'தக்காளி', en: 'Tomato' },
    name: { ta: 'முன்பருவ இலை கருகல் நோய்', en: 'Early Blight' },
    isHealthy: false,
    severity: 'moderate',
    overview: {
      ta: 'தக்காளி பயிரில் மிகப் பொதுவாகக் காணப்படும் பூஞ்சை நோயாகும். செடியின் கீழ்புற முதிர்ந்த இலைகளில் வட்ட வளையப் புள்ளிகள் முதலில் தோன்றி மேல்நோக்கிப் பரவுகின்றன.',
      en: 'A frequent fungal disease of tomato that starts on older, lower leaves with distinctive dark concentric rings before moving upward.',
    },
    symptoms: {
      ta: [
        'இலைகளில் வளைய வடிவ (Bullseye) பழுப்புப் புள்ளிகள்',
        'புள்ளிகளைச் சுற்றி மஞ்சள் நிறப் பரவல்',
        'கீழ் இலைகள் முதலில் காய்ந்து உதிர்தல்',
      ],
      en: [
        'Dark brown spots with concentric ring patterns (bullseye appearance)',
        'Surrounding yellow tissue on affected leaves',
        'Gradual browning and drying starting from lower leaves',
      ],
    },
    preventivePractices: {
      ta: [
        'மண் துளிகள் இலைகளில் தெறிப்பதைத் தடுக்க மூடாக்கு (Mulching) இடவும்',
        'தக்காளி செடிகளுக்கு இடையே சரியான இடைவெளி மற்றும் ஆதாரக் குச்சிகள் அமைக்கவும்',
        'அடிப்பகுதி இலைகள் மண்ணைத் தொடாமல் சீராக பராமரிக்கவும்',
      ],
      en: [
        'Apply organic mulching around bases to prevent soil splash',
        'Stake plants and leave sufficient spacing for quick drying after dew',
        'Keep the lowest leaves clear of direct soil contact',
      ],
    },
    farmHygiene: {
      ta: [
        'பழுத்து காய்ந்த கீழ் இலைகளை கவனமாக அகற்றவும்',
        'பருவ முடிவில் அனைத்து செடி கழிவுகளையும் வயலில் இருந்து நீக்கவும்',
      ],
      en: [
        'Carefully remove severely blighted lower leaves to reduce spread',
        'Clear crop residue thoroughly after the harvest cycle finishes',
      ],
    },
    whenToContactExpert: {
      ta: 'நோய் நடுப்பகுதி மற்றும் மேல் இலைகளுக்கு வேகமாகப் பரவினால், வேளாண் அலுவலரிடம் நேரடி ஆலோசனை பெறவும்.',
      en: 'Contact an agricultural advisor if spotting climbs past lower foliage into flowering tiers.',
    },
  },
  {
    id: 'Tomato_Late_blight',
    crop: 'Tomato',
    cropName: { ta: 'தக்காளி', en: 'Tomato' },
    name: { ta: 'பின்பருவ இலை கருகல் நோய்', en: 'Late Blight' },
    isHealthy: false,
    severity: 'high',
    overview: {
      ta: 'குளிர்ந்த மற்றும் ஈரப்பதமான காலநிலையில் தக்காளி பயிரை விரைவாகப் பாதிக்கும் தீவிர நோயாகும். இலைகள், தண்டுகள் மற்றும் காய்கள் அனைத்தையும் பாதிக்க வாய்ப்புள்ளது.',
      en: 'A rapidly progressing disease favored by cool, wet weather that can affect tomato leaves, stems, and fruits within days.',
    },
    symptoms: {
      ta: [
        'பெரிய, ஒழுங்கற்ற பச்சை-பழுப்பு நீர் ஊறிய திட்டுகள் இலைகளில் தோன்றுதல்',
        'ஈரப்பதமான நேரங்களில் இலை அடிப்பகுதியில் மெல்லிய வெண்பூஞ்சை போன்ற அடுக்கு',
        'தண்டுகளில் கருமையான திட்டுகள் மற்றும் காய்களில் கடினமான பழுப்பு அழுகல்',
      ],
      en: [
        'Large, irregular water-soaked greenish-brown blotches on leaves',
        'Fine white downy growth on undersides during humid mornings',
        'Darkened stem patches and firm brown blemishes on fruit',
      ],
    },
    preventivePractices: {
      ta: [
        'வடிகால் வசதி உள்ள நிலத்தைத் தேர்ந்தெடுக்கவும்; நீர் தேங்க விட வேண்டாம்',
        'காற்றோட்டம் சிறப்பாக இருக்கும்படி குச்சி கட்டி வளர்க்கவும்',
        'மழைக்காலம் மற்றும் பனி நாட்களில் பயிரை தினமும் ஆய்வு செய்யவும்',
      ],
      en: [
        'Ensure well-drained soil and avoid waterlogging around beds',
        'Provide sturdy staking and adequate spacing for ventilation',
        'Check plants every day during overcast, rainy, or foggy stretches',
      ],
    },
    farmHygiene: {
      ta: [
        'கடுமையாக பாதிக்கப்பட்ட செடிகளை வேளாண் நிபுணரின் ஆலோசனையுடன் அகற்றவும்',
        'ஈரமான வயலில் நடமாட்டத்தையும் கருவிப் பகிர்வையும் குறைக்கவும்',
      ],
      en: [
        'Isolate and dispose of severely infected plants as recommended by extension staff',
        'Sanitize pruning tools and avoid touching healthy plants right after infected ones',
      ],
    },
    whenToContactExpert: {
      ta: 'உடனடியாக அருகிலுள்ள வேளாண் அறிவியல் மையம் (KVK) அல்லது கிசான் அழைப்பு மையத்தை (1800-180-1551) தொடர்பு கொள்ளவும்.',
      en: 'Contact your nearest KVK or local agriculture department immediately (or call 1800-180-1551) for confirmed field assessment.',
    },
  },
  {
    id: 'Tomato_Leaf_Mold',
    crop: 'Tomato',
    cropName: { ta: 'தக்காளி', en: 'Tomato' },
    name: { ta: 'இலை பூஞ்சை நோய் (லீஃப் மோல்டு)', en: 'Leaf Mold' },
    isHealthy: false,
    severity: 'moderate',
    overview: {
      ta: 'அதிக ஈரப்பதம் மற்றும் காற்றோட்டம் குறைந்த சூழலில் (குறிப்பாக பசுமைக் குடில்கள் மற்றும் நெருக்கமான தோட்டங்களில்) தோன்றும் பூஞ்சை நோயாகும்.',
      en: 'A fungal condition thriving in high humidity and poor air circulation, especially in dense canopies or shaded/polyhouse growing areas.',
    },
    symptoms: {
      ta: [
        'இலையின் மேற்புறத்தில் வெளிர் பச்சை அல்லது மஞ்சள் நிற திட்டுகள்',
        'அதற்கு நேர் கீழே இலையின் அடிப்பகுதியில் ஆலிவ் பச்சை/பழுப்பு நிற வெல்வெட் போன்ற பூஞ்சை வளர்ச்சி',
        'இலைகள் சுருண்டு காய்ந்து உதிர்தல்',
      ],
      en: [
        'Pale green or yellowish patches on upper leaf surfaces',
        'Velvety olive-green to grayish-brown fungal growth directly underneath those patches',
        'Affected leaves curling, drying, and dropping prematurely',
      ],
    },
    preventivePractices: {
      ta: [
        'பசுமைக் குடில் அல்லது செடி வரிசைகளில் நல்ல காற்றோட்டத்தை ஏற்படுத்தவும்',
        'காலை நேரங்களில் மட்டுமே வேர் பகுதியில் நீர் பாய்ச்சவும்',
        'நெருக்கமாக வளரும் தேவையற்ற கிளைகளைக் கவனமாகக் கவாத்து செய்து ஒளி ஊடுருவலை அதிகரிக்கவும்',
      ],
      en: [
        'Maximize ventilation in polyhouses and across densely planted rows',
        'Water early in the day at the root zone to lower overnight humidity',
        'Maintain proper spacing to reduce trapped moisture around leaves',
      ],
    },
    farmHygiene: {
      ta: [
        'பாதிக்கப்பட்ட பழைய இலைகளை அகற்றி சுத்தப்படுத்தவும்',
        'பருவ முடிவில் ஆதாரக் குச்சிகள் மற்றும் குடில் மேற்பரப்புகளை சுத்தம் செய்யவும்',
      ],
      en: [
        'Remove and discard mold-affected lower foliage carefully',
        'Clean stakes, ties, and greenhouse structures between growing cycles',
      ],
    },
    whenToContactExpert: {
      ta: 'அடி இலைகளில் இருந்து மேல் இலைகள் வரை மஞ்சள் திட்டுகள் தொடர்ந்து பரவினால் வேளாண் அலுவலரை அணுகவும்.',
      en: 'Seek local guidance if yellowing patches continue spreading upward despite improved airflow.',
    },
  },
  {
    id: 'Tomato_Septoria_leaf_spot',
    crop: 'Tomato',
    cropName: { ta: 'தக்காளி', en: 'Tomato' },
    name: { ta: 'செப்டோரியா இலைப் புள்ளி நோய்', en: 'Septoria Leaf Spot' },
    isHealthy: false,
    severity: 'moderate',
    overview: {
      ta: 'தக்காளி இலைகளில் எண்ணற்ற சிறிய வட்டப் புள்ளிகளை உருவாக்கும் பூஞ்சை நோயாகும். பொதுவாக மழை நீர் தெறிப்பின் மூலம் கீழ் இலைகளிலிருந்து தொடங்குகிறது.',
      en: 'A fungal leaf disease characterized by numerous small circular spots, usually appearing first on older lower leaves after wet weather.',
    },
    symptoms: {
      ta: [
        'அடர் பழுப்பு விளிம்பும், சாம்பல் அல்லது வெள்ளை மையமும் கொண்ட சிறிய வட்டப் புள்ளிகள்',
        'புள்ளிகளின் எண்ணிக்கை அதிகரித்து இலை முழுதும் மஞ்சளாக மாறுதல்',
        'அதிக இலை உதிர்வு காரணமாக காய்களுக்கு வெயில் தாக்கம் ஏற்படுதல்',
      ],
      en: [
        'Numerous small circular spots with dark brown borders and pale gray centers',
        'Heavily spotted leaves turning yellow, browning, and falling off',
        'Rarely affects the fruit directly, though leaf loss weakens plant vigor',
      ],
    },
    preventivePractices: {
      ta: [
        'தக்காளி செடிகளைத் தரை மேல் படர விடாமல் குச்சி கட்டி வளர்க்கவும்',
        'மண்ணிலிருந்து நீர் தெறிப்பதைக் குறைக்க மூடாக்கு இடவும்',
        'இலைகள் நனையாத வகையில் சொட்டு நீர் பாசனத்தைப் பயன்படுத்தவும்',
      ],
      en: [
        'Stake plants upright to keep leaves off the ground',
        'Use mulch under plants to block rain splash from soil',
        'Irrigate directly at soil level instead of spraying over foliage',
      ],
    },
    farmHygiene: {
      ta: [
        'புள்ளிகள் உள்ள கீழ் இலைகளை அகற்றி வயலுக்கு வெளியே கொண்டு செல்லவும்',
        'களைகளை அகற்றி நல்ல காற்றோட்டத்தைப் பராமரிக்கவும்',
      ],
      en: [
        'Remove spotted lower leaves and dispose of them outside the growing area',
        'Control nearby weeds and clear plant debris after harvest',
      ],
    },
    whenToContactExpert: {
      ta: 'பாதி செடிக்கு மேல் இலைகள் உதிர்வதைக் கண்டால், வேளாண் விரிவாக்க அலுவலரின் பரிந்துரையைப் பெறவும்.',
      en: 'Consult an agricultural expert if lower defoliation advances rapidly toward mid-canopy.',
    },
  },
  {
    id: 'Tomato_Spider_mites_Two_spotted_spider_mite',
    crop: 'Tomato',
    cropName: { ta: 'தக்காளி', en: 'Tomato' },
    name: { ta: 'சிலந்திப் பூச்சித் தாக்குதல் (இருபுள்ளி சிலந்தி)', en: 'Spider Mites (Two-Spotted)' },
    isHealthy: false,
    severity: 'moderate',
    overview: {
      ta: 'வெப்பமும் வறட்சியும் அதிகமான காலநிலையில் தக்காளி இலைகளின் அடிப்பகுதியில் இருந்து சாறு உறிஞ்சும் மிக நுண்ணிய சிலந்திப் பூச்சிகளின் தாக்குதலாகும்.',
      en: 'Tiny sap-sucking pests that thrive in hot, dry, and dusty conditions, clustering mostly on the undersides of tomato leaves.',
    },
    symptoms: {
      ta: [
        'இலையின் மேல்புறத்தில் மிகச் சிறிய மஞ்சள் அல்லது வெள்ளைப் புள்ளிகள் (Stippling)',
        'இலைகளின் அடிப்பகுதியிலும் நுனிகளிலும் மெல்லிய சிலந்தி வலை போன்ற இழைகள்',
        'பாதிக்கப்பட்ட இலைகள் வெண்கலம் அல்லது பழுப்பு நிறமாக மாறி காய்தல்',
      ],
      en: [
        'Fine yellow or pale speckling (stippling) across upper leaf surfaces',
        'Delicate webbing visible underneath leaves or between twigs',
        'Leaves gradually turning bronze, papery, or dried out',
      ],
    },
    preventivePractices: {
      ta: [
        'தோட்டப் பாதைகளில் தூசி படிவதைக் குறைத்து போதுமான ஈரப்பதத்தை பராமரிக்கவும்',
        'செடிகளுக்கு அதிக வறட்சி அழுத்தம் ஏற்படாமல் சீரான நீர் பாசனம் அளிக்கவும்',
        'இயற்கையான நன்மை பயக்கும் பூச்சிகள் (Beneficial insects) வாழ ஏதுவான சூழலை பாதுகாக்கவும்',
      ],
      en: [
        'Minimize dusty conditions around rows and prevent severe drought stress',
        'Maintain consistent soil moisture during hot summer spells',
        'Preserve beneficial predatory insects by avoiding unnecessary broad-spectrum disruption',
      ],
    },
    farmHygiene: {
      ta: [
        'வரப்புகளில் உள்ள மாற்று களைகளை சுத்தம் செய்து வைக்கவும்',
        'கடுமையாக சிலந்தி வலை படிந்த இலைகளைக் கவனமாக அகற்றி அப்புறப்படுத்தவும்',
      ],
      en: [
        'Keep border weeds cleared so mites have fewer nearby hosts',
        'Carefully remove and bag heavily webbed, damaged foliage',
      ],
    },
    whenToContactExpert: {
      ta: 'சிலந்தி வலைகள் புதிய தளிர்களில் வேகமாகத் தோன்றினாலோ அல்லது வெப்பநிலை அதிகமாக இருந்து தாக்குதல் கட்டுப்படாவிட்டாலோ வேளாண் அலுவலரைத் தொடர்பு கொள்ளவும்.',
      en: 'Contact an agricultural extension officer if fine webbing spreads onto growing tips or multiple rows.',
    },
  },
  {
    id: 'Tomato__Target_Spot',
    crop: 'Tomato',
    cropName: { ta: 'தக்காளி', en: 'Tomato' },
    name: { ta: 'இலக்குப் புள்ளி நோய் (டார்கெட் ஸ்பாட்)', en: 'Target Spot' },
    isHealthy: false,
    severity: 'moderate',
    overview: {
      ta: 'சூடான, ஈரப்பதமான காலநிலையில் தக்காளி இலைகளில் பழுப்பு நிற வளையப் புள்ளிகளை உருவாக்கும் பூஞ்சை நோயாகும்.',
      en: 'A fungal leaf spot disease occurring in warm, humid weather that forms concentric dark rings on tomato leaves and sometimes fruits.',
    },
    symptoms: {
      ta: [
        'சிறிய பழுப்பு புள்ளிகள் பெரிதாகி வெளிர் மையத்துடன் கூடிய வளைய வடிவம் பெறுதல்',
        'இலைகள் மஞ்சளாகி உதிர்ந்து விடுதல்',
        'சில சமயங்களில் காய்களின் மேற்பரப்பில் பள்ளமான பழுப்பு புள்ளிகள் தோன்றுதல்',
      ],
      en: [
        'Circular brown lesions enlarging into concentric target-like rings with paler centers',
        'Yellowing and premature dropping of infected foliage',
        'Occasional sunken brown lesions appearing on fruits',
      ],
    },
    preventivePractices: {
      ta: [
        'நல்ல காற்றோட்டம் கிடைக்கும் வகையில் செடி இடைவெளியைப் பராமரிக்கவும்',
        'இலைகளில் ஈரம் தேங்காமல் இருக்க சொட்டு நீர் பாசனத்தைக் கையாளவும்',
        'முன்னெச்சரிக்கையாக பயிர் சுழற்சியைப் பின்பற்றவும்',
      ],
      en: [
        'Provide sufficient row spacing and staking to boost canopy airflow',
        'Avoid prolonged leaf wetness by irrigating at soil level',
        'Rotate tomatoes with non-host crops between seasons',
      ],
    },
    farmHygiene: {
      ta: [
        'உதிர்ந்த மற்றும் பாதிக்கப்பட்ட இலைகளைத் தோட்டத்திலிருந்து அகற்றவும்',
        'அறுவடைக்குப் பின்னர் நிலத்தை சுத்தமாக உழுது தயார் செய்யவும்',
      ],
      en: [
        'Pick up fallen leaves and infected crop residue regularly',
        'Sanitize field borders and equipment between planting cycles',
      ],
    },
    whenToContactExpert: {
      ta: 'காய்களில் பள்ளமான புள்ளிகள் தோன்றத் தொடங்கினால் அல்லது இலை உதிர்வு அதிகரித்தால் வேளாண் நிபுணரிடம் சரிபார்க்கவும்.',
      en: 'Consult a local agricultural expert if sunken spots begin appearing on fruits or canopy loss worsens.',
    },
  },
  {
    id: 'Tomato__Tomato_YellowLeaf__Curl_Virus',
    crop: 'Tomato',
    cropName: { ta: 'தக்காளி', en: 'Tomato' },
    name: { ta: 'மஞ்சள் இலை சுருட்டு வைரஸ் நோய்', en: 'Yellow Leaf Curl Virus' },
    isHealthy: false,
    severity: 'high',
    overview: {
      ta: 'வெள்ளை ஈக்கள் (Whiteflies) மூலம் பரவும் வைரஸ் நோயாகும். பாதிக்கப்பட்ட செடிகளின் மேல் இலைகள் சிறியதாகி, மஞ்சளாக மாறி மேல்நோக்கிச் சுருளும்.',
      en: 'A viral disease transmitted primarily by whiteflies. Infected plants show upward curling, yellowing, and stunted new growth.',
    },
    symptoms: {
      ta: [
        'புதிய இலைகள் மேல்நோக்கி கிண்ணம் போல சுருளுதல்',
        'இலை ஓரங்கள் மற்றும் நரம்புகளுக்கு இடையே மஞ்சள் நிற மாற்றம்',
        'செடி வளர்ச்சி குன்றி பூக்கள் உதிர்ந்து காய் பிடிப்பு குறைதல்',
      ],
      en: [
        'Young leaves curling upward into a cup shape',
        'Distinct yellowing along leaf edges and between veins',
        'Stunted plant growth with reduced flowering and fruiting',
      ],
    },
    preventivePractices: {
      ta: [
        'நாற்றுப் பண்ணையில் வெள்ளை ஈக்கள் நுழையாமல் இருக்க நுண்ணிய வலை (Insect-proof Net) பயன்படுத்தவும்',
        'வெள்ளை ஈக்களைக் கண்காணிக்க மஞ்சள் ஒட்டும் பொறிகளை (Yellow Sticky Traps) அமைக்கலாம்',
        'வைரஸ் எதிர்ப்பு திறன் கொண்ட தக்காளி ரகங்களை வேளாண் துறையிடம் கேட்டுத் தேர்ந்தெடுக்கவும்',
      ],
      en: [
        'Grow seedlings under fine insect-proof netting to block whiteflies early',
        'Use yellow sticky traps to monitor whitefly movement in the plot',
        'Ask local extension centers about virus-tolerant tomato varieties for your region',
      ],
    },
    farmHygiene: {
      ta: [
        'தொற்று கண்ட செடிகளை (மற்றும் வெள்ளை ஈக்களின் புகலிடமான களைகளை) வேளாண் நிபுணரின் ஆலோசனையுடன் அகற்றி அப்புறப்படுத்தவும்',
        'வயல் வரப்புகளை எப்போதும் சுத்தமாக வைத்திருக்கவும்',
      ],
      en: [
        'Remove confirmed infected plants early as advised by extension officers so whiteflies do not spread the virus',
        'Keep surrounding weeds cleared, as many weeds host whiteflies',
      ],
    },
    whenToContactExpert: {
      ta: 'இலைச் சுருட்டு மற்றும் வெள்ளை ஈக்கள் அதிகமாகக் காணப்பட்டால் உடனடியாக வேளாண் அலுவலரை அணுகி ஒருங்கிணைந்த மேலாண்மை ஆலோசனையைப் பெறவும்.',
      en: 'Contact an agricultural extension officer immediately when multiple young plants show curling or high whitefly counts.',
    },
  },
  {
    id: 'Tomato__Tomato_mosaic_virus',
    crop: 'Tomato',
    cropName: { ta: 'தக்காளி', en: 'Tomato' },
    name: { ta: 'தக்காளி தேமல் வைரஸ் நோய் (மொசைக்)', en: 'Mosaic Virus' },
    isHealthy: false,
    severity: 'high',
    overview: {
      ta: 'இலைகளில் வெளிர் மற்றும் அடர் பச்சை நிறத் திட்டுகளை (தேமல் போன்ற வடிவம்) உருவாக்கும் வைரஸ் நோயாகும். இது தொடுதல், கருவிகள் மற்றும் பாதிக்கப்பட்ட விதைகள் வழியே எளிதில் பரவுகிறது.',
      en: 'A plant virus causing light and dark green mottled patterns on tomato leaves. It spreads easily through physical touch, tools, and infected seeds.',
    },
    symptoms: {
      ta: [
        'இலைகளில் வெளிர் பச்சை மற்றும் அடர் பச்சை கலந்த தேமல் போன்ற திட்டுகள்',
        'இலைகள் சில சமயங்களில் குறுகி, உருமாறி அல்லது சுருண்டு காணப்படுதல்',
        'செடியின் வளர்ச்சி குறைந்து காய்களின் நிறம் சீரற்று இருப்பது',
      ],
      en: [
        'Mottled light-green and dark-green mosaic patterns on leaves',
        'Leaves sometimes becoming narrowed, distorted, or crinkled',
        'Reduced overall plant vigor and uneven ripening patterns',
      ],
    },
    preventivePractices: {
      ta: [
        'நம்பகமான மற்றும் சான்றளிக்கப்பட்ட விதைகள், நாற்றுகளைப் பயன்படுத்தவும்',
        'தோட்டத்திற்குள் நுழைவதற்கு முன் கைகளையும் கருவிகளையும் சோப்பு நீரில் சுத்தமாகக் கழுவவும்',
        'எதிர்ப்பு திறன் கொண்ட தக்காளி ரகங்களைப் பற்றி வேளாண் அலுவலரிடம் ஆலோசிக்கவும்',
      ],
      en: [
        'Source certified, virus-free seeds and healthy nursery transplants',
        'Wash hands and disinfect tools thoroughly before pruning or staking',
        'Inquire with local extension officers about mosaic-tolerant cultivars',
      ],
    },
    farmHygiene: {
      ta: [
        'தேமல் அறிகுறி உள்ள செடிகளைத் தொட்ட பின் ஆரோக்கியமான செடிகளைத் தொட வேண்டாம்',
        'பாதிக்கப்பட்ட செடிகளை வேரோடு அகற்றி பாதுகாப்பாக அப்புறப்படுத்தவும்',
      ],
      en: [
        'Handle suspect plants last so you do not transfer sap onto healthy plants',
        'Remove and dispose of confirmed infected plants carefully outside the field',
      ],
    },
    whenToContactExpert: {
      ta: 'புதிய இலைகளில் தொடர்ந்து தேமல் போன்ற நிற மாற்றம் மற்றும் வளர்ச்சி குறைபாடு தென்பட்டால் வேளாண் நிபுணரிடம் உறுதிப்படுத்தவும்.',
      en: 'Consult an agricultural specialist to confirm viral symptoms and protect remaining healthy plants.',
    },
  },
  {
    id: 'Tomato_healthy',
    crop: 'Tomato',
    cropName: { ta: 'தக்காளி', en: 'Tomato' },
    name: { ta: 'ஆரோக்கியமான இலை', en: 'Healthy' },
    isHealthy: true,
    severity: 'healthy',
    overview: {
      ta: 'இந்தத் தக்காளி இலை ஆரோக்கியமானதாகக் காணப்படுகிறது. இலைப் புள்ளிகள், கருகல், மஞ்சள் சுருட்டு அல்லது தேமல் அறிகுறிகள் எதுவும் இல்லை.',
      en: 'This tomato leaf appears healthy and vigorous, with no visible spots, blight patches, yellowing curl, or mosaic mottling.',
    },
    symptoms: {
      ta: [
        'சீரான பசுமையான பச்சை நிற இலைப் பரப்பு',
        'சுருக்கங்கள் அல்லது ஒழுங்கற்ற புள்ளிகள் இல்லை',
        'இலைகள் ஆரோக்கியமான வடிவத்தில் உள்ளன',
      ],
      en: [
        'Uniform, healthy green color across the leaf',
        'No spots, webbing, or abnormal mottling',
        'Normal flat leaf shape without upward curling',
      ],
    },
    preventivePractices: {
      ta: [
        'தொடர்ந்து வேர் பகுதியில் சமச்சீரான நீர் பாசனம் அளிக்கவும்',
        'வாரத்திற்கு ஒருமுறை செடியின் இலைகளையும் அடிப்பகுதியையும் பரிசோதிக்கவும்',
        'நல்ல காற்றோட்டம் மற்றும் சூரிய ஒளி கிடைக்கும் வகையில் செடிகளைப் பராமரிக்கவும்',
      ],
      en: [
        'Continue consistent watering at the base of the plant',
        'Inspect upper and lower leaf surfaces once a week',
        'Maintain proper staking and spacing for healthy airflow',
      ],
    },
    farmHygiene: {
      ta: [
        'உதிர்ந்த இலைகள் மற்றும் களைகளைத் தொடர்ந்து சுத்தப்படுத்தவும்',
        'பணிக்குப் பின் கருவிகளை சுத்தமாகக் கழுவி வைக்கவும்',
      ],
      en: [
        'Keep rows clean of weeds and fallen older leaves',
        'Clean hand tools between plots as a routine habit',
      ],
    },
    whenToContactExpert: {
      ta: 'தற்போது எந்தப் பிரச்சினையும் தெரியவில்லை. வரும் நாட்களில் புள்ளிகள், சுருட்டு அல்லது பூச்சித் தாக்குதல் தென்பட்டால் உடனடியாகப் படமெடுத்துச் சரிபார்க்கவும்.',
      en: 'No immediate concern. Check again or contact an agricultural expert if spots, curling, or pests develop later.',
    },
  },
];

export const DISEASE_MAP: Record<ModelClassName, DiseaseInfo> = DISEASE_DATABASE.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ModelClassName, DiseaseInfo>
);

export const SUPPORTED_CROPS = [
  {
    key: 'Tomato' as const,
    name: { ta: 'தக்காளி', en: 'Tomato' },
    categoriesCount: 10,
    image: '/src/assets/images/crop_tomato_1797899853438.jpg',
    description: {
      ta: '9 நோய்கள் மற்றும் ஆரோக்கியமான இலை நிலை',
      en: '9 diseases and healthy leaf condition',
    },
  },
  {
    key: 'Potato' as const,
    name: { ta: 'உருளைக்கிழங்கு', en: 'Potato' },
    categoriesCount: 3,
    image: '/src/assets/images/crop_potato_1797899852513.jpg',
    description: {
      ta: 'முன்பருவ கருகல், பின்பருவ கருகல் மற்றும் ஆரோக்கிய நிலை',
      en: 'Early blight, late blight, and healthy leaf',
    },
  },
  {
    key: 'Pepper' as const,
    name: { ta: 'குடைமிளகாய்', en: 'Pepper' },
    categoriesCount: 2,
    image: '/src/assets/images/crop_pepper_1797899852284.jpg',
    description: {
      ta: 'பாக்டீரியா இலைப் புள்ளி மற்றும் ஆரோக்கிய நிலை',
      en: 'Bacterial spot and healthy leaf',
    },
  },
];
