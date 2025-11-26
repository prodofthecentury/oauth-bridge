# OAuth Bridge - Deployment Guide

## 🎯 URLs for TikTok Developer Portal

**Use these URLs when setting up your TikTok app:**

### For Local Testing (after installing Node.js):
- **Privacy Policy**: `http://localhost:3000/privacy`
- **Terms of Service**: `http://localhost:3000/terms`
- **Redirect URI**: `http://localhost:3000/callback/tiktok`

### For Production (after deploying to Vercel):
- **Privacy Policy**: `https://your-app-name.vercel.app/privacy`
- **Terms of Service**: `https://your-app-name.vercel.app/terms`
- **Redirect URI**: `https://your-app-name.vercel.app/callback/tiktok`

---

## 📦 Step 1: Install Node.js

1. Download Node.js from: https://nodejs.org/
2. Install the LTS version (v20.x recommended)
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

---

## 🚀 Step 2: Run Locally

1. Open PowerShell in the `OAuthBridge` folder
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file (copy from `.env.example`):
   ```bash
   Copy-Item .env.example .env
   ```

4. Edit `.env` with your TikTok credentials:
   ```env
   TIKTOK_CLIENT_KEY=your_actual_client_key
   TIKTOK_CLIENT_SECRET=your_actual_client_secret
   ```

5. Start the server:
   ```bash
   npm start
   ```

6. Open browser to: `http://localhost:3000`

---

## 🌐 Step 3: Deploy to Vercel (Production)

### Option A: Deploy via Vercel Website (Easiest)

1. Go to: https://vercel.com/
2. Sign up/login with GitHub
3. Click "Add New Project"
4. Import the `OAuthBridge` folder
5. Add environment variables in Vercel dashboard:
   - `TIKTOK_CLIENT_KEY`
   - `TIKTOK_CLIENT_SECRET`
   - `TIKTOK_REDIRECT_URI` = `https://your-app.vercel.app/callback/tiktok`
6. Deploy!

### Option B: Deploy via CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   cd C:\Users\ProdO\.gemini\antigravity\scratch\OAuthBridge
   vercel
   ```

4. Follow prompts and add environment variables

---

## 🔧 Step 4: Update TikTok Developer Portal

1. Go to: https://developers.tiktok.com/
2. Open your app settings
3. Update these fields:
   - **Privacy Policy URL**: `https://your-app.vercel.app/privacy`
   - **Terms of Service URL**: `https://your-app.vercel.app/terms`
   - **Redirect URI**: `https://your-app.vercel.app/callback/tiktok`
4. Save and submit for review

---

## 📝 Quick Reference

### Local URLs (for testing):
```
Home:           http://localhost:3000/
Dashboard:      http://localhost:3000/dashboard
Privacy:        http://localhost:3000/privacy
Terms:          http://localhost:3000/terms
TikTok Auth:    http://localhost:3000/auth/tiktok
TikTok Callback: http://localhost:3000/callback/tiktok
```

### Production URLs (replace with your Vercel URL):
```
Home:           https://your-app.vercel.app/
Dashboard:      https://your-app.vercel.app/dashboard
Privacy:        https://your-app.vercel.app/privacy
Terms:          https://your-app.vercel.app/terms
TikTok Auth:    https://your-app.vercel.app/auth/tiktok
TikTok Callback: https://your-app.vercel.app/callback/tiktok
```

---

## ⚡ Quick Start (if Node.js is already installed)

```bash
cd C:\Users\ProdO\.gemini\antigravity\scratch\OAuthBridge
npm install
Copy-Item .env.example .env
# Edit .env with your credentials
npm start
```

Then open: http://localhost:3000

---

## 🎨 What You Built

Your OAuth Bridge includes:
- ✅ Landing page with platform selection
- ✅ TikTok OAuth flow with PKCE security
- ✅ YouTube OAuth flow
- ✅ Facebook/Instagram OAuth flow
- ✅ Token management dashboard
- ✅ Privacy Policy page
- ✅ Terms of Service page
- ✅ Modern dark theme UI
- ✅ Copy-to-clipboard functionality
- ✅ Ready for Vercel deployment

---

## 🆘 Troubleshooting

**"npm is not recognized"**
- Install Node.js from https://nodejs.org/

**"Module not found"**
- Run `npm install` in the OAuthBridge folder

**"Port 3000 already in use"**
- Change PORT in `.env` file to 3001 or another port

**OAuth redirect error**
- Make sure redirect URI in `.env` matches TikTok Developer Portal exactly

---

**Need help?** Check README.md in the OAuthBridge folder!
