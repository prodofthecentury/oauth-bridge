# TikTok OAuth 2.0 Flow - Technical Documentation

Technical reference for developers working with TikTok OAuth in OAuthBridge.

---

## Overview

TikTok uses **OAuth 2.0 with PKCE (Proof Key for Code Exchange)** for secure authorization. This document explains the implementation in OAuthBridge.

---

## OAuth Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant Desktop as ViralAutoPoster<br/>(Desktop App)
    participant Browser
    participant OAuthBridge as OAuthBridge<br/>(Web App)
    participant TikTok as TikTok OAuth<br/>(TikTok Servers)

    User->>Desktop: Click "Connect TikTok"
    Desktop->>Browser: Open OAuthBridge URL
    Browser->>OAuthBridge: GET /auth/tiktok
    
    Note over OAuthBridge: Generate PKCE challenge
    OAuthBridge->>OAuthBridge: code_verifier = random(128)
    OAuthBridge->>OAuthBridge: code_challenge = SHA256(verifier)
    OAuthBridge->>OAuthBridge: Store verifier in session
    
    OAuthBridge->>TikTok: Redirect to authorize URL<br/>+ client_key<br/>+ scopes<br/>+ code_challenge<br/>+ redirect_uri<br/>+ state
    
    TikTok->>User: Show authorization page
    User->>TikTok: Click "Authorize"
    
    TikTok->>OAuthBridge: Redirect to /callback/tiktok<br/>+ code<br/>+ state
    
    Note over OAuthBridge: Exchange code for token
    OAuthBridge->>TikTok: POST /oauth/token/<br/>+ code<br/>+ code_verifier<br/>+ client_secret
    
    TikTok->>OAuthBridge: Return access_token<br/>+ refresh_token
    
    OAuthBridge->>OAuthBridge: Store tokens with session ID
    OAuthBridge->>Browser: Redirect to dashboard<br/>+ session ID
    
    Browser->>OAuthBridge: GET /dashboard?session=xyz
    OAuthBridge->>Browser: Display dashboard with token
    
    User->>Browser: Click "Copy Token"
    User->>Desktop: Paste token
    Desktop->>Desktop: Save token for API calls
```

---

## Implementation Details

### Step 1: Authorization Request

**Endpoint**: `GET /auth/tiktok`

**Code**: `src/routes/auth.ts:16-46`

```typescript
router.get('/tiktok', (req: Request, res: Response): void => {
    const sessionId = (req.query.session as string) || generateSessionId();
    const clientKey = (req.query.client_key as string) || env.TIKTOK_CLIENT_KEY;
    const clientSecret = (req.query.client_secret as string) || env.TIKTOK_CLIENT_SECRET;

    // Generate PKCE challenge
    const codeVerifier = generateCodeVerifier();
    const codeChallenge = generateCodeChallenge(codeVerifier);

    // Store in session
    req.session.tiktok_verifier = codeVerifier;
    req.session.sessionId = sessionId;
    req.session.clientKey = clientKey;
    req.session.clientSecret = clientSecret;
    req.session.save();

    // Build TikTok authorization URL
    const authUrl = 'https://www.tiktok.com/v2/auth/authorize/' +
        `?client_key=${clientKey}` +
        '&scope=user.info.basic,video.upload,video.list,video.publish' +
        '&response_type=code' +
        `&redirect_uri=${encodeURIComponent(env.TIKTOK_REDIRECT_URI)}` +
        `&state=${sessionId}` +
        `&code_challenge=${codeChallenge}` +
        '&code_challenge_method=S256';

    res.redirect(authUrl);
});
```

**Parameters**:

- `client_key`: Your TikTok app's Client Key
- `scope`: Requested permissions (space or comma-separated)
- `response_type`: Always `code` for authorization code flow
- `redirect_uri`: Where TikTok sends the user after authorization
- `state`: Session identifier for security
- `code_challenge`: SHA256 hash of code_verifier
- `code_challenge_method`: Always `S256` (SHA-256)

**Scopes**:

- `user.info.basic` - Get user profile info
- `video.upload` - Upload videos
- `video.list` - List user's videos
- `video.publish` - Publish videos

---

### Step 2: PKCE Challenge Generation

**Code**: `src/utils/pkce.ts`

```typescript
import crypto from 'crypto';

