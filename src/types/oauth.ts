// OAuth platform types
export type Platform = 'tiktok' | 'youtube' | 'facebook' | 'instagram';

// Token data stored in session/Redis
export interface TokenData {
    platform: Platform;
    access_token: string;
    refresh_token?: string;
    expires_in?: number;
    user_id?: string;
    timestamp: number;
}

// Session data stored during OAuth flows
export interface SessionData {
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

// OAuth error types
export class OAuthError extends Error {
    constructor(
        message: string,
        public platform?: Platform,
        public code?: string
    ) {
        super(message);
        this.name = 'OAuthError';
    }
}

// API Response types
export interface StatusResponse {
    status: 'online' | 'offline';
    timestamp: string;
    version: string;
}

export interface TokenResponse {
    success: boolean;
    platform?: Platform;
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
    message?: string;
}

export interface ErrorResponse {
    error: string;
    details?: string;
}
