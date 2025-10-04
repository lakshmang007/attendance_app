# 📦 Installation Instructions

Quick reference for installing and running the Attendance App v1.

## Prerequisites

Ensure you have these installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (optional) - [Download](https://git-scm.com/)

## Installation Steps

### 1. Navigate to Project Directory

```bash
cd attendanceappv1
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- expo (~51.0.0)
- react (18.2.0)
- react-native (0.74.0)
- firebase (^10.12.0)
- react-native-paper (^5.12.3)
- @react-navigation/native (^6.1.17)
- @react-navigation/native-stack (^6.9.26)
- And other required dependencies

**Installation time**: ~2-3 minutes (depending on internet speed)

### 3. Configure Firebase

**Important**: You must configure Firebase before running the app!

1. Open `src/services/firebaseConfig.js`
2. Replace these two values:
   ```javascript
   apiKey: "YOUR_API_KEY",     // Replace this
   appId: "YOUR_APP_ID",       // Replace this
   ```

**Where to get these values:**
- Go to [Firebase Console](https://console.firebase.google.com/)
- Select project: **attendance-10120**
- Go to Project Settings > Your apps
- Copy the config values

**See `FIREBASE_SETUP.md` for detailed instructions.**

### 4. Enable Firebase Services

In Firebase Console, enable:
- ✅ Authentication (Email/Password)
- ✅ Firestore Database (Test mode)
- ✅ Storage (Test mode)

### 5. Run the App

```bash
npx expo start
```

Then choose your platform:
- Press **`a`** for Android
- Press **`i`** for iOS
- Press **`w`** for Web
- Scan QR code for physical device

## Platform-Specific Setup

### Android

**Requirements:**
- Android Studio with Android SDK
- Android Emulator or physical device

**Run:**
```bash
npx expo start --android
```

### iOS (Mac only)

**Requirements:**
- Xcode
- iOS Simulator or physical device

**Run:**
```bash
npx expo start --ios
```

### Web

**No additional requirements**

**Run:**
```bash
npx expo start --web
```

### Physical Device

**Requirements:**
- Expo Go app from App Store/Play Store

**Steps:**
1. Install Expo Go on your device
2. Run `npx expo start`
3. Scan the QR code with:
   - iOS: Camera app
   - Android: Expo Go app

## Troubleshooting

### "npm install" fails

**Solution 1**: Clear npm cache
```bash
npm cache clean --force
npm install
```

**Solution 2**: Delete node_modules and reinstall
```bash
rm -rf node_modules
npm install
```

### "expo: command not found"

**Solution**: Install Expo CLI globally
```bash
npm install -g expo-cli
```

### "Firebase not configured" error

**Solution**: Make sure you updated `firebaseConfig.js` with your actual API key and App ID

### Port already in use

**Solution**: Kill the process or use a different port
```bash
npx expo start --port 19001
```

### Metro bundler issues

**Solution**: Clear cache and restart
```bash
npx expo start -c
```

### Module resolution errors

**Solution**: Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

## Verification

After installation, verify everything works:

### 1. Check Dependencies
```bash
npm list --depth=0
```

Should show all packages installed.

### 2. Check Expo
```bash
npx expo --version
```

Should show Expo version.

### 3. Test Firebase Connection

Run the app and try to sign up. If successful, Firebase is configured correctly.

## Development Tools (Optional)

### VS Code Extensions
- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- ESLint
- React Native Tools

### Install:
```bash
code --install-extension dsznajder.es7-react-js-snippets
code --install-extension esbenp.prettier-vscode
code --install-extension dbaeumer.vscode-eslint
code --install-extension msjsdiag.vscode-react-native
```

## Build for Production (Optional)

### Install EAS CLI
```bash
npm install -g eas-cli
```

### Login to Expo
```bash
eas login
```

### Build Android APK
```bash
eas build --platform android
```

### Build iOS IPA
```bash
eas build --platform ios
```

## Environment Variables (Optional)

For better security, use environment variables:

### 1. Install dotenv
```bash
npm install react-native-dotenv
```

### 2. Create .env file
```
FIREBASE_API_KEY=your_api_key
FIREBASE_APP_ID=your_app_id
```

### 3. Update babel.config.js
```javascript
module.exports = {
  presets: ['babel-preset-expo'],
  plugins: [
    ['module:react-native-dotenv', {
      moduleName: '@env',
      path: '.env',
    }]
  ]
};
```

### 4. Use in code
```javascript
import { FIREBASE_API_KEY, FIREBASE_APP_ID } from '@env';
```

## Quick Commands Reference

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Start with cache clear
npx expo start -c

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios

# Run on Web
npx expo start --web

# Check for updates
npm outdated

# Update dependencies
npm update

# Build for production
eas build --platform android
eas build --platform ios
```

## File Sizes

Expected sizes after installation:
- **node_modules**: ~400-500 MB
- **Total project**: ~500-600 MB

## System Requirements

### Minimum
- **RAM**: 4 GB
- **Storage**: 2 GB free space
- **OS**: Windows 10, macOS 10.13+, or Linux

### Recommended
- **RAM**: 8 GB or more
- **Storage**: 5 GB free space
- **OS**: Latest version

## Next Steps

After successful installation:

1. ✅ Read `SETUP_GUIDE.md` for quick setup
2. ✅ Configure Firebase (see `FIREBASE_SETUP.md`)
3. ✅ Run the app with `npx expo start`
4. ✅ Create test accounts
5. ✅ Test all features
6. ✅ Customize as needed

## Support

If you encounter issues:
1. Check this file for troubleshooting
2. Review `SETUP_GUIDE.md`
3. Check `FIREBASE_SETUP.md` for Firebase issues
4. Visit [Expo Documentation](https://docs.expo.dev/)
5. Visit [Firebase Documentation](https://firebase.google.com/docs)

## Success Indicators

You'll know installation is successful when:
- ✅ `npm install` completes without errors
- ✅ `npx expo start` launches successfully
- ✅ App loads on your device/emulator
- ✅ You can create an account
- ✅ Firebase connection works

---

**Installation complete?** Proceed to `SETUP_GUIDE.md` for configuration!

