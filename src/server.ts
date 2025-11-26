import express, { Request, Response, NextFunction } from 'express';
import session from 'express-session';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import morgan from 'morgan';
import { getEnv } from './types/env';

// Load environment variables
dotenv.config();

const app = express();
const env = getEnv();

// Production-grade security headers
app.use(helmet({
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
    app.use(morgan('combined'));
} else {
    app.use(morgan('dev'));
}

// Rate limiting - production grade
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
});

// Apply rate limiting to all routes
app.use(limiter);

// Stricter rate limit for OAuth endpoints
const oauthLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10, // 10 OAuth attempts per 15 minutes
    message: 'Too many OAuth attempts, please try again later.',
});

app.use('/auth', oauthLimiter);

// CORS configuration
app.use(cors({
    origin: env.NODE_ENV === 'production'
        ? ['https://oauth-bridge.vercel.app']
        : ['http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files
app.use(express.static(path.join(__dirname, '../public')));

// Session configuration
app.use(session({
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
import authRoutes from './routes/auth';
import apiRoutes from './routes/api';
import pageRoutes from './routes/pages';

// Mount routes
app.use('/auth', authRoutes);
app.use('/callback', authRoutes);
app.use('/api', apiRoutes);
app.use('/', pageRoutes);

// 404 handler
app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: 'Not found' });
});

// Error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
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

export default app;
