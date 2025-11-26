# OAuth Bridge

OAuth authentication bridge for ProdOfTheCentury - handles TikTok, YouTube, Facebook, and Instagram OAuth flows.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your OAuth credentials:

```bash
cp .env.example .env
```

Edit `.env` with your actual credentials from:

- **TikTok**: <https://developers.tiktok.com/>
- **YouTube**: <https://console.cloud.google.com/>
- **Facebook**: <https://developers.facebook.com/>

### 3. Run the Server

```bash
npm start
```

The server will start at `http://localhost:3000`

## 📋 URLs for TikTok Developer Portal

When registering your app in TikTok Developer Portal, use these URLs:

- **Privacy Policy**: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/privacy`
- **Terms of Service**: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/terms`
- **Redirect URI**: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/callback/tiktok`

**📚 Complete TikTok Setup Guide**: See [TIKTOK_SETUP_GUIDE.md](./TIKTOK_SETUP_GUIDE.md) for step-by-step instructions.

**🔐 OAuth Scopes**: The app requests the following permissions:

- `user.info.basic` - Get user profile information
- `video.upload` - Upload videos to TikTok
- `video.list` - List user's videos
- `video.publish` - Publish videos

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Install Vercel CLI:

```bash
npm install -g vercel
```

2. Deploy:

```bash
vercel
```

## 🔄 OAuth Flow

1. User clicks "Connect TikTok" on the landing page
2. Server redirects to TikTok OAuth page
3. User approves the app
4. TikTok redirects back to `/callback/tiktok` with authorization code
5. Server exchanges code for access token
6. Token is displayed on dashboard
7. User copies token and pastes into ViralAutoPoster desktop app

## 📁 Project Structure

```
OAuthBridge/
├── src/                    # TypeScript source (ACTIVE)
│   ├── server.ts          # Main Express server
│   ├── routes/            # Route handlers
│   │   ├── auth.ts        # OAuth flows
│   │   ├── api.ts         # API endpoints
│   │   └── pages.ts       # Static pages
│   ├── types/             # TypeScript definitions
│   │   ├── env.ts         # Environment variables
│   │   ├── oauth.ts       # OAuth types
│   │   └── express.d.ts   # Express session augmentation
│   └── utils/             # Utilities (PKCE, etc.)
├── dist/                  # Compiled JavaScript (production)
├── server/                # Legacy JS server (deprecated)
├── public/                # Static assets
│   ├── index.html        # Landing page
│   ├── dashboard.html    # Token dashboard
│   ├── privacy.html      # Privacy policy
│   ├── terms.html        # Terms of service
│   ├── css/
│   │   └── style.css     # Styling
│   └── js/
│       └── app.js        # Frontend logic
├── package.json
├── tsconfig.json         # TypeScript config
├── vercel.json           # Deployment config
├── .env.example
└── README.md
```

## 🔒 Security Notes

- Never commit `.env` file to version control
- Use HTTPS in production
- Rotate client secrets regularly
- Implement rate limiting for production
- Consider adding token encryption

## 📞 Support

For issues or questions, contact: ProdOfTheCentury

---

**Version**: 2.0.0 (TypeScript)  
**License**: MIT
