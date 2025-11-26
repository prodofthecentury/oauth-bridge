import 'express-session';

declare module 'express-session' {
    interface SessionData {
        authenticated?: boolean;
        sessionId?: string;

        // TikTok OAuth state
        tiktok_verifier?: string;
        clientKey?: string;
        clientSecret?: string;

        // YouTube OAuth state
        clientId?: string;

        // Instagram OAuth state
        igClientId?: string;
        igClientSecret?: string;

        // Facebook OAuth state
        fbClientId?: string;
        fbClientSecret?: string;
    }
}

export { };
