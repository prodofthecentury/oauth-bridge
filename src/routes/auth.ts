import { Router, Request, Response } from 'express';
import { generateSessionId, generateCodeVerifier, generateCodeChallenge } from '../utils/pkce';
import { getEnv } from '../types/env';
import axios from 'axios';

const router = Router();
const env = getEnv();

// In-memory token storage (will be replaced with Redis in Phase 3)
const tokenStore = new Map<string, any>();

/**
 * TikTok OAuth - Step 1: Initiate authorization
 * Generates PKCE challenge and redirects to TikTok
 */
router.get('/tiktok', (req: Request, res: Response): void => {
    const sessionId = (req.query.session as string) || generateSessionId();
    const clientKey = (req.query.client_key as string) || env.TIKTOK_CLIENT_KEY;
    const clientSecret = (req.query.client_secret as string) || env.TIKTOK_CLIENT_SECRET;

    if (!clientKey || !clientSecret) {
        res.status(400).send('Missing Client Key or Secret');
        return;
    }

    const codeVerifier = generateCodeVerifier();
    const codeChallenge = generateCodeChallenge(codeVerifier);

    // Store in session
    req.session.tiktok_verifier = codeVerifier;
    req.session.sessionId = sessionId;
    req.session.clientKey = clientKey;
    req.session.clientSecret = clientSecret;
    req.session.save();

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

/**
 * TikTok OAuth - Step 2: Handle callback
 * Exchanges authorization code for access token
 */
router.get('/callback/tiktok', async (req: Request, res: Response): Promise<void> => {
    const { code, state } = req.query;

    if (!code) {
        res.redirect('/dashboard?error=no_code');
        return;
    }

    try {
        const clientKey = req.session.clientKey || env.TIKTOK_CLIENT_KEY;
        const clientSecret = req.session.clientSecret || env.TIKTOK_CLIENT_SECRET;

        // Exchange code for token
        const tokenResponse = await axios.post('https://open.tiktokapis.com/v2/oauth/token/', {
            client_key: clientKey,
            client_secret: clientSecret,
            code: code as string,
            grant_type: 'authorization_code',
            redirect_uri: env.TIKTOK_REDIRECT_URI,
            code_verifier: req.session.tiktok_verifier,
        }, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });

        const tokenData = tokenResponse.data;

        // Store token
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

/**
 * YouTube OAuth - Step 1: Initiate authorization
 */
router.get('/youtube', (req: Request, res: Response): void => {
    const sessionId = (req.query.session as string) || generateSessionId();
    const clientId = (req.query.client_id as string) || env.YOUTUBE_CLIENT_ID;
    const clientSecret = (req.query.client_secret as string) || env.YOUTUBE_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
        res.status(400).send('Missing Client ID or Secret');
        return;
    }

    req.session.sessionId = sessionId;
    req.session.clientId = clientId;
    req.session.clientSecret = clientSecret;
    req.session.save();

    const authUrl = 'https://accounts.google.com/o/oauth2/v2/auth' +
        `?client_id=${clientId}` +
        '&scope=https://www.googleapis.com/auth/youtube.upload' +
        '&response_type=code' +
        '&access_type=offline' +
        `&redirect_uri=${encodeURIComponent(env.YOUTUBE_REDIRECT_URI)}` +
        `&state=${sessionId}`;

    res.redirect(authUrl);
});

/**
 * YouTube OAuth - Step 2: Handle callback
 */
router.get('/callback/youtube', async (req: Request, res: Response): Promise<void> => {
    const { code, state } = req.query;

    if (!code) {
        res.redirect('/dashboard?error=no_code');
        return;
    }

    try {
        const clientId = req.session.clientId || env.YOUTUBE_CLIENT_ID;
        const clientSecret = req.session.clientSecret || env.YOUTUBE_CLIENT_SECRET;

        const tokenResponse = await axios.post('https://oauth2.googleapis.com/token', {
            client_id: clientId,
            client_secret: clientSecret,
            code: code as string,
            grant_type: 'authorization_code',
            redirect_uri: env.YOUTUBE_REDIRECT_URI,
        });

        const tokenData = tokenResponse.data;

        tokenStore.set(state as string, {
            platform: 'youtube',
            access_token: tokenData.access_token,
            refresh_token: tokenData.refresh_token,
            expires_in: tokenData.expires_in,
            timestamp: Date.now(),
        });

        res.redirect(`/dashboard?session=${state}&platform=youtube&success=true`);
    } catch (error: any) {
        console.error('YouTube OAuth error:', error.response?.data || error.message);
        res.redirect('/dashboard?error=token_exchange_failed');
    }
});

/**
 * Instagram OAuth - Step 1: Initiate authorization
 * NOTE: Fixed routing - was incorrectly pointing to Facebook
 */
router.get('/instagram', (req: Request, res: Response): void => {
    const sessionId = (req.query.session as string) || generateSessionId();
    const clientId = (req.query.client_id as string) || env.INSTAGRAM_APP_ID;
    const clientSecret = (req.query.client_secret as string) || env.INSTAGRAM_APP_SECRET;

    if (!clientId || !clientSecret) {
        res.status(400).send('Missing App ID or Secret');
        return;
    }

    req.session.sessionId = sessionId;
    req.session.igClientId = clientId;
    req.session.igClientSecret = clientSecret;
    req.session.save();

    const authUrl = 'https://www.instagram.com/oauth/authorize' +
        `?client_id=${clientId}` +
        `&redirect_uri=${encodeURIComponent(env.INSTAGRAM_REDIRECT_URI)}` +
        '&scope=instagram_basic,instagram_content_publish,instagram_manage_comments,instagram_manage_insights' +
        '&response_type=code' +
        `&state=${sessionId}`;

    res.redirect(authUrl);
});

/**
 * Instagram OAuth - Step 2: Handle callback
 */
router.get('/callback/instagram', async (req: Request, res: Response): Promise<void> => {
    const { code, state } = req.query;

    if (!code) {
        res.redirect('/dashboard?error=no_code');
        return;
    }

    try {
        const clientId = req.session.igClientId || env.INSTAGRAM_APP_ID;
        const clientSecret = req.session.igClientSecret || env.INSTAGRAM_APP_SECRET;

        const formData = new URLSearchParams();
        formData.append('client_id', clientId);
        formData.append('client_secret', clientSecret);
        formData.append('grant_type', 'authorization_code');
        formData.append('redirect_uri', env.INSTAGRAM_REDIRECT_URI);
        formData.append('code', code as string);

        const tokenResponse = await axios.post('https://api.instagram.com/oauth/access_token', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });

        const tokenData = tokenResponse.data;

        tokenStore.set(state as string, {
            platform: 'instagram',
            access_token: tokenData.access_token,
            user_id: tokenData.user_id,
            timestamp: Date.now(),
        });

        res.redirect(`/dashboard?session=${state}&platform=instagram&success=true`);
    } catch (error: any) {
        console.error('Instagram OAuth error:', error.response?.data || error.message);
        res.redirect('/dashboard?error=token_exchange_failed');
    }
});

/**
 * Facebook OAuth - Step 1: Initiate authorization
 */
router.get('/facebook', (req: Request, res: Response): void => {
    const sessionId = (req.query.session as string) || generateSessionId();
    const clientId = (req.query.client_id as string) || env.FACEBOOK_APP_ID;
    const clientSecret = (req.query.client_secret as string) || env.FACEBOOK_APP_SECRET;

    if (!clientId || !clientSecret) {
        res.status(400).send('Missing App ID or Secret');
        return;
    }

    req.session.sessionId = sessionId;
    req.session.fbClientId = clientId;
    req.session.fbClientSecret = clientSecret;
    req.session.save();

    const authUrl = 'https://www.facebook.com/v19.0/dialog/oauth' +
        `?client_id=${clientId}` +
        `&redirect_uri=${encodeURIComponent(env.FACEBOOK_REDIRECT_URI)}` +
        '&scope=pages_show_list,pages_read_engagement,pages_manage_posts,pages_read_user_content,pages_manage_videos' +
        `&state=${sessionId}`;

    res.redirect(authUrl);
});

/**
 * Facebook OAuth - Step 2: Handle callback
 */
router.get('/callback/facebook', async (req: Request, res: Response): Promise<void> => {
    const { code, state } = req.query;

    if (!code) {
        res.redirect('/dashboard?error=no_code');
        return;
    }

    try {
        const clientId = req.session.fbClientId || env.FACEBOOK_APP_ID;
        const clientSecret = req.session.fbClientSecret || env.FACEBOOK_APP_SECRET;

        const tokenResponse = await axios.get('https://graph.facebook.com/v19.0/oauth/access_token', {
            params: {
                client_id: clientId,
                client_secret: clientSecret,
                redirect_uri: env.FACEBOOK_REDIRECT_URI,
                code: code as string,
            },
        });

        const tokenData = tokenResponse.data;

        tokenStore.set(state as string, {
            platform: 'facebook',
            access_token: tokenData.access_token,
            expires_in: tokenData.expires_in,
            timestamp: Date.now(),
        });

        res.redirect(`/dashboard?session=${state}&platform=facebook&success=true`);
    } catch (error: any) {
        console.error('Facebook OAuth error:', error.response?.data || error.message);
        res.redirect('/dashboard?error=token_exchange_failed');
    }
});

export default router;
export { tokenStore }; // Export for use in API routes
