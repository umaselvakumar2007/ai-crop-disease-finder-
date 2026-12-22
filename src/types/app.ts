export type Language = 'ta' | 'en' | 'hi' | 'te' | 'kn';

export type AppPage =
  | 'home'
  | 'scan'
  | 'result'
  | 'assistant'
  | 'weather'
  | 'tools'
  | 'guide'
  | 'experts'
  | 'dashboard';

export type ToolsTab =
  | 'planner'
  | 'schedule'
  | 'records'
  | 'satellite'
  | 'market'
  | 'guide'
  | 'experts'
  | 'history';

export type ScanMode = 'disease' | 'pest' | 'nutrient' | 'health_stage';

export type CropKey = 'Pepper' | 'Potato' | 'Tomato';

export type PredictionStatus = 'healthy' | 'disease' | 'uncertain';

/**
 * Exact 15-class order matching standard PlantVillage MobileNetV2 training order.
 * Do not reorder without retraining/remapping the Keras model output layer.
 */
export const MODEL_CLASS_NAMES = [
  'Pepper__bell___Bacterial_spot',
  'Pepper__bell___healthy',
  'Potato___Early_blight',
  'Potato___Late_blight',
  'Potato___healthy',
  'Tomato_Bacterial_spot',
  'Tomato_Early_blight',
  'Tomato_Late_blight',
  'Tomato_Leaf_Mold',
  'Tomato_Septoria_leaf_spot',
  'Tomato_Spider_mites_Two_spotted_spider_mite',
  'Tomato__Target_Spot',
  'Tomato__Tomato_YellowLeaf__Curl_Virus',
  'Tomato__Tomato_mosaic_virus',
  'Tomato_healthy',
] as const;

export type ModelClassName = (typeof MODEL_CLASS_NAMES)[number];

export interface BilingualText {
  ta: string;
  en: string;
}

export interface DiseaseInfo {
  id: ModelClassName;
  crop: CropKey;
  cropName: BilingualText;
  name: BilingualText;
  isHealthy: boolean;
  overview: BilingualText;
  symptoms: {
    ta: string[];
    en: string[];
  };
  preventivePractices: {
    ta: string[];
    en: string[];
  };
  farmHygiene: {
    ta: string[];
    en: string[];
  };
  whenToContactExpert: BilingualText;
  severity: 'healthy' | 'moderate' | 'high';
}

export interface ExpertResource {
  id: string;
  name: BilingualText;
  organization: BilingualText;
  type: 'helpline' | 'portal' | 'extension' | 'research';
  regions: string[];
  description: BilingualText;
  phone?: string;
  website?: string;
  hours?: BilingualText;
  languages: BilingualText;
  verifiedSourceNote: BilingualText;
}

export interface PredictionResult {
  id: string;
  classId: ModelClassName | 'UNKNOWN';
  crop: CropKey | null;
  cropName: BilingualText;
  diseaseName: BilingualText;
  confidence: number;
  status: PredictionStatus;
  analysisMode: 'keras-fastapi' | 'gemini-vision' | 'demo';
  analysisSummary: BilingualText;
  isSupportedLeaf: boolean;
  lowConfidenceReason?: BilingualText;
  createdAt: string;
  imageDataUrl?: string;
  savedGuidance?: boolean;
}

export interface SmartScanResult {
  id: string;
  mode: Exclude<ScanMode, 'disease'>;
  title: string;
  cropDetected: string;
  confidence: number;
  status: 'healthy' | 'attention' | 'uncertain';
  growthStage?: string;
  summary: string;
  observations: string[];
  treatmentGuidance: string[];
  preventiveMeasures: string[];
  safePesticideAwareness: string;
  soilHealthNote?: string;
  consultExpertWhen: string;
  createdAt: string;
  imageDataUrl?: string;
}

export interface HealthResponse {
  status: 'ok' | 'degraded';
  timestamp: string;
  activeEngine: 'keras-fastapi' | 'gemini-vision' | 'demo-unavailable';
  kerasModelConnected: boolean;
  geminiConfigured: boolean;
  supabaseConfigured: boolean;
  supportedClassesCount: number;
  supportedCrops: CropKey[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  imageDataUrl?: string;
  createdAt: string;
}

export interface WeatherForecastDay {
  date: string;
  tempMax: number;
  tempMin: number;
  rainProb: number;
  rainMm: number;
  windMax: number;
  humidityMean: number;
  weatherCode: number;
}

export interface RiskItem {
  id: string;
  nameTa: string;
  nameEn: string;
  level: 'low' | 'moderate' | 'high';
  score: number;
  reasonTa: string;
  reasonEn: string;
  actionTa: string;
  actionEn: string;
}

export interface WeatherResponse {
  district: string;
  latitude: number;
  longitude: number;
  fetchedAt: string;
  current: {
    temp: number;
    humidity: number;
    windSpeed: number;
    rainMm: number;
    weatherCode: number;
  };
  daily: WeatherForecastDay[];
  alerts: Array<{
    severity: 'info' | 'warning' | 'alert';
    titleTa: string;
    titleEn: string;
    messageTa: string;
    messageEn: string;
  }>;
  diseaseRisks: RiskItem[];
  pestRisks: RiskItem[];
}

export interface FarmPlot {
  id: string;
  name: string;
  crop: string;
  areaAcres: number;
  soilType: string;
  sowingDate: string;
  district: string;
  latitude?: number;
  longitude?: number;
}

export interface ScoutingReport {
  id: string;
  district: string;
  plotName: string;
  crop: string;
  issueType: 'disease' | 'pest' | 'nutrient' | 'water' | 'other';
  severity: 'low' | 'moderate' | 'high';
  notes: string;
  voiceTranscript?: string;
  latitude?: number;
  longitude?: number;
  imageDataUrl?: string;
  createdAt: string;
}

export interface FarmTask {
  id: string;
  title: string;
  category: 'sowing' | 'irrigation' | 'fertilizer' | 'scouting' | 'treatment' | 'harvest';
  crop: string;
  dueDate: string;
  completed: boolean;
  notes?: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  district: string;
  crop: string;
  title: string;
  message: string;
  createdAt: string;
  replies: Array<{
    id: string;
    authorName: string;
    message: string;
    createdAt: string;
  }>;
}

export interface MarketPriceItem {
  crop: string;
  cropTa: string;
  market: string;
  pricePerKg: string;
  pricePerQuintal: string;
  reportedDate: string;
  note?: string;
}

export interface MarketPriceResponse {
  crop: string;
  district: string;
  summary: string;
  items?: MarketPriceItem[];
  sources: Array<{ url: string; title?: string }>;
  fetchedAt: string;
}
