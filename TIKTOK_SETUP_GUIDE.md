# TikTok Developer Integration Guide

Complete step-by-step guide for integrating TikTok OAuth with ProdOfTheCentury via OAuthBridge.

---

## 📋 **Table of Contents**

1. [Prerequisites](#prerequisites)
2. [TikTok Developer Account Setup](#tiktok-developer-account-setup)
3. [App Registration](#app-registration)
4. [App Configuration](#app-configuration)
5. [OAuth Product Setup](#oauth-product-setup)
6. [URL Verification](#url-verification)
7. [Environment Configuration](#environment-configuration)
8. [Testing the OAuth Flow](#testing-the-oauth-flow)
9. [App Review Submission](#app-review-submission)
10. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before starting, ensure you have:

- [ ] **TikTok account** (personal or business)
- [ ] **App icon** (1024 x 1024 px, JPEG/JPG/PNG, max 5 MB)
- [ ] **Deployed OAuthBridge web app**
  - Production URL: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/`
  - Privacy Policy: Available at `/privacy`
  - Terms of Service: Available at `/terms`
- [ ] **App description** (prepare 100-500 word explanation of your app)
- [ ] **Organization name** (optional but recommended for professional apps)

---

## TikTok Developer Account Setup

### Step 1: Create Developer Account

1. Navigate to [TikTok for Developers Signup](https://developers.tiktok.com/signup)
2. Sign up using your **email address**
3. Verify your email
4. Complete your developer profile

### Step 2: Create Organization (Recommended)

> [!TIP]
> Organizations provide better management for team-based apps and look more professional during app review.

1. After logging in, click your **profile icon** (top right)
2. Select **Organizations**
3. Click **Create Organization**
4. Fill in:
   - **Organization name**: e.g., "ProdOfTheCentury Studios"
   - **Organization type**: Choose appropriate category
   - **Description**: Brief description of your organization
5. Click **Create**

---

## App Registration

### Step 1: Connect Your App

1. Go to [Manage Apps](https://developers.tiktok.com/apps)
2. Click **Connect an app**
3. **Select app owner**:
   - Choose your **Organization** (recommended)
   - OR select your **individual developer account**
4. Click **Confirm**

### Step 2: App Page Overview

You'll now see your app configuration page with:

- **Production mode**: For live app (requires review)
- **Sandbox mode**: For testing (no review needed)
- Left navigation panel with sections

> [!IMPORTANT]
> Start in **Production mode** to configure your live app.

---

## App Configuration

### Section 1: App Details - Credentials

1. In the app page, scroll to **App details** → **Credentials**
2. Copy these values (you'll need them later):
   - **Client key**: `aw1234567890abcdef` (example)
   - **Client secret**: `xyz9876543210fedcba` (example)

> [!CAUTION]
> Never commit your Client Secret to version control or share it publicly!

### Section 2: Basic Information

1. Scroll to **Basic information**
2. Upload **App icon**:
   - 1024 x 1024 px
   - JPEG, JPG, or PNG
   - Max 5 MB
3. Enter **App name**: e.g., "ProdOfTheCentury"
4. Select **Category**: Choose most relevant (e.g., "Social Media Tools")
5. Enter **Description**:

   ```
   ProdOfTheCentury is a powerful content creation tool that helps creators 
   efficiently manage and publish video content across multiple social 
   media platforms including TikTok. The app streamlines the video 
   production workflow with AI-powered features like automatic subtitles, 
   audio enhancement, and smart trimming.
   ```

### Section 3: Platforms

1. Scroll to **Platforms**
2. Select **Web** (required for OAuth flow)
3. Enter **Website URL**: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/`
4. *(Optional)* Select **Desktop** if you want to mention the desktop app
   - Desktop URL: Same as website URL

> [!NOTE]
> Even though ViralAutoPoster is a desktop app, you need to configure the **Web** platform for OAuth authentication.

---

## OAuth Product Setup

### Step 1: Add Login Kit Product

1. In the left navigation, click **Products** section
2. Click **Add products** button
3. Select **Login Kit** from the list
4. Click **Add**

### Step 2: Configure Login Kit Settings

1. Under **Login Kit** settings, find **Redirect URI**
2. Enter: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/callback/tiktok`
3. Click **Save**

### Step 3: Configure Scopes

1. Scroll to **Scopes** section
2. Click **Add scopes**
3. Select the following scopes:
   - ✅ `user.info.basic` - Get user profile information
   - ✅ `video.upload` - Upload videos to TikTok
   - ✅ `video.list` - List user's videos
   - ✅ `video.publish` - Publish videos

4. Click **Save**

> [!IMPORTANT]
> Each scope requires justification during app review. Be prepared to explain why you need each permission.

### Step 4: Add Content Posting API (Optional)

If you need advanced video posting features:

1. Click **Add products** again
2. Select **Content Posting API**
3. Configure upload URL verification (see [URL Verification](#url-verification))

---

## URL Verification

> [!WARNING]
> **Required before app review submission!**
> You must verify ownership of all URLs used in your app configuration.

### URLs to Verify

1. **Privacy Policy URL**: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/privacy`
2. **Terms of Service URL**: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/terms`
3. **Website URL**: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/`

### Verification Process

#### Method 1: Domain Verification

1. Click **URL properties** button (top of app page)
2. Ensure you're in **Production mode**
3. Click **Verify properties**
4. Select **Domain** verification
5. Enter: `oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app`
6. Follow TikTok's instructions to:
   - Add DNS TXT record to your domain, OR
   - Upload verification file to your web server root

#### Method 2: URL Prefix Verification

1. Select **URL prefix** verification
2. Enter full URL: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/`
3. Download the signature file (e.g., `tiktok-developers-site-verification.txt`)
4. Upload it to your web app's public folder
5. Ensure it's accessible at: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/tiktok-developers-site-verification.txt`
6. Click **Verify**

> [!TIP]
> URL prefix verification is usually faster if you have access to deploy files to your web app.

---

## Environment Configuration

### Update OAuthBridge .env File

1. On your local machine, navigate to: `C:\Users\ProdO\.gemini\antigravity\scratch\OAuthBridge\`
2. Open `.env` file (or create from `.env.example`)
3. Update TikTok section:

```env
# TikTok OAuth Configuration
TIKTOK_CLIENT_KEY=<YOUR_CLIENT_KEY_FROM_STEP_4.1>
TIKTOK_CLIENT_SECRET=<YOUR_CLIENT_SECRET_FROM_STEP_4.1>
TIKTOK_REDIRECT_URI=https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/callback/tiktok
```

4. **Redeploy** your web app to Vercel:

   ```bash
   vercel --prod
   ```

5. **Update Vercel environment variables**:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Select your `oauth-bridge` project
   - Go to **Settings** → **Environment Variables**
   - Add/update:
     - `TIKTOK_CLIENT_KEY`
     - `TIKTOK_CLIENT_SECRET`
     - `TIKTOK_REDIRECT_URI`
   - Redeploy to apply changes

---

## Testing the OAuth Flow

### Step 1: Test in Sandbox Mode (Optional)

1. Toggle to **Sandbox mode** in TikTok app page
2. Navigate to: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/`
3. Click **Connect TikTok**
4. Authorize the app
5. Verify you're redirected to dashboard with token

> [!NOTE]
> Sandbox mode doesn't require app review but has limitations.

### Step 2: Test in Production (After Approval)

Same process as above, but in Production mode after app is approved.

---

## App Review Submission

### Step 1: Complete App Review Section

1. Go to your app page
2. Scroll to **App review** section (or click in left nav)
3. Fill in **Product and scope usage explanation**:

**Example:**

```
Our app, ProdOfTheCentury, uses TikTok Login Kit to authenticate users 
and the Content Posting API to help content creators upload videos.

Scope Usage:
- user.info.basic: We display the user's name and profile picture in 
  the desktop app for account identification.
  
- video.upload: Users can upload edited videos directly from our 
  desktop app to their TikTok account.
  
- video.list: We show users their existing TikTok videos to help 
  manage their content library.
  
- video.publish: After uploading, users can schedule and publish 
  videos to TikTok.

The complete flow is shown in the demo video below.
```

### Step 2: Create Demo Video

> [!IMPORTANT]
> **Demo video is mandatory for app review!**

**Requirements:**

- Max 5 videos
- Up to 50 MB each
- Show **complete end-to-end flow**

**What to show:**

1. Open web browser to OAuthBridge landing page
2. Click "Connect TikTok" button
3. TikTok authorization page appears
4. Click "Authorize" on TikTok
5. Redirect to OAuthBridge dashboard showing access token
6. Copy token
7. Open ViralAutoPoster desktop app
8. Paste token into app settings
9. Upload and post a test video to TikTok
10. Show successful post on TikTok

**Recording Tools:**

- **Windows**: Xbox Game Bar (Win + G), OBS Studio
- **Screen recording**: Loom, Camtasia

### Step 3: Submit for Review

1. Click **Save** to save your app review details
2. Review all configurations:
   - ✅ App details complete
   - ✅ Products added
   - ✅ Scopes configured
   - ✅ URLs verified
   - ✅ Demo video uploaded
   - ✅ Review explanation written
3. Click **Submit for review**

### Step 4: Monitor Review Status

1. Check left navigation panel under **Production**
2. Status will show:
   - **Draft**: Not submitted yet
   - **In review**: Submitted, waiting for approval
   - **Live**: Approved and active
   - **Not approved**: Rejected (check History for comments)

**Typical review time**: 3-7 business days

---

## Troubleshooting

### Common Errors

#### Error: "Invalid Client Key"

**Solution**: Verify Client Key is copied correctly from TikTok developer portal, no extra spaces.

#### Error: "Redirect URI mismatch"

**Solution**:

- Ensure redirect URI in `.env` exactly matches TikTok app settings
- Must include `https://` protocol
- No trailing slash differences

#### Error: "URL verification failed"

**Solution**:

- For domain verification: Check DNS TXT record propagation (use [DNS Checker](https://dnschecker.org/))
- For URL prefix: Ensure verification file is publicly accessible

#### Error: "Invalid scope"

**Solution**: Verify scopes in auth URL match those configured in TikTok app settings.

#### Error: "App not approved"

**Solution**:

- Check History changelog for reviewer comments
- Address all feedback
- Resubmit with improvements

### OAuth Flow Issues

#### Token not appearing in dashboard

**Check:**

1. Browser console for JavaScript errors
2. Network tab for failed API calls
3. OAuthBridge server logs for errors

#### Desktop app can't use token

**Check:**

1. Token is valid (not expired)
2. Scopes match what desktop app needs
3. Desktop app is configured with correct TikTok API endpoints

### Getting Help

1. **TikTok Developer Forums**: [developers.tiktok.com/community](https://developers.tiktok.com/community)
2. **TikTok Support**: Submit ticket in developer portal
3. **OAuthBridge Issues**: Check server logs in Vercel dashboard

---

## Next Steps

After app approval:

1. ✅ Update ViralAutoPoster desktop app with TikTok integration
2. ✅ Test with real user accounts
3. ✅ Monitor TikTok API usage and rate limits
4. ✅ Handle token refresh for long-lived sessions
5. ✅ Consider adding analytics for post performance

---

**Last Updated**: 2025-11-25  
**TikTok API Version**: v2  
**OAuthBridge Version**: 2.0
