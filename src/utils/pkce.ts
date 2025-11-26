import crypto from 'crypto';

/**
 * Generate PKCE code verifier for TikTok OAuth
 */
export function generateCodeVerifier(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
    let verifier = '';
    for (let i = 0; i < 128; i++) {
        verifier += chars[Math.floor(Math.random() * chars.length)];
    }
    return verifier;
}

/**
 * Generate PKCE code challenge from verifier
 */
export function generateCodeChallenge(verifier: string): string {
    return crypto
        .createHash('sha256')
        .update(verifier)
        .digest('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=/g, '');
}

/**
 * Generate session ID
 */
export function generateSessionId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}
