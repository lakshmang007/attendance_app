# 🚀 Vercel Deployment Guide - Attendance App PWA

Complete guide to deploy your Attendance App as a Progressive Web App on Vercel.

## 📋 Prerequisites

- ✅ GitHub account
- ✅ Vercel account (sign up at https://vercel.com)
- ✅ Firebase project (attendance-10120)
- ✅ Firebase API Key and App ID

## 🔧 Step 1: Prepare Your Repository

### 1.1 Install Dependencies

```bash
npm install
```

This will install all required packages including:
- `react-dom` - React for web
- `react-native-web` - React Native components for web
- `@expo/webpack-config` - Webpack configuration for Expo

### 1.2 Get Firebase Credentials

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: **attendance-10120**
3. Go to **Project Settings** (gear icon) > **General**
4. Scroll to **Your apps** section
5. If no web app exists, click **Add app** > **Web** (</>)
6. Copy these values:
   - `apiKey`
   - `appId`

### 1.3 Create .env File (Local Development)

Create a `.env` file in the root directory:

```bash
EXPO_PUBLIC_FIREBASE_API_KEY=your_actual_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=attendance-10120.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=attendance-10120
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=attendance-10120.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=362641021587
EXPO_PUBLIC_FIREBASE_APP_ID=your_actual_app_id
```

**Important**: Add `.env` to `.gitignore` (already done)

### 1.4 Test Local Build

```bash
# Test web build locally
npm run web

# Build for production
npm run build
```

The build output will be in the `web-build` directory.

## 🌐 Step 2: Push to GitHub

### 2.1 Initialize Git (if not already done)

```bash
git init
git add .
git commit -m "Add Vercel PWA deployment configuration"
```

### 2.2 Push to GitHub

```bash
git remote add origin https://github.com/lakshmang007/attendance_app.git
git branch -M main
git push -u origin main
```

## ☁️ Step 3: Deploy to Vercel

### 3.1 Connect Repository to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **Add New** > **Project**
3. Import your GitHub repository: `lakshmang007/attendance_app`
4. Click **Import**

### 3.2 Configure Build Settings

In the Vercel project configuration:

**Framework Preset**: `Other`

**Build & Development Settings**:
- **Build Command**: `npm run build` or `npx expo export:web`
- **Output Directory**: `web-build`
- **Install Command**: `npm install`

**Root Directory**: `./` (leave as root)

### 3.3 Add Environment Variables

In Vercel Dashboard > Your Project > **Settings** > **Environment Variables**:

Add these variables:

| Name | Value |
|------|-------|
| `EXPO_PUBLIC_FIREBASE_API_KEY` | Your Firebase API Key |
| `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN` | `attendance-10120.firebaseapp.com` |
| `EXPO_PUBLIC_FIREBASE_PROJECT_ID` | `attendance-10120` |
| `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET` | `attendance-10120.appspot.com` |
| `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | `362641021587` |
| `EXPO_PUBLIC_FIREBASE_APP_ID` | Your Firebase App ID |

**Important**: 
- Set environment for: **Production**, **Preview**, and **Development**
- Click **Save** after adding each variable

### 3.4 Deploy

Click **Deploy**

Vercel will:
1. Clone your repository
2. Install dependencies
3. Run `npm run build`
4. Deploy the `web-build` directory
5. Provide a live URL

## 🎯 Step 4: Configure Firebase for Web

### 4.1 Add Authorized Domains

1. Go to Firebase Console > **Authentication** > **Settings** > **Authorized domains**
2. Add your Vercel domain:
   - `attendance-app.vercel.app`
   - `attendance-app-*.vercel.app` (for preview deployments)

### 4.2 Update CORS Settings (if needed)

For Firebase Storage, update CORS rules:

Create a `cors.json` file:
```json
[
  {
    "origin": ["https://attendance-app.vercel.app"],
    "method": ["GET", "POST", "PUT", "DELETE"],
    "maxAgeSeconds": 3600
  }
]
```

Apply CORS:
```bash
gsutil cors set cors.json gs://attendance-10120.appspot.com
```

## 📱 Step 5: Test PWA Installation

### 5.1 Open on Mobile

1. Open your Vercel URL on a mobile browser:
   - `https://attendance-app.vercel.app`

2. You should see an **"Install App"** or **"Add to Home Screen"** prompt

### 5.2 Install the PWA

**On Android (Chrome):**
1. Tap the menu (⋮)
2. Select **"Install app"** or **"Add to Home Screen"**
3. Confirm installation

**On iOS (Safari):**
1. Tap the Share button
2. Scroll down and tap **"Add to Home Screen"**
3. Tap **"Add"**

### 5.3 Test Offline Functionality

1. Install the app
2. Open the installed app
3. Turn off internet connection
4. The app should still load (cached content)

## 🔍 Step 6: Verify Deployment

### 6.1 Check Build Logs

In Vercel Dashboard > Your Project > **Deployments** > Click on latest deployment

Review logs for any errors.

### 6.2 Test Features

- ✅ Login/Signup works
- ✅ Firebase authentication works
- ✅ Firestore data loads
- ✅ File uploads work
- ✅ Navigation works
- ✅ PWA installs on mobile
- ✅ Offline mode works (basic caching)

### 6.3 Lighthouse Audit

1. Open Chrome DevTools (F12)
2. Go to **Lighthouse** tab
3. Run audit for:
   - Performance
   - PWA
   - Accessibility
   - Best Practices

Target scores:
- PWA: 90+
- Performance: 70+
- Accessibility: 80+

## 🐛 Troubleshooting

### Build Fails on Vercel

**Error**: "Module not found"
```bash
# Solution: Clear cache and redeploy
# In Vercel: Settings > General > Clear Build Cache
```

**Error**: "expo: command not found"
```bash
# Solution: Add to package.json scripts:
"build": "npx expo export:web"
```

### Firebase Connection Issues

**Error**: "Firebase not configured"
```bash
# Solution: Check environment variables in Vercel
# Make sure all EXPO_PUBLIC_* variables are set
```

**Error**: "auth/unauthorized-domain"
```bash
# Solution: Add Vercel domain to Firebase authorized domains
# Firebase Console > Authentication > Settings > Authorized domains
```

### PWA Not Installing

**Issue**: No install prompt appears
```bash
# Check:
1. HTTPS is enabled (Vercel provides this automatically)
2. manifest.json is accessible at /manifest.json
3. service-worker.js is registered
4. Icons are present (192x192 and 512x512)
```

**Issue**: Service worker not registering
```bash
# Check browser console for errors
# Verify service-worker.js is in public/ directory
# Check vercel.json routes configuration
```

### Icons Not Showing

**Issue**: Default icons appear instead of custom icons
```bash
# Solution:
1. Replace placeholder icons in public/ directory
2. Use actual PNG files (192x192 and 512x512)
3. Generate icons: https://www.pwabuilder.com/imageGenerator
```

## 🔄 Continuous Deployment

### Automatic Deployments

Vercel automatically deploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update feature"
git push origin main

# Vercel automatically builds and deploys
```

### Preview Deployments

Every pull request gets a preview URL:
- Test changes before merging
- Share with team for review

### Rollback

If deployment fails:
1. Go to Vercel Dashboard > Deployments
2. Find a working deployment
3. Click **⋯** > **Promote to Production**

## 📊 Monitoring

### Vercel Analytics

Enable in Vercel Dashboard:
- **Analytics** tab
- View page views, performance metrics
- Monitor Core Web Vitals

### Firebase Analytics

Add to your app:
```javascript
import { getAnalytics } from "firebase/analytics";
const analytics = getAnalytics(app);
```

## 🎨 Customization

### Update PWA Metadata

Edit `public/manifest.json`:
- Change app name
- Update theme colors
- Add screenshots

### Update Icons

Replace files in `public/`:
- `icon-192.png` (192x192)
- `icon-512.png` (512x512)
- `favicon-32x32.png` (32x32)
- `favicon-16x16.png` (16x16)

### Custom Domain

In Vercel Dashboard:
1. Go to **Settings** > **Domains**
2. Add your custom domain
3. Update DNS records
4. Add domain to Firebase authorized domains

## ✅ Deployment Checklist

Before going live:

- [ ] All environment variables set in Vercel
- [ ] Firebase authorized domains configured
- [ ] Icons replaced with actual images
- [ ] Tested on mobile devices
- [ ] PWA installs successfully
- [ ] Offline mode works
- [ ] All features tested
- [ ] Lighthouse audit passed
- [ ] Analytics configured
- [ ] Custom domain configured (optional)

## 🎉 Success!

Your app is now live at:
- **Production**: `https://attendance-app.vercel.app`
- **Custom Domain**: `https://your-domain.com` (if configured)

Users can:
- ✅ Access the app in any browser
- ✅ Install it as a PWA on mobile
- ✅ Use it offline (basic caching)
- ✅ Get app-like experience

## 📚 Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Expo Web Documentation](https://docs.expo.dev/workflow/web/)
- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [Firebase Web Setup](https://firebase.google.com/docs/web/setup)

## 🆘 Support

If you encounter issues:
1. Check Vercel build logs
2. Review Firebase Console for errors
3. Check browser console (F12)
4. Review this guide's troubleshooting section

---

**Deployed successfully?** Share your app URL! 🚀

