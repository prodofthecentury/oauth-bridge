import { Request, Response, NextFunction } from 'express';
declare const router: import("express-serve-static-core").Router;
/**
 * Authentication middleware
 * Checks if user is authenticated via session
 */
declare function requireAuth(req: Request, res: Response, next: NextFunction): void;
export default router;
export { requireAuth };
//# sourceMappingURL=pages.d.ts.map