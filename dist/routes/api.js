"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("./auth");
const router = (0, express_1.Router)();
/**
 * Health check endpoint
 * Public - no authentication required
 */
router.get('/status', (_req, res) => {
    const response = {
        status: 'online',
        timestamp: new Date().toISOString(),
        version: '2.0.0-typescript',
    };
    res.json(response);
});
/**
 * Poll for token by session ID
 * Used by desktop app to retrieve tokens after OAuth flow
 * Public endpoint - desktop app polls this
 */
router.get('/poll/:sessionId', (req, res) => {
    const { sessionId } = req.params;
    // Check if token exists for this session
    const tokenData = auth_1.tokenStore.get(sessionId);
    if (tokenData) {
        // Token found - return and remove from store
        auth_1.tokenStore.delete(sessionId);
        const response = {
            success: true,
            platform: tokenData.platform,
            access_token: tokenData.access_token,
            refresh_token: tokenData.refresh_token,
            expires_in: tokenData.expires_in,
        };
        res.json(response);
    }
    else {
        // Token not ready yet
        const response = {
            success: false,
            message: 'Token not ready yet. Keep polling.',
        };
        res.json(response);
    }
});
/**
 * Get token by session ID (alternative to polling)
 * Requires authentication
 */
router.get('/token/:sessionId', (req, res) => {
    const { sessionId } = req.params;
    const tokenData = auth_1.tokenStore.get(sessionId);
    if (!tokenData) {
        res.status(404).json({ error: 'Token not found' });
        return;
    }
    res.json(tokenData);
});
/**
 * Login endpoint for password protection
 */
router.post('/login', (req, res) => {
    const { password } = req.body;
    const APP_PASSWORD = process.env.APP_PASSWORD || 'ViralPoster2025';
    if (password === APP_PASSWORD) {
        req.session.authenticated = true;
        req.session.save();
        res.json({ success: true });
    }
    else {
        res.status(401).json({ error: 'Invalid password' });
    }
});
exports.default = router;
//# sourceMappingURL=api.js.map