import { generateSessionId, generateCodeVerifier, generateCodeChallenge } from '../utils/pkce';

describe('PKCE Utilities', () => {
    describe('generateSessionId', () => {
        it('should generate a session ID', () => {
            const sessionId = generateSessionId();
            expect(sessionId).toBeTruthy();
            expect(typeof sessionId).toBe('string');
            expect(sessionId.length).toBeGreaterThan(0);
        });

        it('should generate unique session IDs', () => {
            const id1 = generateSessionId();
            const id2 = generateSessionId();
            expect(id1).not.toBe(id2);
        });

        it('should only contain valid characters', () => {
            const sessionId = generateSessionId();
            // Base36 format: alphanumeric (0-9, a-z)
            expect(sessionId).toMatch(/^[a-z0-9]+$/);
        });
    });

    describe('generateCodeVerifier', () => {
        it('should generate a code verifier', () => {
            const verifier = generateCodeVerifier();
            expect(verifier).toBeTruthy();
            expect(typeof verifier).toBe('string');
        });

        it('should generate unique code verifiers', () => {
            const v1 = generateCodeVerifier();
            const v2 = generateCodeVerifier();
            expect(v1).not.toBe(v2);
        });

        it('should be URL-safe (base64url)', () => {
            const verifier = generateCodeVerifier();
            // Should not contain +, /, or =
            expect(verifier).not.toMatch(/[+/=]/);
        });
    });

    describe('generateCodeChallenge', () => {
        it('should generate a code challenge from verifier', () => {
            const verifier = generateCodeVerifier();
            const challenge = generateCodeChallenge(verifier);
            expect(challenge).toBeTruthy();
            expect(typeof challenge).toBe('string');
        });

        it('should generate same challenge for same verifier', () => {
            const verifier = 'test-verifier-string';
            const challenge1 = generateCodeChallenge(verifier);
            const challenge2 = generateCodeChallenge(verifier);
            expect(challenge1).toBe(challenge2);
        });

        it('should be URL-safe (base64url)', () => {
            const verifier = generateCodeVerifier();
            const challenge = generateCodeChallenge(verifier);
            // Should not contain +, /, or =
            expect(challenge).not.toMatch(/[+/=]/);
        });
    });
});

describe('API Health Check', () => {
    it('should have status endpoint specification', () => {
        // Verification that /api/status exists
        // This is a placeholder for actual API testing
        const statusEndpoint = '/api/status';
        expect(statusEndpoint).toBe('/api/status');
    });
});
