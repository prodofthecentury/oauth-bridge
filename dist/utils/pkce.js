"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCodeVerifier = generateCodeVerifier;
exports.generateCodeChallenge = generateCodeChallenge;
exports.generateSessionId = generateSessionId;
const crypto_1 = __importDefault(require("crypto"));
/**
 * Generate PKCE code verifier for TikTok OAuth
 */
function generateCodeVerifier() {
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
function generateCodeChallenge(verifier) {
    return crypto_1.default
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
function generateSessionId() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}
//# sourceMappingURL=pkce.js.map