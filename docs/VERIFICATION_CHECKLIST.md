# TikTok App Submission - Verification Checklist

Complete this checklist before submitting your TikTok app for review.

---

## 📋 Pre-Submission Checklist

### 1. TikTok Developer Account ✅

- [ ] TikTok developer account created
- [ ] Email verified
- [ ] Organization created (recommended)
- [ ] Organization profile complete

### 2. App Registration ✅

- [ ] App connected to TikTok for Developers
- [ ] App owner selected (Organization or Individual)
- [ ] App is in Production mode

### 3. App Details - Credentials ✅

- [ ] Client Key copied and saved securely
- [ ] Client Secret copied and saved securely
- [ ] Credentials added to `.env` file
- [ ] Credentials added to Vercel environment variables

### 4. App Details - Basic Information ✅

- [ ] **App Icon** uploaded
  - [ ] Dimensions: 1024 x 1024 px
  - [ ] Format: JPEG, JPG, or PNG
  - [ ] File size: Under 5 MB
  - [ ] Icon is clear and professional
  
- [ ] **App Name** entered
  - [ ] Name is descriptive
  - [ ] Name is unique (not generic)
  
- [ ] **Category** selected
  - [ ] Category is accurate
  
- [ ] **Description** written
  - [ ] 100-500 words
  - [ ] Clearly explains app purpose
  - [ ] Mentions how TikTok integration works
  - [ ] Professional tone

### 5. Platforms ✅

- [ ] **Web** platform selected
  - [ ] Website URL: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/`
  - [ ] URL is publicly accessible
  
- [ ] *(Optional)* **Desktop** platform selected
  - [ ] Desktop URL added

### 6. Products ✅

- [ ] **Login Kit** added
  - [ ] Redirect URI configured
  - [ ] Redirect URI: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/callback/tiktok`
  - [ ] Redirect URI tested and works
  
- [ ] *(Optional)* **Content Posting API** added
  - [ ] Upload URL configured
  - [ ] Upload URL verified

### 7. Scopes ✅

- [ ] **Scopes added**:
  - [ ] `user.info.basic` - Get user profile
  - [ ] `video.upload` - Upload videos
  - [ ] `video.list` - List user's videos
  - [ ] `video.publish` - Publish videos
  
- [ ] Justification prepared for each scope
- [ ] All scopes are necessary for app functionality

### 8. URL Verification ✅

- [ ] URL properties verified
  - [ ] **Privacy Policy URL**: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/privacy`
    - [ ] URL is publicly accessible
    - [ ] Page loads correctly
    - [ ] Content is appropriate and complete

  - [ ] **Terms of Service URL**: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/terms`
    - [ ] URL is publicly accessible
    - [ ] Page loads correctly
    - [ ] Content is appropriate and complete

  - [ ] **Website URL**: `https://oauth-bridge-jkif6q73a-prodofthestuff-1929s-projects.vercel.app/`
    - [ ] URL is publicly accessible
    - [ ] Landing page loads correctly

- [ ] Verification method completed:
  - [ ] Domain verification OR
  - [ ] URL prefix verification
  
- [ ] All URLs show "Verified" status in TikTok portal

### 9. Environment Configuration ✅

- [ ] Local `.env` file updated with TikTok credentials
- [ ] Vercel production environment variables set:
  - [ ] `TIKTOK_CLIENT_KEY`
  - [ ] `TIKTOK_CLIENT_SECRET`
  - [ ] `TIKTOK_REDIRECT_URI`
  - [ ] `SESSION_SECRET`
  - [ ] `ENCRYPTION_KEY`
  
- [ ] Latest code deployed to Vercel
- [ ] Production deployment successful

### 10. Functionality Testing ✅

- [ ] **OAuth Flow Test**:
  - [ ] Navigate to landing page
  - [ ] Click "Connect TikTok"
  - [ ] TikTok authorization page loads
  - [ ] Authorization completes successfully
  - [ ] Redirect to dashboard works
  - [ ] Access token displayed correctly
  - [ ] Token can be copied
  
- [ ] **Desktop App Integration Test**:
  - [ ] Token can be pasted into ViralAutoPoster
  - [ ] Account verification works
  - [ ] User profile info displays
  
- [ ] **Video Upload Test** (if using Content Posting API):
  - [ ] Video can be uploaded to TikTok
  - [ ] Video publishes successfully
  - [ ] Video appears on TikTok profile

### 11. Demo Video ✅

- [ ] Demo video recorded
  - [ ] Shows complete OAuth flow
  - [ ] Shows desktop app integration
  - [ ] Shows video upload (if applicable)
  - [ ] Shows all requested scopes in use
  
- [ ] Video quality:
  - [ ] 720p or higher resolution
  - [ ] Clear audio (if narration used)
  - [ ] No lag or stuttering
  
- [ ] Video editing:
  - [ ] Sensitive data blurred (full tokens, emails)
  - [ ] Important actions highlighted
  - [ ] Annotations/captions added
  
- [ ] Video specs:
  - [ ] Format: MP4, MOV, or WebM
  - [ ] File size: Under 50 MB
  - [ ] Length: 2-5 minutes
  
- [ ] Video uploaded to TikTok developer portal

### 12. App Review Section ✅

- [ ] **Product and scope usage explanation** written
  - [ ] Explains how each product is used
  - [ ] Justifies each scope
  - [ ] Clear and detailed
  - [ ] Professional language
  
- [ ] **Demo video** uploaded
  - [ ] Video description added
  - [ ] Video demonstrates all features

### 13. Final Review ✅

- [ ] All sections marked as complete
- [ ] No error messages in app page
- [ ] No warnings in app page
- [ ] All required fields filled
- [ ] All URLs verified and working
- [ ] Demo video plays correctly

### 14. Submission ✅

- [ ] "Submit for review" button clicked
- [ ] Submission confirmation received
- [ ] App status changed to "In review"
- [ ] Submission date noted: _______________

---

## 📊 Review Timeline

| Stage | Expected Duration | Your Status |
|-------|------------------|-------------|
| Submission | Immediate | [ ] Complete |
| In Review | 3-7 business days | [ ] Waiting |
| Approved/Rejected | - | [ ] - |

---

## ✅ Post-Submission

### If Approved

- [ ] App status shows "Live"
- [ ] Test complete OAuth flow in Production mode
- [ ] Update documentation with approval date
- [ ] Celebrate! 🎉

### If Rejected

- [ ] Read reviewer comments in History
- [ ] Address all feedback points
- [ ] Update app configuration as needed
- [ ] Re-create demo video if necessary
- [ ] Resubmit for review
- [ ] Note resubmission date: _______________

---

## 🆘 Common Rejection Reasons

1. **Incomplete demo video**
   - Solution: Show complete end-to-end flow

2. **Unclear scope justification**
   - Solution: Provide detailed explanation of each scope's usage

3. **Broken URLs**
   - Solution: Test all URLs before submission

4. **Privacy policy insufficient**
   - Solution: Ensure privacy policy is comprehensive

5. **App description too vague**
   - Solution: Provide specific details about app functionality

---

## 📞 Support

If you encounter issues:

1. Check [TROUBLESHOOTING.md](../TIKTOK_SETUP_GUIDE.md#troubleshooting)
2. Review [TikTok Developer Forums](https://developers.tiktok.com/community)
3. Contact TikTok Support via developer portal

---

## 📝 Notes

Use this space to track your progress:

```
Submission Date: _____________________
Review Comments: ____________________
_____________________________________
_____________________________________

Approval Date: _______________________
Production Go-Live: __________________
```

---

**Last Updated**: 2025-11-25  
**Checklist Version**: 1.0
