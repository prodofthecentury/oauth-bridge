import { Router, Request, Response, NextFunction } from 'express';
import path from 'path';

const router = Router();

/**
 * Authentication middleware
 * Checks if user is authenticated via session
 */
function requireAuth(req: Request, res: Response, next: NextFunction): void {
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
router.get('/privacy', (_req: Request, res: Response): void => {
    res.sendFile(path.join(__dirname, '../../public/privacy.html'));
});

router.get('/terms', (_req: Request, res: Response): void => {
    res.sendFile(path.join(__dirname, '../../public/terms.html'));
});

router.get('/login', (req: Request, res: Response): void => {
    if (req.session.authenticated) {
        res.redirect('/');
        return;
    }
    res.sendFile(path.join(__dirname, '../../public/login.html'));
});

/**
 * Protected routes (require authentication)
 */
router.get('/', requireAuth, (_req: Request, res: Response): void => {
    res.sendFile(path.join(__dirname, '../../public/index.html'));
});

router.get('/dashboard', requireAuth, (_req: Request, res: Response): void => {
    res.sendFile(path.join(__dirname, '../../public/dashboard.html'));
});

/**
 * Logout
 */
router.get('/logout', (req: Request, res: Response): void => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
});

export default router;
export { requireAuth };
