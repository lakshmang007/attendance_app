# 🚀 Quick Setup Guide - Attendance App v1

This guide will help you get the app running in under 10 minutes.

## Step 1: Install Dependencies (2 minutes)

```bash
cd attendanceappv1
npm install
```

## Step 2: Configure Firebase (5 minutes)

### A. Get Your Firebase Credentials

1. Open [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **attendance-10120**
3. Click the gear icon ⚙️ > **Project settings**
4. Scroll down to "Your apps" section
5. If no web app exists, click **Add app** > **Web** (</>)
6. Copy the `firebaseConfig` object

### B. Update Configuration File

Open `src/services/firebaseConfig.js` and replace:

```javascript
apiKey: "YOUR_API_KEY",        // Replace with actual value
appId: "YOUR_APP_ID",          // Replace with actual value
```

**Example:**
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC1234567890abcdefghijklmnopqrst",
  authDomain: "attendance-10120.firebaseapp.com",
  projectId: "attendance-10120",
  storageBucket: "attendance-10120.appspot.com",
  messagingSenderId: "362641021587",
  appId: "1:362641021587:web:abc123def456",
};
```

### C. Enable Firebase Services

**Enable Authentication:**
1. Go to **Authentication** in Firebase Console
2. Click **Get started**
3. Click **Sign-in method** tab
4. Enable **Email/Password**
5. Click **Save**

**Enable Firestore:**
1. Go to **Firestore Database**
2. Click **Create database**
3. Select **Start in test mode**
4. Choose your preferred location
5. Click **Enable**

**Enable Storage:**
1. Go to **Storage**
2. Click **Get started**
3. Select **Start in test mode**
4. Click **Done**

## Step 3: Run the App (1 minute)

```bash
npx expo start
```

### Choose Your Platform:

- **Press `a`** - Run on Android emulator
- **Press `i`** - Run on iOS simulator
- **Press `w`** - Run in web browser
- **Scan QR code** - Run on physical device (install Expo Go app first)

## Step 4: Test the App (2 minutes)

### Create Test Accounts:

**Teacher Account:**
1. Click "Don't have an account? Sign up"
2. Fill in:
   - Name: `John Teacher`
   - Email: `teacher@test.com`
   - Password: `test123`
   - Class ID: `CS101`
   - Role: **Teacher**
3. Click "Sign Up"

**Student Account:**
1. Logout and sign up again
2. Fill in:
   - Name: `Jane Student`
   - Email: `student@test.com`
   - Password: `test123`
   - Class ID: `CS101`
   - Role: **Student**
3. Click "Sign Up"

### Test Features:

**As Teacher:**
- Mark attendance
- Upload marks
- Create events
- Answer doubts

**As Student:**
- View attendance
- Check marks
- Ask doubts
- Complete todos

## 🎉 You're Done!

The app is now fully functional and connected to Firebase.

## 🔧 Common Issues

### Issue: "Firebase not configured"
**Solution:** Make sure you replaced `YOUR_API_KEY` and `YOUR_APP_ID` in `firebaseConfig.js`

### Issue: "Permission denied" in Firestore
**Solution:** Make sure Firestore is in **test mode** (allows all reads/writes for 30 days)

### Issue: "Module not found"
**Solution:** Run `npm install` again and restart with `npx expo start -c`

### Issue: Can't see uploaded documents
**Solution:** Make sure Firebase Storage is enabled and in test mode

## 📱 Next Steps

1. **Customize the app** - Change colors, add features
2. **Add real students** - Create accounts for your class
3. **Set up production** - Configure proper security rules
4. **Deploy** - Build APK/IPA for distribution

## 🔐 Security Note

**Test mode is for development only!** Before going to production:

1. Update Firestore security rules
2. Update Storage security rules
3. Enable proper authentication
4. Set up user roles and permissions

See `README.md` for production security rules.

## 📚 Resources

- [Expo Documentation](https://docs.expo.dev/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [React Native Paper](https://callstack.github.io/react-native-paper/)
- [React Navigation](https://reactnavigation.org/)

---

**Need help?** Check the main `README.md` for detailed documentation.

