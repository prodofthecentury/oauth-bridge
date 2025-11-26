"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = requireAuth;
const express_1 = require("express");
const path_1 = __importDefault(require("path"));
const router = (0, express_1.Router)();
/**
 * Authentication middleware
 * Checks if user is authenticated via session
 */
function requireAuth(req, res, next) {
    // Allow OAuth callbacks to bypass auth
    if (req.path.startsWith('/callback/') || req.path.startsWith('/auth/')) {
        next();
        return;
    }
    // Check if user is authenticated
    if (req.session.authenticated) {
        next();
        return;
    }
    // Redirect to login
    res.redirect('/login');
}
/**
 * Public routes (no authentication)
 */
router.get('/privacy', (_req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../../public/privacy.html'));
});
router.get('/terms', (_req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../../public/terms.html'));
});
router.get('/login', (req, res) => {
    if (req.session.authenticated) {
        res.redirect('/');
        return;
    }
    res.sendFile(path_1.default.join(__dirname, '../../public/login.html'));
});
/**
 * Protected routes (require authentication)
 */
router.get('/', requireAuth, (_req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../../public/index.html'));
});
router.get('/dashboard', requireAuth, (_req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../../public/dashboard.html'));
});
/**
 * Logout
 */
router.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
});
exports.default = router;
//# sourceMappingURL=pages.js.map