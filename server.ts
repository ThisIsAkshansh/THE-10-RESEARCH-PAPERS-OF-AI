import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import { MsEdgeTTS, OUTPUT_FORMAT, ProsodyOptions } from 'msedge-tts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_GEMINI_VOICES = new Set(['Charon', 'Kore', 'Puck', 'Fenrir', 'Zephyr']);
const CACHE_DIR = '/tmp/tts-cache-ten-papers';

const NEURAL_VOICE_MAP: Record<
  string,
  { shortName: string; basePitchPct: number; baseRate: number }
> = {
  ananya: {
    shortName: 'hi-IN-SwaraNeural',
    basePitchPct: 5,
    baseRate: 0.96,
  },
  neerja: {
    shortName: 'en-IN-NeerjaExpressiveNeural',
    basePitchPct: 3,
    baseRate: 0.97,
  },
  madhur: {
    shortName: 'hi-IN-MadhurNeural',
    basePitchPct: 0,
    baseRate: 0.97,
  },
};

try {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
} catch {
  // Ignore if /tmp is unavailable
}

const memoryCache = new Map<string, Buffer>();
const MAX_MEMORY_CACHE_ITEMS = 160;

const ttsAi = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

function setMemoryCache(key: string, buf: Buffer) {
  if (memoryCache.size >= MAX_MEMORY_CACHE_ITEMS) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey) {
      memoryCache.delete(oldestKey);
    }
  }
  memoryCache.set(key, buf);
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getNeuralProsody(voiceId: string, style: string): ProsodyOptions {
  const cfg = NEURAL_VOICE_MAP[voiceId] || NEURAL_VOICE_MAP.ananya;
  const s = style.toLowerCase();
  let pitchPct = cfg.basePitchPct;
  let rate = cfg.baseRate;

  if (s.includes('analytical') || s.includes('arithmetic') || s.includes('step-by-step')) {
    rate -= 0.03;
    pitchPct -= 1;
  } else if (s.includes('energetic') || s.includes('triumphant') || s.includes('celebratory')) {
    rate += 0.02;
    pitchPct += 2;
  } else if (s.includes('thoughtful') || s.includes('philosophical')) {
    rate -= 0.02;
  }

  const opts = new ProsodyOptions();
  opts.pitch = `${pitchPct >= 0 ? '+' : ''}${pitchPct}%`;
  opts.rate = Number(rate.toFixed(2));
  opts.volume = 100.0;
  return opts;
}

async function synthesizeNeuralIndian(
  text: string,
  voiceId: string,
  style: string,
): Promise<Buffer> {
  const cfg = NEURAL_VOICE_MAP[voiceId] || NEURAL_VOICE_MAP.ananya;
  const opts = getNeuralProsody(voiceId, style);
  const cleanText = text
    .replace(/<breath>/g, ', ')
    .replace(/\|([^|]+)\|/g, '$1')
    .trim();

  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    const tts = new MsEdgeTTS();
    try {
      await tts.setMetadata(
        cfg.shortName,
        OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3,
      );
      const { audioStream } = tts.toStream(cleanText, opts);
      const chunks: Buffer[] = [];
      for await (const chunk of audioStream) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      const result = Buffer.concat(chunks);
      if (result.length === 0) {
        throw new Error('Empty audio stream returned.');
      }
      return result;
    } catch (err) {
      lastError = err;
      await sleep(300);
    } finally {
      try {
        tts.close();
      } catch {
        // ignore close error
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error('Indian neural TTS synthesis failed.');
}

async function synthesizeWithGeminiModel(
  model: 'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts',
  text: string,
  voiceName: string,
  style: string,
): Promise<Buffer> {
  if (!ttsAi) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }

  const cleanText =
    model === 'gemini-3.8-flash-lite-tts'
      ? text.replace(/<breath>/g, '').replace(/\|([^|]+)\|/g, '$1')
      : text;

  const response = await ttsAi.models.generateContent({
    model,
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: cleanText,
            speechMetadata: {
              style,
            },
          },
        ],
      },
    ],
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  });

  const base64Audio =
    response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

  if (!base64Audio) {
    throw new Error('Empty audio response from Gemini TTS.');
  }

  return Buffer.from(base64Audio, 'base64');
}

