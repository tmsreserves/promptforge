import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeApp, getApps } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const configPath = path.join(__dirname, 'firebase-applet-config.json');
const firebaseConfig = fs.existsSync(configPath)
  ? JSON.parse(fs.readFileSync(configPath, 'utf8'))
  : {
      projectId: process.env.FIREBASE_PROJECT_ID || process.env.GOOGLE_CLOUD_PROJECT,
      firestoreDatabaseId: process.env.FIRESTORE_DATABASE_ID || 'promptforge-db',
    };

const adminApp = getApps().length
  ? getApps()[0]
  : initializeApp({ projectId: firebaseConfig.projectId });

const db = getFirestore(adminApp, firebaseConfig.firestoreDatabaseId);

const app = express();
app.set('trust proxy', true);
app.use(express.json({ limit: '32kb' }));

const ALLOWED_CATEGORIES = new Set(['love', 'suggestion', 'bug', 'missing_template']);
const ALLOWED_STUDIOS = new Set(['guided', 'media', 'ui', 'engineering', 'templates', 'sme']);
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Lightweight per-IP rate limiter (max 10 feedback submissions per 10 minutes)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 10;
const rateBuckets = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX;
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/feedback', async (req, res) => {
  const ip = req.ip || 'unknown';
  if (isRateLimited(ip)) {
    return res.status(429).json({
      error: 'Too many submissions in a short time. Please wait a few minutes and try again.',
    });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const category = typeof body.category === 'string' ? body.category.trim() : '';
  const rating = Number(body.rating);
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const studio = typeof body.studio === 'string' ? body.studio.trim() : 'guided';
  const contactEmail =
    typeof body.contactEmail === 'string' ? body.contactEmail.trim() : '';

  if (!ALLOWED_CATEGORIES.has(category)) {
    return res.status(400).json({ error: 'Please choose a valid feedback category.' });
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Please select a rating between 1 and 5.' });
  }
  if (message.length < 5 || message.length > 2000) {
    return res.status(400).json({
      error: 'Feedback message must be between 5 and 2,000 characters.',
    });
  }
  if (!ALLOWED_STUDIOS.has(studio)) {
    return res.status(400).json({ error: 'Invalid studio context.' });
  }
  if (contactEmail && (contactEmail.length > 160 || !EMAIL_PATTERN.test(contactEmail))) {
    return res.status(400).json({ error: 'Please enter a valid email address or leave it blank.' });
  }

  const record = {
    category,
    rating,
    message,
    studio,
    contactEmail: contactEmail || null,
    userAgent: String(req.get('user-agent') || '').slice(0, 240),
    createdAt: FieldValue.serverTimestamp(),
  };

  try {
    const docRef = await db.collection('feedback').add(record);
    return res.status(201).json({ ok: true, id: docRef.id });
  } catch (err) {
    console.error('Failed to persist feedback submission:', err);
    return res.status(500).json({
      error: 'We could not save your feedback right now. Please try again in a moment.',
    });
  }
});

const distDir = path.join(__dirname, 'dist');
app.use(
  express.static(distDir, {
    index: 'index.html',
    maxAge: '1h',
  })
);

app.use((req, res) => {
  if (req.method === 'GET' && !req.path.startsWith('/api/')) {
    return res.sendFile(path.join(distDir, 'index.html'));
  }
  return res.status(404).json({ error: 'Not found' });
});

const port = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.listen(port, host, () => {
  console.log(`PromptForge server running at http://localhost:${port}`);
});
