export interface Environment {
    PORT: number;
    NODE_ENV: 'development' | 'production' | 'test';
    TIKTOK_CLIENT_KEY: string;
    TIKTOK_CLIENT_SECRET: string;
    TIKTOK_REDIRECT_URI: string;
    YOUTUBE_CLIENT_ID: string;
    YOUTUBE_CLIENT_SECRET: string;
    YOUTUBE_REDIRECT_URI: string;
    FACEBOOK_APP_ID: string;
    FACEBOOK_APP_SECRET: string;
    FACEBOOK_REDIRECT_URI: string;
    INSTAGRAM_APP_ID: string;
    INSTAGRAM_APP_SECRET: string;
    INSTAGRAM_REDIRECT_URI: string;
    SESSION_SECRET: string;
    APP_PASSWORD: string;
    ENCRYPTION_KEY?: string;
    UPSTASH_REDIS_REST_URL?: string;
    UPSTASH_REDIS_REST_TOKEN?: string;
}
export declare function getEnv(): Environment;
//# sourceMappingURL=env.d.ts.map