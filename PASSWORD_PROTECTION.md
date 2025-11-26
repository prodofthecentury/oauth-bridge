# 🔐 Password Protection Added!

Your OAuth Bridge now has password protection enabled.

## Default Password

**Password**: `ViralPoster2025`

## How It Works

1. When someone visits your OAuth Bridge, they'll see a login page
2. They must enter the password to access the app
3. Once logged in, they stay logged in for 24 hours
4. OAuth callbacks (from TikTok, YouTube, etc.) work without login

## Changing the Password

### For Local Development:

Edit your `.env` file and change:
```env
APP_PASSWORD=YourNewPasswordHere
```

### For Production (Vercel):

When deploying to Vercel, set the `APP_PASSWORD` environment variable in the Vercel dashboard.

## Security Notes

- ✅ Password is stored in environment variables (not in code)
- ✅ OAuth callbacks bypass authentication (required for TikTok to work)
- ✅ Session expires after 24 hours
- ⚠️ This is basic password protection - all users share the same password
- ⚠️ For better security, consider implementing individual user accounts

## Sharing Access

To give someone access to your OAuth Bridge:
1. Share the URL (e.g., `https://your-app.vercel.app`)
2. Share the password (`ViralPoster2025` or your custom password)
3. They can log in and use the OAuth flows

## Testing Locally

1. Restart your server: `npm start`
2. Open `http://localhost:3000`
3. You should see the login page
4. Enter password: `ViralPoster2025`
5. You'll be redirected to the main page

---

**Your OAuth Bridge is now private and secure!** 🔒