async function synthesizeBeatGemini(
  text: string,
  voiceName: string,
  style: string,
): Promise<Buffer> {
  const attempts: Array<'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts'> = [
    'gemini-3.8-flash-tts',
    'gemini-3.8-flash-lite-tts',
  ];

  let lastError: unknown;
  for (const model of attempts) {
    for (let retry = 0; retry < 2; retry++) {
      try {
        return await synthesizeWithGeminiModel(model, text, voiceName, style);
      } catch (err) {
        lastError = err;
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED')) {
          throw err;
        }
        await sleep(350 * (retry + 1));
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error('TTS synthesis failed');
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '128kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      neuralTtsReady: true,
      ttsConfigured: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  app.post('/api/neural-tts', async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        beatId?: unknown;
        text?: unknown;
        voiceId?: unknown;
        style?: unknown;
      };

      const beatId = typeof body.beatId === 'string' ? body.beatId.slice(0, 64) : 'beat';
      const text = typeof body.text === 'string' ? body.text.trim() : '';
      const voiceId =
        typeof body.voiceId === 'string' && body.voiceId in NEURAL_VOICE_MAP
          ? body.voiceId
          : 'ananya';
      const style =
        typeof body.style === 'string' ? body.style.trim().slice(0, 300) : '';

      if (!text || text.length > 2500) {
        res.status(400).json({ error: 'Invalid narration text length.' });
        return;
      }

      const hash = crypto
        .createHash('sha256')
        .update(`neural|${voiceId}|${style}|${text}`)
        .digest('hex')
        .slice(0, 20);
      const cacheKey = `neural_${beatId.replace(/[^a-zA-Z0-9_-]/g, '_')}_${hash}`;

      const memHit = memoryCache.get(cacheKey);
      if (memHit) {
        res.setHeader('Content-Type', 'audio/mpeg');
        res.setHeader('X-TTS-Cache', 'memory');
        res.send(memHit);
        return;
      }

      const diskPath = path.join(CACHE_DIR, `${cacheKey}.mp3`);
      if (fs.existsSync(diskPath)) {
        const diskBuf = fs.readFileSync(diskPath);
        setMemoryCache(cacheKey, diskBuf);
        res.setHeader('Content-Type', 'audio/mpeg');
        res.setHeader('X-TTS-Cache', 'disk');
        res.send(diskBuf);
        return;
      }

      const mp3Buffer = await synthesizeNeuralIndian(text, voiceId, style);
      setMemoryCache(cacheKey, mp3Buffer);
      try {
        fs.writeFileSync(diskPath, mp3Buffer);
      } catch {
        // Ignore disk cache write errors
      }

      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('X-TTS-Cache', 'miss');
      res.send(mp3Buffer);
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : 'Unable to synthesize Indian neural voice.';
      res.status(500).json({ error: msg });
    }
  });

  app.post('/api/tts', async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        beatId?: unknown;
        text?: unknown;
        voiceName?: unknown;
        style?: unknown;
      };

      const beatId = typeof body.beatId === 'string' ? body.beatId.slice(0, 64) : 'beat';
      const text = typeof body.text === 'string' ? body.text.trim() : '';
      const voiceName =
        typeof body.voiceName === 'string' && ALLOWED_GEMINI_VOICES.has(body.voiceName)
          ? body.voiceName
          : 'Kore';
      const style =
        typeof body.style === 'string' && body.style.trim().length > 0
          ? body.style.trim().slice(0, 300)
          : 'Warm, soft-spoken young Indian woman professor teaching in natural Hinglish with steady pace and gentle modulation.';

      if (!text || text.length > 2500) {
        res.status(400).json({ error: 'Invalid narration text length.' });
        return;
      }

      if (!ttsAi) {
        res.status(503).json({
          error:
            'Gemini Studio Voice requires GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      const hash = crypto
        .createHash('sha256')
        .update(`${voiceName}|${style}|${text}`)
        .digest('hex')
        .slice(0, 20);
      const cacheKey = `${beatId.replace(/[^a-zA-Z0-9_-]/g, '_')}_${hash}`;

      const memHit = memoryCache.get(cacheKey);
      if (memHit) {
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('X-TTS-Cache', 'memory');
        res.send(memHit);
        return;
      }

      const diskPath = path.join(CACHE_DIR, `${cacheKey}.wav`);
      if (fs.existsSync(diskPath)) {
        const diskBuf = fs.readFileSync(diskPath);
        setMemoryCache(cacheKey, diskBuf);
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('X-TTS-Cache', 'disk');
        res.send(diskBuf);
        return;
      }

      const wavBuffer = await synthesizeBeatGemini(text, voiceName, style);
      setMemoryCache(cacheKey, wavBuffer);
      try {
        fs.writeFileSync(diskPath, wavBuffer);
      } catch {
        // Ignore disk cache write errors
      }

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('X-TTS-Cache', 'miss');
      res.send(wavBuffer);
    } catch (error) {
      const rawMessage =
        error instanceof Error ? error.message : 'Unable to generate speech.';
      let cleanMessage = rawMessage;
      try {
        const parsed = JSON.parse(rawMessage) as {
          error?: { message?: string; status?: string; code?: number };
        };
        if (parsed?.error?.message) {
          cleanMessage = parsed.error.message;
        }
      } catch {
        // Keep rawMessage if not JSON
      }

      const isPermissionOrKey =
        rawMessage.includes('PERMISSION_DENIED') ||
        rawMessage.includes('API_KEY_INVALID') ||
        cleanMessage.includes('free tier is not available');
      const status = isPermissionOrKey
        ? 403
        : rawMessage.includes('RESOURCE_EXHAUSTED')
          ? 429
          : 500;

      if (cleanMessage.includes('free tier is not available')) {
        cleanMessage =
          'Gemini Studio Voice requires a billing-enabled API key in Settings > Secrets. Switch to Indian Neural Voice (Ananya) for authentic Hinglish audio right now.';
      }

      res.status(status).json({ error: cleanMessage });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

createApp();
