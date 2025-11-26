export type Platform = 'tiktok' | 'youtube' | 'facebook' | 'instagram';
export interface TokenData {
    platform: Platform;
    access_token: string;
    refresh_token?: string;
    expires_in?: number;
    user_id?: string;
    timestamp: number;
}
export interface SessionData {
    authenticated?: boolean;
    sessionId?: string;
    tiktok_verifier?: string;
    clientKey?: string;
    clientSecret?: string;
    clientId?: string;
    igClientId?: string;
    igClientSecret?: string;
    fbClientId?: string;
    fbClientSecret?: string;
}
export declare class OAuthError extends Error {
    platform?: Platform | undefined;
    code?: string | undefined;
    constructor(message: string, platform?: Platform | undefined, code?: string | undefined);
}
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
//# sourceMappingURL=oauth.d.ts.map