import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import type { Express, Request, Response } from 'express';
import type { Multer } from 'multer';
import type { GoogleGenAI } from '@google/genai';
import { DISTRICTS } from '../src/data/districts.ts';
import type {
  CommunityPost,
  RiskItem,
  ScoutingReport,
  SmartScanResult,
  WeatherForecastDay,
  WeatherResponse,
} from '../src/types/app.ts';

const DATA_DIR = path.resolve(process.cwd(), '.data');
const STORE_PATH = path.join(DATA_DIR, 'paiyir_store.json');

interface PersistentStore {
  scoutingReports: ScoutingReport[];
  communityPosts: CommunityPost[];
}

function readStore(): PersistentStore {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return { scoutingReports: [], communityPosts: [] };
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<PersistentStore>;
    return {
      scoutingReports: Array.isArray(parsed.scoutingReports) ? parsed.scoutingReports : [],
      communityPosts: Array.isArray(parsed.communityPosts) ? parsed.communityPosts : [],
    };
  } catch {
    return { scoutingReports: [], communityPosts: [] };
  }
}

function writeStore(store: PersistentStore): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmp = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tmp, STORE_PATH);
}

const LANGUAGE_NAMES: Record<string, string> = {
  ta: 'Tamil (natural farmer-friendly Tamil)',
  en: 'English (simple clear English)',
  hi: 'Hindi (simple farmer-friendly Hindi)',
  te: 'Telugu (simple farmer-friendly Telugu)',
  kn: 'Kannada (simple farmer-friendly Kannada)',
};

