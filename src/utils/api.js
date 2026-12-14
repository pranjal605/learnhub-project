const LIVE_RENDER_BACKEND_URL = 'https://learnhub-project-uhqy.onrender.com';
const DEPRECATED_RAILWAY_HOST = 'learnhub-backend-production-6be3.up.railway.app';

/**
 * Returns the base URL for API requests.
 * In development, uses VITE_API_URL (ignoring deprecated Railway URLs) or localhost:5000.
 * In production (Vercel/Render), routes to the live Render backend unless overridden.
 */
export const getApiUrl = () => {
    const envUrl = import.meta.env?.VITE_API_URL?.trim().replace(/\/+$/, '');
    if (envUrl && !envUrl.includes(DEPRECATED_RAILWAY_HOST)) {
        return envUrl;
    }

    const hostname = window.location.hostname;
    if (hostname.includes('render.com') || hostname.includes('vercel.app')) {
        return LIVE_RENDER_BACKEND_URL;
    }

    return 'http://localhost:5000';
};
