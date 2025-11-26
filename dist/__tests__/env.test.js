"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const env_1 = require("../types/env");
describe('Environment Configuration', () => {
    describe('getEnv', () => {
        const originalEnv = process.env;
        beforeEach(() => {
            // Reset env variables
            jest.resetModules();
            process.env = { ...originalEnv };
        });
        afterAll(() => {
            process.env = originalEnv;
        });
        it('should parse PORT as number', () => {
            process.env.PORT = '4000';
            const env = (0, env_1.getEnv)();
            expect(env.PORT).toBe(4000);
            expect(typeof env.PORT).toBe('number');
        });
        it('should default PORT to 3000', () => {
            delete process.env.PORT;
            const env = (0, env_1.getEnv)();
            expect(env.PORT).toBe(3000);
        });
        it('should handle NODE_ENV correctly', () => {
            process.env.NODE_ENV = 'production';
            const env = (0, env_1.getEnv)();
            expect(env.NODE_ENV).toBe('production');
        });
        it('should default NODE_ENV to development', () => {
            delete process.env.NODE_ENV;
            const env = (0, env_1.getEnv)();
            expect(env.NODE_ENV).toBe('development');
        });
        it('should have all required OAuth keys', () => {
            const env = (0, env_1.getEnv)();
            expect(env).toHaveProperty('TIKTOK_CLIENT_KEY');
            expect(env).toHaveProperty('TIKTOK_CLIENT_SECRET');
            expect(env).toHaveProperty('YOUTUBE_CLIENT_ID');
            expect(env).toHaveProperty('FACEBOOK_APP_ID');
            expect(env).toHaveProperty('INSTAGRAM_APP_ID');
        });
        it('should provide fallback credentials from Facebook to Instagram', () => {
            process.env.FACEBOOK_APP_ID = 'fb_app_123';
            process.env.FACEBOOK_APP_SECRET = 'fb_secret_456';
            delete process.env.INSTAGRAM_APP_ID;
            delete process.env.INSTAGRAM_APP_SECRET;
            const env = (0, env_1.getEnv)();
            expect(env.INSTAGRAM_APP_ID).toBe('fb_app_123');
            expect(env.INSTAGRAM_APP_SECRET).toBe('fb_secret_456');
        });
        it('should have security configuration', () => {
            const env = (0, env_1.getEnv)();
            expect(env).toHaveProperty('SESSION_SECRET');
            expect(env).toHaveProperty('APP_PASSWORD');
        });
    });
});
//# sourceMappingURL=env.test.js.map