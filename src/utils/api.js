/**
 * Returns the base URL for API requests.
 * In development, use VITE_API_URL env variable if set, otherwise fallback to localhost.
 * In production (Vercel/Render), env variable will be supplied.
 */
export const getApiUrl = () => {
    // Prefer explicit env var, otherwise infer from hostname.
    if (import.meta.env && import.meta.env.VITE_API_URL) {
        return import.meta.env.VITE_API_URL;
    }
    // If running on a known production host, use its API endpoint.
    const hostname = window.location.hostname;
    if (hostname.includes('render.com') || hostname.includes('vercel.app')) {
        // Example production backend URL (adjust if different)
        return 'https://learnhub-backend-production-6be3.up.railway.app';
    }
    // Default to localhost for local dev
    return 'http://localhost:5000';
};
