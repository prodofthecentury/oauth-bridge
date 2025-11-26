"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEnv = getEnv;
// Validate and parse environment variables
function getEnv() {
    const env = {
        PORT: parseInt(process.env.PORT || '3000', 10),
        NODE_ENV: (process.env.NODE_ENV || 'development'),
        TIKTOK_CLIENT_KEY: process.env.TIKTOK_CLIENT_KEY || '',
        TIKTOK_CLIENT_SECRET: process.env.TIKTOK_CLIENT_SECRET || '',
        TIKTOK_REDIRECT_URI: process.env.TIKTOK_REDIRECT_URI || '',
        YOUTUBE_CLIENT_ID: process.env.YOUTUBE_CLIENT_ID || '',
        YOUTUBE_CLIENT_SECRET: process.env.YOUTUBE_CLIENT_SECRET || '',
        YOUTUBE_REDIRECT_URI: process.env.YOUTUBE_REDIRECT_URI || '',
        FACEBOOK_APP_ID: process.env.FACEBOOK_APP_ID || '',
        FACEBOOK_APP_SECRET: process.env.FACEBOOK_APP_SECRET || '',
        FACEBOOK_REDIRECT_URI: process.env.FACEBOOK_REDIRECT_URI || '',
        INSTAGRAM_APP_ID: process.env.INSTAGRAM_APP_ID || process.env.FACEBOOK_APP_ID || '',
        INSTAGRAM_APP_SECRET: process.env.INSTAGRAM_APP_SECRET || process.env.FACEBOOK_APP_SECRET || '',
        INSTAGRAM_REDIRECT_URI: process.env.INSTAGRAM_REDIRECT_URI || '',
        SESSION_SECRET: process.env.SESSION_SECRET || 'dev-secret-change-in-production',
        APP_PASSWORD: process.env.APP_PASSWORD || 'ViralPoster2025',
        ENCRYPTION_KEY: process.env.ENCRYPTION_KEY,
        UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL,
        UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN,
    };
    return env;
}
//# sourceMappingURL=env.js.map