function sanitizeString(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function buildRisksAndAlerts(daily: WeatherForecastDay[], currentHumidity: number, currentTemp: number) {
  const alerts: WeatherResponse['alerts'] = [];

  const maxRainProb = Math.max(...daily.map((d) => d.rainProb));
  const maxRainMm = Math.max(...daily.map((d) => d.rainMm));
  const maxWind = Math.max(...daily.map((d) => d.windMax));
  const maxTemp = Math.max(...daily.map((d) => d.tempMax));
  const avgHumidity = daily.length
    ? daily.reduce((s, d) => s + d.humidityMean, 0) / daily.length
    : currentHumidity;

  if (maxRainMm >= 15 || maxRainProb >= 75) {
    alerts.push({
      severity: 'alert',
      titleTa: 'கனமழை வாய்ப்பு — வடிகால் & பாசனத்தை நிறுத்துங்கள்',
      titleEn: 'Heavy Rain Alert — Pause Irrigation & Check Drainage',
      messageTa: `அடுத்த நாட்களில் ${Math.round(maxRainMm)} மி.மீ வரை மழை (${Math.round(maxRainProb)}% வாய்ப்பு) பெய்யக்கூடும். நீர் தேங்காமல் வடிகாலை சுத்தப்படுத்தவும்.`,
      messageEn: `Up to ${Math.round(maxRainMm)} mm rain forecast (${Math.round(maxRainProb)}% chance). Keep field drainage clear and postpone overhead watering.`,
    });
  } else if (maxRainProb >= 45) {
    alerts.push({
      severity: 'warning',
      titleTa: 'மிதமான மழை வாய்ப்பு',
      titleEn: 'Moderate Rain Likelihood',
      messageTa: `மழை வாய்ப்பு ${Math.round(maxRainProb)}% உள்ளது. உரமிடல் மற்றும் இலைப் பராமரிப்பை வானிலைக்கு ஏற்பத் திட்டமிடுங்கள்.`,
      messageEn: `Rain probability reaches ${Math.round(maxRainProb)}%. Plan foliar work and fertilizer application around dry windows.`,
    });
  }

  if (maxWind >= 30) {
    alerts.push({
      severity: 'warning',
      titleTa: 'பலத்த காற்று எச்சரிக்கை',
      titleEn: 'Strong Wind Warning',
      messageTa: `மணிக்கு ${Math.round(maxWind)} கி.மீ வேகத்தில் காற்று வீசக்கூடும். தக்காளி மற்றும் மிளகாய் குச்சி ஆதாரங்களை (Staking) உறுதிப்படுத்தவும்.`,
      messageEn: `Wind gusts up to ${Math.round(maxWind)} km/h expected. Reinforce stakes and ties on tall tomato and pepper plants.`,
    });
  }

  if (maxTemp >= 36) {
    alerts.push({
      severity: 'warning',
      titleTa: 'அதிக வெப்பம் — ஈரப்பதத்தை பாதுகாக்கவும்',
      titleEn: 'High Heat Advisory',
      messageTa: `அதிகபட்ச வெப்பம் ${Math.round(maxTemp)}°C வரை உயரலாம். காலை/மாலை வேளைகளில் வேர் பகுதியில் பாசனம் மற்றும் மூடாக்கு (Mulching) உதவும்.`,
      messageEn: `Temperatures may reach ${Math.round(maxTemp)}°C. Favor morning or evening root-zone watering and use mulching.`,
    });
  }

  // Transparent rule-based Disease Risk Model
  const diseaseRisks: RiskItem[] = [
    (() => {
      const score = Math.min(
        95,
        Math.round(
          (avgHumidity >= 75 ? 45 : avgHumidity >= 65 ? 25 : 10) +
            (currentTemp >= 15 && currentTemp <= 26 ? 30 : 12) +
            (maxRainProb >= 50 ? 20 : 5)
        )
      );
      const level: RiskItem['level'] = score >= 65 ? 'high' : score >= 40 ? 'moderate' : 'low';
      return {
        id: 'late-blight',
        nameTa: 'பின்பருவ இலை கருகல் (Late Blight)',
        nameEn: 'Late Blight Risk',
        level,
        score,
        reasonTa: `சராசரி ஈரப்பதம் ${Math.round(avgHumidity)}%, வெப்பம் ${Math.round(currentTemp)}°C.`,
        reasonEn: `Avg humidity ${Math.round(avgHumidity)}% with ${Math.round(currentTemp)}°C conditions.`,
        actionTa: 'இலை நுனிகளில் நீர் ஊறிய திட்டுகள் உள்ளதா என தினமும் ஆய்வு செய்யவும்.',
        actionEn: 'Scout daily for water-soaked blotches on leaf margins and avoid wet handling.',
      };
    })(),
    (() => {
      const score = Math.min(
        95,
        Math.round(
          (avgHumidity >= 70 ? 35 : 18) +
            (currentTemp >= 22 && currentTemp <= 32 ? 32 : 12) +
            (maxRainProb >= 40 ? 22 : 6)
        )
      );
      const level: RiskItem['level'] = score >= 65 ? 'high' : score >= 40 ? 'moderate' : 'low';
      return {
        id: 'bacterial-early-blight',
        nameTa: 'பாக்டீரியா புள்ளி & முன்பருவ கருகல்',
        nameEn: 'Bacterial Spot & Early Blight',
        level,
        score,
        reasonTa: `வெப்பம் ${Math.round(currentTemp)}°C மற்றும் மழை/ஈரப்பதம் ${Math.round(maxRainProb)}%.`,
        reasonEn: `Warm ${Math.round(currentTemp)}°C weather paired with ${Math.round(maxRainProb)}% rain chance.`,
        actionTa: 'மேலிருந்து நீர் ஊற்றுவதைத் தவிர்த்து செடிகளுக்கு இடையே காற்றோட்டத்தைப் பராமரிக்கவும்.',
        actionEn: 'Switch to base/drip watering and keep lower leaves clear of soil splash.',
      };
    })(),
    (() => {
      const score = Math.min(
        90,
        Math.round((avgHumidity >= 80 ? 55 : avgHumidity >= 68 ? 30 : 12) + (maxWind < 12 ? 20 : 8))
      );
      const level: RiskItem['level'] = score >= 65 ? 'high' : score >= 40 ? 'moderate' : 'low';
      return {
        id: 'leaf-mold',
        nameTa: 'இலை பூஞ்சை (Leaf Mold)',
        nameEn: 'Leaf Mold Risk',
        level,
        score,
        reasonTa: `அதிக ஈரப்பதம் (${Math.round(avgHumidity)}%) மற்றும் காற்றோட்ட நிலை.`,
        reasonEn: `Driven by canopy humidity (${Math.round(avgHumidity)}%) and low air movement.`,
        actionTa: 'பசுமைக் குடில்கள் மற்றும் நெருக்கமான வரிசைகளில் காற்றோட்டத்தை அதிகரிக்கவும்.',
        actionEn: 'Increase airflow in polyhouses and avoid evening foliar wetness.',
      };
    })(),
  ];

  // Transparent rule-based Pest Life-Cycle Forecast
  const pestRisks: RiskItem[] = [
    (() => {
      const score = Math.min(
        95,
        Math.round(
          (currentTemp >= 28 ? 42 : currentTemp >= 23 ? 25 : 10) +
            (avgHumidity < 65 ? 35 : 15) +
            (maxRainMm < 5 ? 15 : 0)
        )
      );
      const level: RiskItem['level'] = score >= 65 ? 'high' : score >= 40 ? 'moderate' : 'low';
      return {
        id: 'spider-mites',
        nameTa: 'இருபுள்ளி சிலந்திப் பூச்சி',
        nameEn: 'Two-Spotted Spider Mites',
        level,
        score,
        reasonTa: `வெப்பமான மற்றும் வறண்ட நிலை (${Math.round(currentTemp)}°C, ஈரப்பதம் ${Math.round(avgHumidity)}%) சிலந்தி இனப்பெருக்கத்தைத் தூண்டும்.`,
        reasonEn: `Warm, drier weather (${Math.round(currentTemp)}°C, ${Math.round(avgHumidity)}% RH) speeds up mite cycles.`,
        actionTa: 'இலைகளின் அடிப்பகுதியில் மெல்லிய வலை மற்றும் மஞ்சள் புள்ளிகளைக் கண்காணிக்கவும்.',
        actionEn: 'Inspect leaf undersides for stippling and fine webbing; prevent drought stress.',
      };
    })(),
    (() => {
      const score = Math.min(
        95,
        Math.round(
          (currentTemp >= 24 && currentTemp <= 34 ? 40 : 18) +
            (avgHumidity >= 55 && avgHumidity <= 80 ? 30 : 15)
        )
      );
      const level: RiskItem['level'] = score >= 65 ? 'high' : score >= 40 ? 'moderate' : 'low';
      return {
        id: 'whitefly',
        nameTa: 'வெள்ளை ஈக்கள் (வைரஸ் பரப்பிகள்)',
        nameEn: 'Whitefly Activity',
        level,
        score,
        reasonTa: `வெப்பம் ${Math.round(currentTemp)}°C மற்றும் மிதமான ஈரப்பதத்தில் வெள்ளை ஈ சுழற்சி வேகமடையும்.`,
        reasonEn: `Active flight and egg-laying occur readily around ${Math.round(currentTemp)}°C.`,
        actionTa: 'மஞ்சள் ஒட்டும் பொறிகளை (Yellow Sticky Traps) அமைத்து எண்ணிக்கையைக் கண்காணிக்கவும்.',
        actionEn: 'Monitor populations with yellow sticky traps and clear nearby weed hosts.',
      };
    })(),
  ];

  return { alerts, diseaseRisks, pestRisks };
}

export function registerSmartFarmingRoutes(
  app: Express,
  ai: GoogleGenAI | null,
  audioAi: GoogleGenAI | null,
  upload: Multer,
  audioUpload: Multer,
  detectImageMime: (buf: Buffer) => 'image/jpeg' | 'image/png' | null
) {
  // POST /api/voice/transcribe — Reliable server-side speech-to-text across all browsers & iframes
  app.post('/api/voice/transcribe', (req: Request, res: Response) => {
    audioUpload.single('audio')(req, res, async (err: unknown) => {
      if (err) {
        res.status(400).json({ error: 'Invalid audio file. Please record a short clip under 8 MB.' });
        return;
      }
      if (!audioAi) {
        res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
        return;
      }
      if (!req.file?.buffer || req.file.buffer.length < 200) {
        res.status(400).json({ error: 'Audio recording was empty or too short.' });
        return;
      }

      const rawMime = req.file.mimetype || 'audio/webm';
      const normalizedMime = rawMime.split(';')[0].replace('video/webm', 'audio/webm');
      const lang = sanitizeString(req.body?.lang, 8) || 'ta';
      const languageLabel = LANGUAGE_NAMES[lang] || LANGUAGE_NAMES.ta;

      try {
        const interaction = await audioAi.interactions.create({
          model: 'gemini-3.5-transcribe',
          input: [
            {
              type: 'audio',
              data: req.file.buffer.toString('base64'),
              mime_type: normalizedMime,
            },
            {
              type: 'text',
              text: `Transcribe the spoken farmer question accurately in its spoken language (likely ${languageLabel}). Return only the plain transcript text with no extra commentary.`,
            },
          ],
          store: false,
        });

        const transcript = interaction.output_text?.trim() || '';
        if (!transcript) {
          res.status(422).json({
            error:
              lang === 'ta'
                ? 'குரல் தெளிவாகக் கேட்கவில்லை. மீண்டும் சற்று அருகில் இருந்து பேசுங்கள்.'
                : 'No clear speech detected. Please speak closer to the microphone and try again.',
          });
          return;
        }
        res.json({ transcript });
      } catch (e) {
        console.error('Voice transcription error:', e);
        res.status(502).json({
          error:
            lang === 'ta'
              ? 'குரலை உரையாக மாற்றுவதில் பிழை ஏற்பட்டது.'
              : 'Unable to transcribe audio right now.',
        });
      }
    });
  });

  // POST /api/voice/tts — Natural server-side Tamil/Multilingual speech generation (WAV)
  app.post('/api/voice/tts', async (req: Request, res: Response) => {
    if (!audioAi) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      return;
    }
    const text = sanitizeString(req.body?.text, 1200);
    const lang = sanitizeString(req.body?.lang, 8) || 'ta';
    if (!text) {
      res.status(400).json({ error: 'Text is required for speech playback.' });
      return;
    }

    const speechLangMap: Record<string, string> = {
      ta: 'ta-IN',
      en: 'en-IN',
      hi: 'hi-IN',
      te: 'te-IN',
      kn: 'kn-IN',
    };
    const speechLang = speechLangMap[lang] || 'ta-IN';

    try {
      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text,
            annotations: [
              {
                type: 'speech_metadata',
                style: 'Warm, clear, calm agricultural advisor speaking slowly for farmers',
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              language: speechLang,
              voice: 'Kore',
            },
          ],
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        res.status(502).json({ error: 'No audio returned from TTS service.' });
        return;
      }
      res.json({ audioBase64: audio.data, mimeType: audio.mime_type || 'audio/wav' });
    } catch (e) {
      console.error('TTS error:', e);
      res.status(502).json({ error: 'Speech generation temporarily unavailable.' });
    }
  });

  // POST /api/analyze — Multi-mode image analysis (pest, nutrient/soil, crop health & growth stage)
  app.post('/api/analyze', (req: Request, res: Response) => {
    upload.single('image')(req, res, async (err: unknown) => {
      if (err) {
        res.status(400).json({ error: 'Please upload a valid JPG or PNG image under 5 MB.' });
        return;
      }
      if (!ai) {
        res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
        return;
      }
      if (!req.file?.buffer) {
        res.status(400).json({ error: 'Image file is required.' });
        return;
      }
      const mimeType = detectImageMime(req.file.buffer);
      if (!mimeType) {
        res.status(400).json({ error: 'Invalid JPG or PNG image signature.' });
        return;
      }

      const mode = sanitizeString(req.body?.mode, 32) as 'pest' | 'nutrient' | 'health_stage';
      if (!['pest', 'nutrient', 'health_stage'].includes(mode)) {
        res.status(400).json({ error: 'Invalid scan mode.' });
        return;
      }
      const lang = sanitizeString(req.body?.lang, 8) || 'ta';
      const languageLabel = LANGUAGE_NAMES[lang] || LANGUAGE_NAMES.en;

      const modePrompts: Record<string, string> = {
        pest:
          'Analyze this crop image for visible insect pests or pest damage (e.g., whiteflies, aphids, spider mites, leaf miners, fruit borers, caterpillars, thrips). Identify only what is clearly visible; if unclear set status="uncertain".',
        nutrient:
          'Analyze this crop leaf/plant image for visible nutrient deficiency signs (nitrogen yellowing, phosphorus purpling, potassium edge scorch, iron/magnesium interveinal chlorosis, calcium blossom-end risk) and give practical soil-health guidance & soil-testing reminders.',
        health_stage:
          'Assess overall crop health vigor and estimate the visible crop growth stage (seedling, vegetative, flowering, fruiting/pod set, maturity/harvest, or unclear). Provide practical stage-specific care guidance.',
      };

      try {
        const interaction = await ai.interactions.create({
          model: 'gemini-helium',
          store: false,
          system_instruction:
            `You are a safe, honest agricultural extension assistant for Paiyir Mozhi. Respond ONLY in ${languageLabel}. ` +
            'Never invent specific chemical pesticide dosages or brand prescriptions; focus on safe IPM practices, cultural/organic management, soil health, and consulting a local agricultural officer before any chemical spray.',
          input: [
            { type: 'image', mime_type: mimeType, data: req.file.buffer.toString('base64') },
            { type: 'text', text: modePrompts[mode] },
          ],
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: {
              type: 'object',
              properties: {
                title: { type: 'string' },
                cropDetected: { type: 'string' },
                confidence: { type: 'number' },
                status: { type: 'string', enum: ['healthy', 'attention', 'uncertain'] },
                growthStage: { type: 'string' },
                summary: { type: 'string' },
                observations: { type: 'array', items: { type: 'string' } },
                treatmentGuidance: { type: 'array', items: { type: 'string' } },
                preventiveMeasures: { type: 'array', items: { type: 'string' } },
                safePesticideAwareness: { type: 'string' },
                soilHealthNote: { type: 'string' },
                consultExpertWhen: { type: 'string' },
              },
              required: [
                'title',
                'cropDetected',
                'confidence',
                'status',
                'summary',
                'observations',
                'treatmentGuidance',
                'preventiveMeasures',
                'safePesticideAwareness',
                'consultExpertWhen',
              ],
            },
          },
          generation_config: { thinking_level: 'low' },
        });

        const text = interaction.output_text?.trim();
        if (!text) {
          res.status(502).json({ error: 'Empty response from AI vision service.' });
          return;
        }
        const parsed = JSON.parse(text);
        const result: SmartScanResult = {
          id: randomUUID(),
          mode,
          title: parsed.title || '',
          cropDetected: parsed.cropDetected || '',
          confidence: Math.max(0, Math.min(1, Number(parsed.confidence ?? 0.5))),
          status:
            parsed.status === 'healthy' || parsed.status === 'attention' ? parsed.status : 'uncertain',
          growthStage: parsed.growthStage || undefined,
          summary: parsed.summary || '',
          observations: Array.isArray(parsed.observations) ? parsed.observations : [],
          treatmentGuidance: Array.isArray(parsed.treatmentGuidance) ? parsed.treatmentGuidance : [],
          preventiveMeasures: Array.isArray(parsed.preventiveMeasures) ? parsed.preventiveMeasures : [],
          safePesticideAwareness: parsed.safePesticideAwareness || '',
          soilHealthNote: parsed.soilHealthNote || undefined,
          consultExpertWhen: parsed.consultExpertWhen || '',
          createdAt: new Date().toISOString(),
        };
        res.json(result);
      } catch (e) {
        console.error('Multi-mode analyze error:', e);
        res.status(502).json({ error: 'Could not analyze image right now.' });
      }
    });
  });

  // POST /api/chat — Text + Photo + Voice AI Farming Assistant
  app.post('/api/chat', (req: Request, res: Response) => {
    upload.single('image')(req, res, async (err: unknown) => {
      if (err) {
        res.status(400).json({ error: 'Invalid image attachment (JPG/PNG under 5 MB only).' });
        return;
      }
      if (!ai) {
        res.status(503).json({ error: 'GEMINI_API_KEY is not configured.' });
        return;
      }

      const message = sanitizeString(req.body?.message, 1500);
      const lang = sanitizeString(req.body?.lang, 8) || 'ta';
      const languageLabel = LANGUAGE_NAMES[lang] || LANGUAGE_NAMES.ta;

      if (!message && !req.file) {
        res.status(400).json({ error: 'Please type a question or attach a photo.' });
        return;
      }

      const blocks: Array<
        | { type: 'text'; text: string }
        | { type: 'image'; mime_type: string; data: string }
      > = [];

      if (req.file?.buffer) {
        const mimeType = detectImageMime(req.file.buffer);
        if (!mimeType) {
          res.status(400).json({ error: 'Attached file is not a valid JPG or PNG image.' });
          return;
        }
        blocks.push({
          type: 'image',
          mime_type: mimeType,
          data: req.file.buffer.toString('base64'),
        });
      }

      blocks.push({
        type: 'text',
        text: message || 'Please inspect this crop photo and provide simple practical farming guidance.',
      });

      try {
        const interaction = await ai.interactions.create({
          model: 'gemini-helium',
          store: false,
          system_instruction:
            `You are Paiyir Mozhi (பயிர் மொழி), a friendly, practical farming assistant helping South Indian and Tamil Nadu farmers. ` +
            `Always reply clearly in ${languageLabel}. Keep responses concise, easy to listen to when read aloud, and well structured with short sentences. ` +
            'Cover preventive care, IPM, soil health, irrigation, and crop management. Never prescribe unverified chemical pesticide dosages or unsafe mixtures; remind farmers to consult their local agricultural officer or Kisan Call Centre (1800-180-1551) for confirmed diagnoses and chemical applications.',
          input: blocks,
          generation_config: { thinking_level: 'low' },
        });

        const reply = interaction.output_text?.trim();
        if (!reply) {
          res.status(502).json({ error: 'Empty AI reply received.' });
          return;
        }
        res.json({ reply, createdAt: new Date().toISOString() });
      } catch (e) {
        console.error('AI chat error:', e);
        res.status(502).json({ error: 'AI assistant is temporarily unavailable.' });
      }
    });
  });

  // GET /api/weather — Real Open-Meteo weather + risk forecast
  app.get('/api/weather', async (req: Request, res: Response) => {
    const districtId = sanitizeString(req.query.district, 60);
    const latParam = Number(req.query.lat);
    const lonParam = Number(req.query.lon);

    let lat = DISTRICTS[0].latitude;
    let lon = DISTRICTS[0].longitude;
    let districtLabel = DISTRICTS[0].nameEn;

    if (
      Number.isFinite(latParam) &&
      Number.isFinite(lonParam) &&
      latParam >= -90 &&
      latParam <= 90 &&
      lonParam >= -180 &&
      lonParam <= 180 &&
      req.query.lat !== undefined &&
      req.query.lon !== undefined
    ) {
      lat = latParam;
      lon = lonParam;
      districtLabel = `${lat.toFixed(3)}°N, ${lon.toFixed(3)}°E`;
    } else if (districtId) {
      const matched = DISTRICTS.find((d) => d.id === districtId || d.nameEn.toLowerCase() === districtId.toLowerCase());
      if (matched) {
        lat = matched.latitude;
        lon = matched.longitude;
        districtLabel = matched.nameEn;
      }
    }

    try {
      const url = new URL('https://api.open-meteo.com/v1/forecast');
      url.searchParams.set('latitude', String(lat));
      url.searchParams.set('longitude', String(lon));
      url.searchParams.set('current', 'temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code');
      url.searchParams.set(
        'daily',
        'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,relative_humidity_2m_mean'
      );
      url.searchParams.set('timezone', 'Asia/Kolkata');
      url.searchParams.set('forecast_days', '7');

      const upstream = await fetch(url.toString(), { signal: AbortSignal.timeout(10_000) });
      if (!upstream.ok) {
        res.status(502).json({ error: 'Weather provider returned an error.' });
        return;
      }

      const raw = (await upstream.json()) as {
        current?: {
          temperature_2m?: number;
          relative_humidity_2m?: number;
          precipitation?: number;
          wind_speed_10m?: number;
          weather_code?: number;
        };
        daily?: {
          time?: string[];
          temperature_2m_max?: number[];
          temperature_2m_min?: number[];
          precipitation_sum?: number[];
          precipitation_probability_max?: number[];
          wind_speed_10m_max?: number[];
          relative_humidity_2m_mean?: number[];
          weather_code?: number[];
        };
      };

      const times = raw.daily?.time || [];
      const daily: WeatherForecastDay[] = times.map((date, idx) => ({
        date,
        tempMax: Number(raw.daily?.temperature_2m_max?.[idx] ?? 0),
        tempMin: Number(raw.daily?.temperature_2m_min?.[idx] ?? 0),
        rainMm: Number(raw.daily?.precipitation_sum?.[idx] ?? 0),
        rainProb: Number(raw.daily?.precipitation_probability_max?.[idx] ?? 0),
        windMax: Number(raw.daily?.wind_speed_10m_max?.[idx] ?? 0),
        humidityMean: Number(raw.daily?.relative_humidity_2m_mean?.[idx] ?? raw.current?.relative_humidity_2m ?? 60),
        weatherCode: Number(raw.daily?.weather_code?.[idx] ?? 0),
      }));

      const current = {
        temp: Number(raw.current?.temperature_2m ?? 28),
        humidity: Number(raw.current?.relative_humidity_2m ?? 65),
        windSpeed: Number(raw.current?.wind_speed_10m ?? 10),
        rainMm: Number(raw.current?.precipitation ?? 0),
        weatherCode: Number(raw.current?.weather_code ?? 0),
      };

      const { alerts, diseaseRisks, pestRisks } = buildRisksAndAlerts(
        daily,
        current.humidity,
        current.temp
      );

      const response: WeatherResponse = {
        district: districtLabel,
        latitude: lat,
        longitude: lon,
        fetchedAt: new Date().toISOString(),
        current,
        daily,
        alerts,
        diseaseRisks,
        pestRisks,
      };
      res.json(response);
    } catch (e) {
      console.error('Open-Meteo weather error:', e);
      res.status(502).json({ error: 'Unable to load live weather forecast right now.' });
    }
  });

  const MARKET_CACHE_TTL_MS = 30 * 60 * 1000;
  const marketCache = new Map<string, { expiresAt: number; payload: unknown }>();

  function extractGroundedSources(interaction: {
    steps?: Array<{
      type?: string;
      content?: Array<{
        type?: string;
        annotations?: Array<{ type?: string; url?: string; title?: string }>;
      }>;
    }>;
  }): Array<{ url: string; title?: string }> {
    const sourcesMap = new Map<string, { url: string; title?: string }>();
    for (const step of interaction.steps ?? []) {
      if (step.type === 'model_output') {
        for (const block of step.content ?? []) {
          if (block.type === 'text') {
            for (const ann of block.annotations ?? []) {
              if (ann.type === 'url_citation' && ann.url) {
                try {
                  const u = new URL(ann.url);
                  if (u.protocol === 'https:' || u.protocol === 'http:') {
                    sourcesMap.set(ann.url, { url: ann.url, title: ann.title });
                  }
                } catch {
                  // Skip invalid URL
                }
              }
            }
          }
        }
      }
    }
    return Array.from(sourcesMap.values());
  }

  function extractUpstreamStatus(err: unknown): { status?: number; code?: string; message: string } {
    const e = err as {
      status?: number;
      statusCode?: number;
      code?: string;
      message?: string;
      error?: { code?: string | number; status?: string; message?: string };
    };
    const status =
      typeof e?.status === 'number'
        ? e.status
        : typeof e?.statusCode === 'number'
          ? e.statusCode
          : typeof e?.error?.code === 'number'
            ? e.error.code
            : undefined;
    const code = String(e?.code || e?.error?.status || e?.error?.code || '');
    const message = String(e?.message || e?.error?.message || '');
    return { status, code, message };
  }

  function sendMarketError(res: Response, err: unknown, lang: string, context: 'list' | 'single') {
    const { status, code, message } = extractUpstreamStatus(err);
    const isQuota =
      status === 429 ||
      /too_many_requests|resource_exhausted|quota|rate.?limit/i.test(`${code} ${message}`);
    const isAuth =
      status === 401 ||
      status === 403 ||
      /api_key_invalid|permission_denied|unauthenticated/i.test(`${code} ${message}`);
    const isTa = lang === 'ta';

    if (isQuota) {
      res.status(429).json({
        error: isTa
          ? 'Google Search சந்தை விலை சேவையின் தற்காலிக வரம்பு (Quota / 429) முடிந்துவிட்டது. 30–60 விநாடிகள் கழித்து மீண்டும் முயற்சிக்கவும் அல்லது Settings > Secrets-இல் API Key வரம்பு/பில்லிங்கைச் சரிபார்க்கவும்.'
          : 'Live Google Search market price quota was reached (HTTP 429). Please wait 30–60 seconds and try again, or check API key quota/billing in Settings > Secrets.',
      });
      return;
    }

    if (isAuth) {
      res.status(503).json({
        error: isTa
          ? 'API Key அனுமதிச் சிக்கல். Settings > Secrets-இல் GEMINI_API_KEY சரிபார்க்கவும்.'
          : 'API key authorization failed. Please verify GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    res.status(502).json({
      error:
        context === 'list'
          ? isTa
            ? 'தற்போது Google Search சந்தை விலை பட்டியலைப் பெற முடியவில்லை. கீழே உள்ள அரசு மண்டி தளங்களைப் பார்க்கவும்.'
            : 'Unable to fetch grounded market price list right now. You can also check the official mandi portals below.'
          : isTa
            ? 'தற்போது சந்தை விலையைப் பெற முடியவில்லை.'
            : 'Unable to fetch grounded market prices right now.',
    });
  }

  function extractJsonObject(rawText: string): string {
    const cleaned = rawText
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
    if (cleaned.startsWith('{') && cleaned.endsWith('}')) return cleaned;
    const match = cleaned.match(/\{[\s\S]*\}/);
    return match ? match[0] : '{}';
  }

  // POST /api/market-prices — Google Search grounded local market / mandi prices
  app.post('/api/market-prices', async (req: Request, res: Response) => {
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured.' });
      return;
    }
    const crop = sanitizeString(req.body?.crop, 60) || 'Tomato';
    const district = sanitizeString(req.body?.district, 60) || 'Coimbatore';
    const lang = sanitizeString(req.body?.lang, 8) || 'ta';
    const force = req.body?.force === true;
    const languageLabel = LANGUAGE_NAMES[lang] || LANGUAGE_NAMES.ta;

    const cacheKey = `single:${crop.toLowerCase()}:${district.toLowerCase()}:${lang}`;
    const cached = marketCache.get(cacheKey);
    if (!force && cached && cached.expiresAt > Date.now()) {
      res.json(cached.payload);
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        tools: [{ type: 'google_search' }],
        system_instruction:
          `Provide a brief, strictly grounded summary of the latest available wholesale / mandi / Uzhavar Santhai market price range for ${crop} in or near ${district}, Tamil Nadu, India. ` +
          `Respond in ${languageLabel}. Mention exact reported date/market name when available. If exact current prices are unavailable, clearly say so instead of guessing.`,
        input: `What is the latest mandi or market price for ${crop} in ${district}, Tamil Nadu, India (per kg and per quintal if available)?`,
      });

      const summary = interaction.output_text?.trim() || '';
      const payload = {
        crop,
        district,
        summary,
        sources: extractGroundedSources(interaction).slice(0, 6),
        fetchedAt: new Date().toISOString(),
      };
      marketCache.set(cacheKey, { expiresAt: Date.now() + MARKET_CACHE_TTL_MS, payload });
      res.json(payload);
    } catch (e) {
      console.error('Market price lookup error:', e);
      sendMarketError(res, e, lang, 'single');
    }
  });

  // POST /api/market-price-list — Full Google Search grounded staple crop market price list
  app.post('/api/market-price-list', async (req: Request, res: Response) => {
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured.' });
      return;
    }
    const district = sanitizeString(req.body?.district, 60) || 'Coimbatore';
    const lang = sanitizeString(req.body?.lang, 8) || 'ta';
    const force = req.body?.force === true;
    const languageLabel = LANGUAGE_NAMES[lang] || LANGUAGE_NAMES.ta;

    const cacheKey = `list:${district.toLowerCase()}:${lang}`;
    const cached = marketCache.get(cacheKey);
    if (!force && cached && cached.expiresAt > Date.now()) {
      res.json(cached.payload);
      return;
    }

    const cropsSpec = [
      { crop: 'Tomato', cropTa: 'தக்காளி' },
      { crop: 'Potato', cropTa: 'உருளைக்கிழங்கு' },
      { crop: 'Bell Pepper / Capsicum', cropTa: 'குடைமிளகாய்' },
      { crop: 'Green Chilli', cropTa: 'பச்சை மிளகாய்' },
      { crop: 'Onion', cropTa: 'வெங்காயம்' },
      { crop: 'Brinjal / Eggplant', cropTa: 'கத்தரிக்காய்' },
      { crop: 'Okra / Lady Finger', cropTa: 'வெண்டைக்காய்' },
      { crop: 'Carrot', cropTa: 'கேரட்' },
    ];

    const systemInstruction =
      'You are an agricultural market price researcher using Google Search grounding. ' +
      `Find the latest reported wholesale / mandi / retail vegetable market prices for ${district}, Tamil Nadu, India (or nearest major Tamil Nadu market like Koyambedu/Coimbatore/Madurai/Oddanchatram/Mettupalayam if district-specific data is missing). ` +
      'Include ALL 8 crops requested. Never fabricate a price: if a crop price cannot be verified from search results, set pricePerKg and pricePerQuintal to "Not reported" (or "தரவு இல்லை" in Tamil) and note why. ' +
      `Write summary and notes in ${languageLabel}.`;

    const userInput =
      `Return the latest grounded market price list in ${district}, Tamil Nadu, India for these 8 crops: ` +
      cropsSpec.map((c) => `${c.crop} (${c.cropTa})`).join(', ') +
      '. Include market name, INR per kg (e.g. "₹25–₹35"), INR per quintal if reported (e.g. "₹2,500–₹3,500"), and reported date.';

    try {
      let interaction;
      try {
        interaction = await ai.interactions.create({
          model: 'gemini-helium',
          store: false,
          tools: [{ type: 'google_search' }],
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: {
              type: 'object',
              properties: {
                summary: {
                  type: 'string',
                  description: `One short summary sentence in ${languageLabel} explaining the market snapshot and noting prices vary daily.`,
                },
                items: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      crop: { type: 'string' },
                      cropTa: { type: 'string' },
                      market: { type: 'string' },
                      pricePerKg: { type: 'string' },
                      pricePerQuintal: { type: 'string' },
                      reportedDate: { type: 'string' },
                      note: { type: 'string' },
                    },
                    required: ['crop', 'cropTa', 'market', 'pricePerKg', 'pricePerQuintal', 'reportedDate'],
                  },
                },
              },
              required: ['summary', 'items'],
            },
          },
          system_instruction: systemInstruction,
          input: userInput,
        });
      } catch (schemaErr) {
        const { status, message } = extractUpstreamStatus(schemaErr);
        // Only fall back to non-schema JSON prompting if the API rejects schema + search grounding together
        if (status === 400 && /response_format|mime_type|schema|json/i.test(message)) {
          interaction = await ai.interactions.create({
            model: 'gemini-helium',
            store: false,
            tools: [{ type: 'google_search' }],
            system_instruction:
              `${systemInstruction} Return ONLY valid JSON with keys "summary" (string) and "items" (array of {crop, cropTa, market, pricePerKg, pricePerQuintal, reportedDate, note?}). No markdown.`,
            input: userInput,
          });
        } else {
          throw schemaErr;
        }
      }

      const rawText = interaction.output_text?.trim() || '{}';
      let parsed: {
        summary?: string;
        items?: Array<{
          crop?: string;
          cropTa?: string;
          market?: string;
          pricePerKg?: string;
          pricePerQuintal?: string;
          reportedDate?: string;
          note?: string;
        }>;
      } = {};
      try {
        parsed = JSON.parse(extractJsonObject(rawText));
      } catch {
        parsed = { summary: sanitizeString(rawText, 400), items: [] };
      }

      const items = (Array.isArray(parsed.items) ? parsed.items : []).map((row, idx) => ({
        crop: sanitizeString(row.crop, 60) || cropsSpec[idx]?.crop || 'Vegetable',
        cropTa: sanitizeString(row.cropTa, 60) || cropsSpec[idx]?.cropTa || '',
        market: sanitizeString(row.market, 100) || district,
        pricePerKg: sanitizeString(row.pricePerKg, 40) || (lang === 'ta' ? 'தரவு இல்லை' : 'Not reported'),
        pricePerQuintal:
          sanitizeString(row.pricePerQuintal, 40) || (lang === 'ta' ? 'தரவு இல்லை' : 'Not reported'),
        reportedDate: sanitizeString(row.reportedDate, 40) || (lang === 'ta' ? 'சமீபத்தியது' : 'Latest'),
        note: sanitizeString(row.note, 140) || undefined,
      }));

      const payload = {
        crop: 'All Staples',
        district,
        summary: sanitizeString(parsed.summary, 400),
        items,
        sources: extractGroundedSources(interaction).slice(0, 8),
        fetchedAt: new Date().toISOString(),
      };
      if (items.length > 0) {
        marketCache.set(cacheKey, { expiresAt: Date.now() + MARKET_CACHE_TTL_MS, payload });
      }
      res.json(payload);
    } catch (e) {
      console.error('Market price list error:', e);
      sendMarketError(res, e, lang, 'list');
    }
  });

  // GET / POST /api/scouting — Geotagged digital scouting reports & district surveillance
  app.get('/api/scouting', (req: Request, res: Response) => {
    const district = sanitizeString(req.query.district, 60);
    const store = readStore();
    const items = district
      ? store.scoutingReports.filter((r) => r.district.toLowerCase() === district.toLowerCase())
      : store.scoutingReports;
    res.json({ items });
  });

  app.post('/api/scouting', (req: Request, res: Response) => {
    const body = req.body || {};
    const district = sanitizeString(body.district, 60);
    const plotName = sanitizeString(body.plotName, 100);
    const crop = sanitizeString(body.crop, 60);
    const issueType = sanitizeString(body.issueType, 20) as ScoutingReport['issueType'];
    const severity = sanitizeString(body.severity, 20) as ScoutingReport['severity'];
    const notes = sanitizeString(body.notes, 1000);
    const voiceTranscript = sanitizeString(body.voiceTranscript, 1000);

    if (!district || !crop || !notes) {
      res.status(400).json({ error: 'District, crop, and notes are required.' });
      return;
    }

    const lat = Number(body.latitude);
    const lon = Number(body.longitude);
    const validCoords =
      Number.isFinite(lat) && Number.isFinite(lon) && lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180;

    // Limit optional inline data URL size safely
    const rawImg = typeof body.imageDataUrl === 'string' ? body.imageDataUrl : '';
    const safeImg =
      (rawImg.startsWith('data:image/jpeg;base64,') || rawImg.startsWith('data:image/png;base64,')) &&
      rawImg.length <= 280_000
        ? rawImg
        : undefined;

    const report: ScoutingReport = {
      id: randomUUID(),
      district,
      plotName: plotName || 'Field Plot',
      crop,
      issueType: ['disease', 'pest', 'nutrient', 'water', 'other'].includes(issueType)
        ? issueType
        : 'other',
      severity: ['low', 'moderate', 'high'].includes(severity) ? severity : 'moderate',
      notes,
      voiceTranscript: voiceTranscript || undefined,
      latitude: validCoords ? lat : undefined,
      longitude: validCoords ? lon : undefined,
      imageDataUrl: safeImg,
      createdAt: new Date().toISOString(),
    };

    const store = readStore();
    store.scoutingReports = [report, ...store.scoutingReports].slice(0, 200);
    writeStore(store);
    res.status(201).json(report);
  });

  // GET / POST /api/community — Farmer community Q&A board
  app.get('/api/community', (req: Request, res: Response) => {
    const district = sanitizeString(req.query.district, 60);
    const store = readStore();
    const items =
      district && district !== 'All India'
        ? store.communityPosts.filter((p) => p.district.toLowerCase() === district.toLowerCase())
        : store.communityPosts;
    res.json({ items });
  });

  app.post('/api/community', (req: Request, res: Response) => {
    const body = req.body || {};
    const authorName = sanitizeString(body.authorName, 60) || 'Farmer';
    const district = sanitizeString(body.district, 60) || 'Tamil Nadu';
    const crop = sanitizeString(body.crop, 60) || 'Tomato';
    const title = sanitizeString(body.title, 140);
    const message = sanitizeString(body.message, 1200);

    if (!title || !message) {
      res.status(400).json({ error: 'Title and message are required.' });
      return;
    }

    const post: CommunityPost = {
      id: randomUUID(),
      authorName,
      district,
      crop,
      title,
      message,
      createdAt: new Date().toISOString(),
      replies: [],
    };

    const store = readStore();
    store.communityPosts = [post, ...store.communityPosts].slice(0, 100);
    writeStore(store);
    res.status(201).json(post);
  });

  app.post('/api/community/:id/replies', (req: Request, res: Response) => {
    const postId = sanitizeString(req.params.id, 80);
    const authorName = sanitizeString(req.body?.authorName, 60) || 'Farmer';
    const message = sanitizeString(req.body?.message, 800);
    if (!message) {
      res.status(400).json({ error: 'Reply message is required.' });
      return;
    }
    const store = readStore();
    const target = store.communityPosts.find((p) => p.id === postId);
    if (!target) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }
    const reply = {
      id: randomUUID(),
      authorName,
      message,
      createdAt: new Date().toISOString(),
    };
    target.replies.push(reply);
    writeStore(store);
    res.status(201).json(target);
  });
}
