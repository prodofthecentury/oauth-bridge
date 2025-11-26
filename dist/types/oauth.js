"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OAuthError = void 0;
// OAuth error types
class OAuthError extends Error {
    platform;
    code;
    constructor(message, platform, code) {
        super(message);
        this.platform = platform;
        this.code = code;
        this.name = 'OAuthError';
    }
}
exports.OAuthError = OAuthError;
//# sourceMappingURL=oauth.js.map