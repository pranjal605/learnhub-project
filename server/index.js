import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import aiRoutes from './routes/ai.js';
import executeRoutes from './routes/execute.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

const normalizeOrigin = (url) => (url ? url.trim().replace(/\/+$/, '') : '');

// Allow requests from the deployed Vercel frontend and local dev
const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:3000',
    'https://learnhub-project-eight.vercel.app',
    normalizeOrigin(process.env.FRONTEND_URL),
].filter(Boolean);

const corsOptions = {
    origin: (origin, callback) => {
        // Allow requests with no origin (e.g. curl, Postman)
        if (!origin) return callback(null, true);

        const normalized = normalizeOrigin(origin);
        const isLocalhost =
            normalized.startsWith('http://localhost:') ||
            normalized.startsWith('http://127.0.0.1:');
        const isVercel = /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(normalized);

        if (allowedOrigins.includes(normalized) || isLocalhost || isVercel) {
            return callback(null, true);
        }
        callback(new Error(`CORS policy: Origin ${origin} not allowed`));
    },
    credentials: true,
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

app.use(express.json());

// Routes
app.use('/api/career', aiRoutes);
app.use('/api/execute', executeRoutes);

// Health Check (also used as keep-alive ping)
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

app.listen(PORT, () => {
    console.log(`🚀 LearnHub Backend running on port ${PORT}`);
});