/**
 * Generate cryptographically secure random verifier
 * Length: 43-128 characters (base64url encoded)
 */
export function generateCodeVerifier(): string {
    return crypto
        .randomBytes(96) // 96 bytes = 128 base64 chars
        .toString('base64url');
}

/**
 * Generate code challenge from verifier
 * Method: S256 (SHA-256)
 */
export function generateCodeChallenge(verifier: string): string {
    return crypto
        .createHash('sha256')
        .update(verifier)
        .digest('base64url');
}

/**
 * Generate session ID for state parameter
 */
export function generateSessionId(): string {
    return crypto.randomBytes(16).toString('hex');
}
```

**PKCE Benefits**:

- Prevents authorization code interception attacks
- No client secret needed on public clients (mobile apps)
- Required by TikTok for all OAuth flows

---

### Step 3: Token Exchange

**Endpoint**: `GET /callback/tiktok`

**Code**: `src/routes/auth.ts:52-95`

```typescript
router.get('/callback/tiktok', async (req: Request, res: Response): Promise<void> => {
    const { code, state } = req.query;

    if (!code) {
        res.redirect('/dashboard?error=no_code');
        return;
    }

    try {
        const clientKey = req.session.clientKey || env.TIKTOK_CLIENT_KEY;
        const clientSecret = req.session.clientSecret || env.TIKTOK_CLIENT_SECRET;

        // Exchange authorization code for access token
        const tokenResponse = await axios.post('https://open.tiktokapis.com/v2/oauth/token/', {
            client_key: clientKey,
            client_secret: clientSecret,
            code: code as string,
            grant_type: 'authorization_code',
            redirect_uri: env.TIKTOK_REDIRECT_URI,
            code_verifier: req.session.tiktok_verifier, // PKCE verifier
        }, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });

        const tokenData = tokenResponse.data;

        // Store token in memory (or Redis in production)
        const sessionId = (state as string) || req.session.sessionId || '';
        tokenStore.set(sessionId, {
            platform: 'tiktok',
            access_token: tokenData.access_token,
            refresh_token: tokenData.refresh_token,
            expires_in: tokenData.expires_in,
            timestamp: Date.now(),
        });

        res.redirect(`/dashboard?session=${sessionId}&platform=tiktok&success=true`);
    } catch (error: any) {
        console.error('TikTok OAuth error:', error.response?.data || error.message);
        res.redirect('/dashboard?error=token_exchange_failed');
    }
});
```

**TikTok Token Endpoint**: `https://open.tiktokapis.com/v2/oauth/token/`

**Request Body** (application/x-www-form-urlencoded):

```
client_key=<YOUR_CLIENT_KEY>
client_secret=<YOUR_CLIENT_SECRET>
code=<AUTHORIZATION_CODE>
grant_type=authorization_code
redirect_uri=<YOUR_REDIRECT_URI>
code_verifier=<PKCE_VERIFIER>
```

**Response**:

```json
{
  "access_token": "act.example12345...",
  "token_type": "Bearer",
  "expires_in": 86400,
  "refresh_token": "rft.example67890...",
  "scope": "user.info.basic,video.upload,video.list,video.publish",
  "open_id": "user_open_id_example"
}
```

---

### Step 4: Token Storage

**In-Memory Storage** (Development):

```typescript
const tokenStore = new Map<string, any>();

tokenStore.set(sessionId, {
    platform: 'tiktok',
    access_token: 'act.example...',
    refresh_token: 'rft.example...',
    expires_in: 86400,
    timestamp: Date.now(),
});
```

**Redis Storage** (Production - Future):

```typescript
await redis.set(`token:${sessionId}`, JSON.stringify({
    platform: 'tiktok',
    access_token: tokenData.access_token,
    refresh_token: tokenData.refresh_token,
    expires_in: tokenData.expires_in,
    timestamp: Date.now(),
}), 'EX', 86400); // Expire in 24 hours
```

---

### Step 5: Desktop App Polling

**Endpoint**: `GET /api/poll/:sessionId`

**Code**: `src/routes/api.ts`

