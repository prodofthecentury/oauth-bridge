"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const express_session_1 = __importDefault(require("express-session"));
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const morgan_1 = __importDefault(require("morgan"));
const env_1 = require("./types/env");
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
const env = (0, env_1.getEnv)();
// Production-grade security headers
app.use((0, helmet_1.default)({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            scriptSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "https:"],
        },
    },
    hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true
    }
}));
// Request logging (production)
if (env.NODE_ENV === 'production') {
    app.use((0, morgan_1.default)('combined'));
}
else {
    app.use((0, morgan_1.default)('dev'));
}
// Rate limiting - production grade
const limiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
});
// Apply rate limiting to all routes
app.use(limiter);
// Stricter rate limit for OAuth endpoints
const oauthLimiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 10, // 10 OAuth attempts per 15 minutes
    message: 'Too many OAuth attempts, please try again later.',
});
app.use('/auth', oauthLimiter);
// CORS configuration
app.use((0, cors_1.default)({
    origin: env.NODE_ENV === 'production'
        ? ['https://oauth-bridge.vercel.app']
        : ['http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true
}));
// Body parsing middleware
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
// Static files
app.use(express_1.default.static(path_1.default.join(__dirname, '../public')));
// Session configuration
app.use((0, express_session_1.default)({
    secret: env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: env.NODE_ENV === 'production',
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
        sameSite: 'lax'
    },
    name: 'oauth.sid' // Custom session name (security)
}));
// Import routes
const auth_1 = __importDefault(require("./routes/auth"));
const api_1 = __importDefault(require("./routes/api"));
const pages_1 = __importDefault(require("./routes/pages"));
// Mount routes
app.use('/auth', auth_1.default);
app.use('/callback', auth_1.default);
app.use('/api', api_1.default);
app.use('/', pages_1.default);
// 404 handler
app.use((_req, res) => {
    res.status(404).json({ error: 'Not found' });
});
// Error handler
app.use((err, _req, res, _next) => {
    console.error('Server error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: env.NODE_ENV === 'development' ? err.message : undefined
    });
});
// Server startup
const PORT = env.PORT || 3000;
app.listen(PORT, () => {
    console.log('');
    console.log('════════════════════════════════════════════');
    console.log('  OAuth Bridge v2.0 (TypeScript + Security)  ');
    console.log('════════════════════════════════════════════');
    console.log('');
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 Environment: ${env.NODE_ENV}`);
    console.log('');
    console.log('🔐 Security:');
    console.log('   ✅ Helmet security headers');
    console.log('   ✅ Rate limiting (100 req/15min)');
    console.log('   ✅ OAuth rate limit (10 req/15min)');
    console.log('   ✅ Session security enabled');
    console.log('');
    console.log('📋 Public Pages:');
    console.log(`   - Dashboard: http://localhost:${PORT}/dashboard`);
    console.log(`   - Privacy: http://localhost:${PORT}/privacy`);
    console.log(`   - Terms: http://localhost:${PORT}/terms`);
    console.log('');
    console.log('🔑 OAuth Endpoints:');
    console.log(`   - TikTok: http://localhost:${PORT}/auth/tiktok`);
    console.log(`   - YouTube: http://localhost:${PORT}/auth/youtube`);
    console.log(`   - Instagram: http://localhost:${PORT}/auth/instagram`);
    console.log(`   - Facebook: http://localhost:${PORT}/auth/facebook`);
    console.log('');
    console.log('🔌 API Endpoints:');
    console.log(`   - Status: http://localhost:${PORT}/api/status`);
    console.log(`   - Poll: http://localhost:${PORT}/api/poll/:sessionId`);
    console.log('');
    console.log('════════════════════════════════════════════');
    console.log('');
});
exports.default = app;
//# sourceMappingURL=server.js.map