import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { randomUUID } from 'crypto';
import { GoogleGenAI } from '@google/genai';
import { createClient } from '@supabase/supabase-js';
import { createServer as createViteServer } from 'vite';
import { registerSmartFarmingRoutes } from './server/features.ts';
import { DISEASE_DATABASE, DISEASE_MAP } from './src/data/diseases.ts';
import { VERIFIED_EXPERT_RESOURCES } from './src/data/experts.ts';
import {
  MODEL_CLASS_NAMES,
  type ModelClassName,
  type PredictionResult,
  type PredictionStatus,
} from './src/types/app.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const UNCERTAIN_CONFIDENCE_THRESHOLD = 0.55;

const geminiKey = process.env.GEMINI_API_KEY?.trim() || '';
const ai = geminiKey
  ? new GoogleGenAI({
      apiKey: geminiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

// Audio transcription (gemini-3.5-transcribe) and TTS (gemini-3.8-flash-lite-tts) require v1beta.
const audioAi = geminiKey
  ? new GoogleGenAI({
      apiKey: geminiKey,
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const supabaseUrl = process.env.SUPABASE_URL?.trim() || '';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY?.trim() || '';
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || '';
const supabaseAdmin =
  supabaseUrl && supabaseServiceRoleKey
    ? createClient(supabaseUrl, supabaseServiceRoleKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;
const supabaseConfigured = Boolean(supabaseUrl && (supabaseAnonKey || supabaseServiceRoleKey));

const fastApiUrl = process.env.FASTAPI_BACKEND_URL?.trim().replace(/\/$/, '') || '';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_UPLOAD_BYTES },
  fileFilter: (_req, file, cb) => {
    const allowedMime = ['image/jpeg', 'image/jpg', 'image/png'];
    const lower = file.originalname.toLowerCase();
    const allowedExt = lower.endsWith('.jpg') || lower.endsWith('.jpeg') || lower.endsWith('.png');
    if (allowedMime.includes(file.mimetype) || allowedExt) {
      cb(null, true);
    } else {
      cb(new Error('UNSUPPORTED_FILE_TYPE'));
    }
  },
});

const audioUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('audio/') || file.mimetype === 'video/webm') {
      cb(null, true);
    } else {
      cb(new Error('UNSUPPORTED_AUDIO_TYPE'));
    }
  },
});

function detectImageMime(buffer: Buffer): 'image/jpeg' | 'image/png' | null {
  if (buffer.length < 8) return null;
  // JPEG magic bytes: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'image/jpeg';
  }
  // PNG magic bytes: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return 'image/png';
  }
  return null;
}

function isModelClassName(val: string): val is ModelClassName {
  return (MODEL_CLASS_NAMES as readonly string[]).includes(val);
}

function buildUncertainResult(
  analysisMode: PredictionResult['analysisMode'],
  confidence: number,
  reasonTa: string,
  reasonEn: string
): PredictionResult {
  return {
    id: randomUUID(),
    classId: 'UNKNOWN',
    crop: null,
    cropName: { ta: 'உறுதியாகக் கண்டறியப்படவில்லை', en: 'Not Reliably Identified' },
    diseaseName: { ta: 'நிச்சயமற்ற முடிவு', en: 'Uncertain Result' },
    confidence: Math.max(0, Math.min(1, confidence)),
    status: 'uncertain',
    analysisMode,
    isSupportedLeaf: false,
    analysisSummary: { ta: reasonTa, en: reasonEn },
    lowConfidenceReason: { ta: reasonTa, en: reasonEn },
    createdAt: new Date().toISOString(),
  };
}

