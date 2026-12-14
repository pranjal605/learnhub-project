import express from 'express';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import axios from 'axios';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const router = express.Router();
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }
});

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const DEFAULT_GROQ_MODEL = 'openai/gpt-oss-120b';
const MAX_RESUME_CHARS = 12000;

/**
 * Generates a personalized career roadmap JSON payload from resume text via Groq.
 */
async function generateRoadmapWithGroq({ role, resumeText, apiKey, model }) {
    const truncatedResume = resumeText.trim().slice(0, MAX_RESUME_CHARS);

    const response = await axios.post(
        GROQ_API_URL,
        {
            model,
            temperature: 0.4,
            response_format: { type: 'json_object' },
            messages: [
                {
                    role: 'system',
                    content:
                        'You are an expert technical career counselor. Analyze the candidate resume and return ONLY valid JSON with keys "role" (string), "roadmap" (array of exactly 6 concise, actionable learning steps tailored to the candidate gaps), and "missingSkills" (array of 3 to 6 specific missing skills).'
                },
                {
                    role: 'user',
                    content: `Target Role: ${role}\n\nResume Text:\n${truncatedResume}\n\nReturn strictly this JSON schema:\n{\n  "role": "${role}",\n  "roadmap": ["Step 1...", "Step 2...", "Step 3...", "Step 4...", "Step 5...", "Step 6..."],\n  "missingSkills": ["Skill 1", "Skill 2", "Skill 3"]\n}`
                }
            ]
        },
        {
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            timeout: 30000
        }
    );

    const content = response.data?.choices?.[0]?.message?.content;
    if (!content) {
        throw new Error('Groq returned an empty response.');
    }

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
        throw new Error('Failed to parse valid JSON from Groq response.');
    }

    const parsed = JSON.parse(jsonMatch[0]);
    if (!Array.isArray(parsed.roadmap) || !Array.isArray(parsed.missingSkills)) {
        throw new Error('Groq response JSON is missing required roadmap or missingSkills arrays.');
    }

    return {
        role: typeof parsed.role === 'string' && parsed.role.trim() ? parsed.role.trim() : role,
        roadmap: parsed.roadmap.map((step) => String(step)),
        missingSkills: parsed.missingSkills.map((skill) => String(skill)),
        model
    };
}

router.post('/roadmap', upload.single('resume'), async (req, res) => {
    try {
        const { role } = req.body;
        const file = req.file;

        if (!role || !file) {
            return res.status(400).json({ error: 'Missing role or resume file' });
        }

        const isPdf =
            file.mimetype === 'application/pdf' ||
            file.originalname?.toLowerCase().endsWith('.pdf');
        if (!isPdf) {
            return res.status(400).json({
                error: 'Unsupported resume format',
                details: 'Please upload a PDF resume (.pdf).'
            });
        }

        const groqApiKey = process.env.GROQ_API_KEY;
        const isPlaceholderKey = !groqApiKey || groqApiKey === 'YOUR_GROQ_API_KEY_HERE';
        if (isPlaceholderKey) {
            throw new Error(
                'GROQ_API_KEY is missing or invalid. Please set a valid Groq API key in server/.env.'
            );
        }

        const data = await pdfParse(new Uint8Array(file.buffer));
        const resumeText = data.text?.trim() || '';
        if (!resumeText) {
            return res.status(400).json({
                error: 'Empty resume text',
                details: 'Could not extract readable text from this PDF. Please upload a text-based PDF resume.'
            });
        }

        const groqModel = process.env.GROQ_MODEL || DEFAULT_GROQ_MODEL;
        console.log(`Generating roadmap for "${role}" using Groq (${groqModel})...`);

        const analysisResult = await generateRoadmapWithGroq({
            role,
            resumeText,
            apiKey: groqApiKey,
            model: groqModel
        });

        console.log('Groq roadmap generated successfully.');
        res.json(analysisResult);
    } catch (error) {
        const status = error.response?.status || 500;
        const providerError = error.response?.data?.error?.message || error.message;
        console.error('--- Groq AI Processing Error ---');
        console.error('Message:', providerError);

        let clientMessage = providerError;
        if (status === 401) {
            clientMessage = 'Invalid GROQ_API_KEY. Please check your Groq API key in server/.env.';
        } else if (status === 429) {
            clientMessage = 'Groq API rate limit reached. Please wait a moment and try again.';
        }

        res.status(status >= 400 && status < 600 ? status : 500).json({
            error: 'Failed to process AI request',
            details: clientMessage
        });
    }
});

export default router;