```typescript
router.get('/poll/:sessionId', (req: Request, res: Response) => {
    const { sessionId } = req.params;
    const tokenData = tokenStore.get(sessionId);

    if (!tokenData) {
        res.json({ status: 'pending' });
        return;
    }

    res.json({
        status: 'complete',
        platform: tokenData.platform,
        access_token: tokenData.access_token,
        refresh_token: tokenData.refresh_token,
        expires_in: tokenData.expires_in,
    });

    // Optional: Delete token after retrieval
    // tokenStore.delete(sessionId);
});
```

**Desktop App Usage**:

```cpp
// ViralAutoPoster desktop app
QString sessionId = "xyz123...";
QNetworkRequest request(QUrl(
    "https://oauth-bridge.../api/poll/" + sessionId
));

QNetworkReply *reply = manager->get(request);
connect(reply, &QNetworkReply::finished, [=]() {
    QJsonDocument doc = QJsonDocument::fromJson(reply->readAll());
    QJsonObject obj = doc.object();
    
    if (obj["status"] == "complete") {
        QString accessToken = obj["access_token"].toString();
        // Save token to settings
        saveToken("tiktok", accessToken);
    }
});
```

---

## Token Refresh

**When to Refresh**:

- Access tokens expire after `expires_in` seconds (typically 24 hours for TikTok)
- Check token age before API calls
- Refresh proactively before expiration

**Refresh Request**:

```typescript
const refreshResponse = await axios.post(
    'https://open.tiktokapis.com/v2/oauth/token/',
    {
        client_key: env.TIKTOK_CLIENT_KEY,
        client_secret: env.TIKTOK_CLIENT_SECRET,
        grant_type: 'refresh_token',
        refresh_token: storedRefreshToken,
    },
    {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
    }
);
```

**Response**:

```json
{
  "access_token": "act.new_token...",
  "token_type": "Bearer",
  "expires_in": 86400,
  "refresh_token": "rft.new_refresh...",
  "scope": "user.info.basic,video.upload,video.list,video.publish"
}
```

---

## Error Handling

### Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| `invalid_client` | Wrong Client Key/Secret | Verify credentials in .env |
| `invalid_grant` | Code already used or expired | Request new authorization |
| `redirect_uri_mismatch` | Redirect URI doesn't match | Update TikTok app settings |
| `access_denied` | User denied authorization | User must re-authorize |
| `invalid_scope` | Scope not allowed for app | Check TikTok app scopes config |

### Error Response Example

```json
{
  "error": "invalid_grant",
  "error_description": "The authorization code has expired",
  "log_id": "20231125170000ABC123"
}
```

---

## Security Considerations

### ✅ Implemented

- **PKCE**: Prevents authorization code interception
- **State Parameter**: Prevents CSRF attacks
- **HTTPOnly Cookies**: Session cookies not accessible via JavaScript
- **Helmet**: Security headers (CSP, HSTS, etc.)
- **Rate Limiting**: 10 OAuth attempts per 15 minutes
- **Session Expiry**: 24-hour session timeout

### ⚠️ Recommendations for Production

1. **Use HTTPS**: Always use SSL in production
2. **Redis for Token Storage**: Replace in-memory Map with Redis
3. **Token Encryption**: Encrypt tokens at rest
4. **Audit Logging**: Log all OAuth attempts
5. **IP Whitelisting**: Restrict callback endpoint to TikTok IPs
6. **Scope Validation**: Verify scopes in tokens match requested scopes

---

## Testing

### Local Testing

1. Start OAuthBridge locally:

   ```bash
   npm run dev
   ```

2. Use ngrok for HTTPS tunnel:

   ```bash
   ngrok http 3000
   ```

3. Update TikTok redirect URI to ngrok URL temporarily

### Production Testing

1. Deploy to Vercel
2. Update TikTok app settings with production URL
3. Test complete flow:
   - Authorization
   - Token exchange
   - Desktop app polling

---

## References

- [TikTok OAuth Documentation](https://developers.tiktok.com/doc/oauth-user-access-token-management)
- [PKCE RFC 7636](https://datatracker.ietf.org/doc/html/rfc7636)
- [OAuth 2.0 RFC 6749](https://datatracker.ietf.org/doc/html/rfc6749)

---

**Last Updated**: 2025-11-25  
**TikTok API Version**: v2  
**Author**: ProdOfTheCentury