function mapClassToPrediction(
  classId: string,
  confidence: number,
  analysisMode: PredictionResult['analysisMode'],
  summaryTa?: string,
  summaryEn?: string
): PredictionResult {
  const safeConfidence = Number.isFinite(confidence) ? Math.max(0, Math.min(1, confidence)) : 0;

  if (!isModelClassName(classId) || safeConfidence < UNCERTAIN_CONFIDENCE_THRESHOLD) {
    return buildUncertainResult(
      analysisMode,
      safeConfidence,
      'நோயை உறுதியாகக் கண்டறிய முடியவில்லை. தெளிவான படத்தைப் பதிவேற்றவும் அல்லது வேளாண் நிபுணரை அணுகவும்.',
      'Unable to identify the disease reliably. Please upload a clearer image or contact an agricultural expert.'
    );
  }

  const info = DISEASE_MAP[classId];
  const status: PredictionStatus = info.isHealthy ? 'healthy' : 'disease';

  return {
    id: randomUUID(),
    classId,
    crop: info.crop,
    cropName: info.cropName,
    diseaseName: info.name,
    confidence: safeConfidence,
    status,
    analysisMode,
    isSupportedLeaf: true,
    analysisSummary: {
      ta: summaryTa?.trim() || info.overview.ta,
      en: summaryEn?.trim() || info.overview.en,
    },
    createdAt: new Date().toISOString(),
  };
}

async function analyzeWithFastApi(buffer: Buffer, mimeType: string): Promise<PredictionResult> {
  const form = new FormData();
  const ext = mimeType === 'image/png' ? 'png' : 'jpg';
  const blob = new Blob([new Uint8Array(buffer)], { type: mimeType });
  form.append('file', blob, `leaf.${ext}`);

  const response = await fetch(`${fastApiUrl}/predict`, {
    method: 'POST',
    body: form,
    signal: AbortSignal.timeout(20_000),
  });

  if (!response.ok) {
    throw new Error(`FastAPI returned status ${response.status}`);
  }

  const data = (await response.json()) as {
    class_name?: string;
    confidence?: number;
    demo_mode?: boolean;
  };

  const mode: PredictionResult['analysisMode'] = data.demo_mode ? 'demo' : 'keras-fastapi';
  return mapClassToPrediction(data.class_name || 'UNKNOWN', Number(data.confidence ?? 0), mode);
}

async function analyzeWithGeminiVision(buffer: Buffer, mimeType: string): Promise<PredictionResult> {
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const base64 = buffer.toString('base64');
  const classesList = MODEL_CLASS_NAMES.join(', ');

  const interaction = await ai.interactions.create({
    model: 'gemini-helium',
    store: false,
    system_instruction:
      'You are an agricultural leaf image classifier supporting ONLY these exact 15 PlantVillage classes for Bell Pepper, Potato, and Tomato: ' +
      classesList +
      '. Inspect the photo strictly and honestly. If the image is NOT a pepper, potato, or tomato leaf (for example a different crop, a person, an object, text, or a blurry/distant photo), set isSupportedLeaf to false, classId to "UNKNOWN", and confidence <= 0.35. Never invent unsupported classes or chemical pesticide prescriptions. Return plain concise farmer-friendly observations in Tamil (summaryTa) and English (summaryEn).',
    input: [
      {
        type: 'image',
        mime_type: mimeType,
        data: base64,
      },
      {
        type: 'text',
        text: 'Classify this crop leaf image into one of the 15 supported classes or UNKNOWN. Return JSON strictly matching the schema.',
      },
    ],
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: {
        type: 'object',
        properties: {
          isSupportedLeaf: {
            type: 'boolean',
            description:
              'True only if the photo clearly shows a bell pepper, potato, or tomato plant leaf.',
          },
          classId: {
            type: 'string',
            enum: [...MODEL_CLASS_NAMES, 'UNKNOWN'],
            description: 'Exact matching class ID from the 15 supported classes, or UNKNOWN.',
          },
          confidence: {
            type: 'number',
            description: 'Calibrated confidence between 0.0 and 1.0.',
          },
          summaryTa: {
            type: 'string',
            description: 'One or two simple sentences in natural Tamil describing what is visible.',
          },
          summaryEn: {
            type: 'string',
            description: 'One or two simple sentences in plain English describing what is visible.',
          },
        },
        required: ['isSupportedLeaf', 'classId', 'confidence', 'summaryTa', 'summaryEn'],
      },
    },
    generation_config: {
      thinking_level: 'low',
    },
  });

  const text = interaction.output_text?.trim();
  if (!text) {
    throw new Error('Empty response from Gemini Vision model');
  }

  const parsed = JSON.parse(text) as {
    isSupportedLeaf?: boolean;
    classId?: string;
    confidence?: number;
    summaryTa?: string;
    summaryEn?: string;
  };

  if (!parsed.isSupportedLeaf || !parsed.classId || parsed.classId === 'UNKNOWN') {
    return buildUncertainResult(
      'gemini-vision',
      typeof parsed.confidence === 'number' ? Math.min(parsed.confidence, 0.45) : 0.25,
      parsed.summaryTa ||
        'நோயை உறுதியாகக் கண்டறிய முடியவில்லை. தெளிவான குடைமிளகாய், உருளைக்கிழங்கு அல்லது தக்காளி இலைப் படத்தைப் பதிவேற்றவும் அல்லது வேளாண் நிபுணரை அணுகவும்.',
      parsed.summaryEn ||
        'Unable to identify the disease reliably. Please upload a clear pepper, potato, or tomato leaf image or contact an agricultural expert.'
    );
  }

  return mapClassToPrediction(
    parsed.classId,
    Number(parsed.confidence ?? 0),
    'gemini-vision',
    parsed.summaryTa,
    parsed.summaryEn
  );
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Basic security headers appropriate for iframe preview
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // GET /api/health
  app.get('/api/health', async (_req, res) => {
    let kerasOk = false;
    if (fastApiUrl) {
      try {
        const r = await fetch(`${fastApiUrl}/health`, { signal: AbortSignal.timeout(2500) });
        if (r.ok) {
          const data = (await r.json()) as { model_loaded?: boolean };
          kerasOk = Boolean(data.model_loaded);
        }
      } catch {
        kerasOk = false;
      }
    }

    const activeEngine = kerasOk
      ? 'keras-fastapi'
      : ai
        ? 'gemini-vision'
        : 'demo-unavailable';

    res.json({
      status: activeEngine === 'demo-unavailable' ? 'degraded' : 'ok',
      timestamp: new Date().toISOString(),
      activeEngine,
      kerasModelConnected: kerasOk,
      geminiConfigured: Boolean(ai),
      supabaseConfigured,
      supportedClassesCount: MODEL_CLASS_NAMES.length,
      supportedCrops: ['Pepper', 'Potato', 'Tomato'],
    });
  });

  // GET /api/diseases
  app.get('/api/diseases', (req, res) => {
    const crop = typeof req.query.crop === 'string' ? req.query.crop : undefined;
    if (crop && ['Pepper', 'Potato', 'Tomato'].includes(crop)) {
      res.json(DISEASE_DATABASE.filter((d) => d.crop === crop));
      return;
    }
    res.json(DISEASE_DATABASE);
  });

  // GET /api/experts
  app.get('/api/experts', (req, res) => {
    const region = typeof req.query.region === 'string' ? req.query.region : '';
    if (!region || region === 'All India') {
      res.json(VERIFIED_EXPERT_RESOURCES);
      return;
    }
    res.json(
      VERIFIED_EXPERT_RESOURCES.filter(
        (r) => r.regions.includes('All India') || r.regions.includes(region)
      )
    );
  });

  // GET /api/history (authenticated Supabase user only; never exposes other users' records)
  app.get('/api/history', async (req, res) => {
    if (!supabaseConfigured || !supabaseAdmin) {
      res.json({ source: 'local', items: [] });
      return;
    }

    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) {
      res.status(401).json({ error: 'Authentication token required for cloud history.' });
      return;
    }

    try {
      const { data: userData, error: userError } = await supabaseAdmin.auth.getUser(token);
      if (userError || !userData?.user) {
        res.status(401).json({ error: 'Invalid or expired session token.' });
        return;
      }

      const { data, error } = await supabaseAdmin
        .from('prediction_history')
        .select('*')
        .eq('user_id', userData.user.id)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) {
        res.status(500).json({ error: 'Could not fetch prediction history.' });
        return;
      }

      res.json({ source: 'supabase', items: data || [] });
    } catch {
      res.status(500).json({ error: 'Unexpected error while reading history.' });
    }
  });

  // POST /api/predict
  app.post('/api/predict', (req, res) => {
    upload.single('image')(req, res, async (uploadErr: unknown) => {
      if (uploadErr) {
        const message = uploadErr instanceof Error ? uploadErr.message : '';
        if (message === 'LIMIT_FILE_SIZE' || (uploadErr as { code?: string })?.code === 'LIMIT_FILE_SIZE') {
          res.status(400).json({
            error: {
              ta: 'படத்தின் அளவு 5 MB-ஐ விட அதிகமாக உள்ளது. சிறிய அளவிலான படத்தைத் தேர்ந்தெடுக்கவும்.',
              en: 'File size exceeds 5 MB. Please upload a smaller image.',
            },
          });
          return;
        }
        res.status(400).json({
          error: {
            ta: 'தவறான கோப்பு வகை. JPG, JPEG அல்லது PNG படத்தை மட்டும் பதிவேற்றவும்.',
            en: 'Unsupported file type. Please upload a JPG, JPEG, or PNG image only.',
          },
        });
        return;
      }

      if (!req.file || !req.file.buffer) {
        res.status(400).json({
          error: {
            ta: 'தயவுசெய்து ஒரு இலைப் படத்தைத் தேர்ந்தெடுத்துப் பதிவேற்றவும்.',
            en: 'Please attach a crop leaf image before analyzing.',
          },
        });
        return;
      }

      // Verify real binary image signature (magic bytes)
      const verifiedMime = detectImageMime(req.file.buffer);
      if (!verifiedMime) {
        res.status(400).json({
          error: {
            ta: 'பதிவேற்றப்பட்ட கோப்பு செல்லுபடியாகும் JPG அல்லது PNG படமாக இல்லை.',
            en: 'The uploaded file is not a valid JPG or PNG image.',
          },
        });
        return;
      }

      try {
        let result: PredictionResult | null = null;

        if (fastApiUrl) {
          try {
            result = await analyzeWithFastApi(req.file.buffer, verifiedMime);
          } catch (err) {
            console.warn('FastAPI backend unavailable, falling back if configured:', err);
          }
        }

        if (!result && ai) {
          result = await analyzeWithGeminiVision(req.file.buffer, verifiedMime);
        }

        if (!result) {
          res.status(503).json({
            error: {
              ta: 'AI மாதிரி சேவை தற்போது இணைக்கப்படவில்லை. FASTAPI_BACKEND_URL அல்லது GEMINI_API_KEY அமைப்புகளைச் சரிபார்க்கவும்.',
              en: 'No AI analysis engine is currently connected. Configure FASTAPI_BACKEND_URL or GEMINI_API_KEY on the server.',
            },
          });
          return;
        }

        res.json(result);
      } catch (err) {
        console.error('Prediction error:', err);
        res.status(502).json({
          error: {
            ta: 'படத்தை ஆய்வு செய்வதில் சேவையகச் சிக்கல் ஏற்பட்டது. சற்று நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.',
            en: 'Unable to analyze the image right now due to a server error. Please try again shortly.',
          },
        });
      }
    });
  });

  // Register extended smart farming API routes
  registerSmartFarmingRoutes(app, ai, audioAi, upload, audioUpload, detectImageMime);

  // Frontend serving (Vite dev middleware in dev, static build in production)
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Paiyir Mozhi server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
