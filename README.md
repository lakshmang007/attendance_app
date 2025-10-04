# Attendance App v1

A comprehensive **React Native + Expo** mobile application for managing student attendance, marks, events, documents, and communication between teachers and students.

## 🚀 Features

### For Students
- ✅ View attendance percentage and detailed records
- 📊 Check marks/grades for assessments
- 📄 Access study materials and documents
- ❓ Ask doubts and get answers from teachers
- ✔️ View and complete assigned tasks

### For Teachers
- 📝 Mark student attendance
- 📈 Upload marks for assessments
- 📅 Create and manage events
- 📤 Upload documents for students
- 💬 Answer student questions
- 📋 Assign tasks to students

## 🛠️ Tech Stack

- **Framework**: React Native with Expo
- **Backend**: Firebase (Authentication, Firestore, Storage)
- **UI Library**: React Native Paper
- **Navigation**: React Navigation v6
- **Language**: JavaScript

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- A Firebase project (see setup instructions below)

## 🔧 Installation

### 1. Clone or Download the Project

```bash
cd attendanceappv1
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Firebase Configuration

#### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Your project details:
   - **Project Name**: attendanceappv1
   - **Project ID**: attendance-10120
   - **Project Number**: 362641021587

#### Step 2: Enable Firebase Services

**Authentication:**
1. Go to Authentication > Sign-in method
2. Enable "Email/Password" provider

**Firestore Database:**
1. Go to Firestore Database
2. Click "Create database"
3. Start in **test mode** (for development)
4. Choose a location

**Storage:**
1. Go to Storage
2. Click "Get started"
3. Start in **test mode** (for development)

#### Step 3: Get Firebase Config
1. Go to Project Settings (gear icon)
2. Scroll to "Your apps" section
3. Click "Add app" > Web (</>) icon
4. Register your app
5. Copy the `firebaseConfig` object

#### Step 4: Update Firebase Configuration
Open `src/services/firebaseConfig.js` and replace the placeholders:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",           // Replace this
  authDomain: "attendance-10120.firebaseapp.com",
  projectId: "attendance-10120",
  storageBucket: "attendance-10120.appspot.com",
  messagingSenderId: "362641021587",
  appId: "YOUR_ACTUAL_APP_ID",             // Replace this
};
```

### 4. Firestore Security Rules (Optional for Production)

For development, test mode is fine. For production, update Firestore rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /attendance/{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'teacher';
    }
    match /{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

## 🚀 Running the App

### Start the Development Server

```bash
npx expo start
```

### Run on Different Platforms

- **iOS Simulator**: Press `i` in the terminal
- **Android Emulator**: Press `a` in the terminal
- **Physical Device**: Scan the QR code with Expo Go app
- **Web**: Press `w` in the terminal

### 🌐 Deploy as PWA to Vercel

Your app is ready to deploy as a Progressive Web App!

**Quick Deploy (5 minutes):**
```bash
# 1. Install dependencies
npm install

# 2. Build for web
npm run build

# 3. Push to GitHub
git push origin main

# 4. Deploy to Vercel (connect your GitHub repo)
```

**📱 Users can install your app on their mobile devices!**

See detailed guides:
- **`QUICK_START.md`** - Deploy in 5 minutes
- **`VERCEL_DEPLOYMENT.md`** - Complete deployment guide
- **`PWA_SETUP.md`** - PWA configuration details

**Live Demo:** `https://attendance-app.vercel.app` (after deployment)

## 📱 Usage

### First Time Setup

1. **Sign Up**:
   - Open the app
   - Click "Don't have an account? Sign up"
   - Fill in your details
   - Select role (Student or Teacher)
   - Enter a Class ID (e.g., "CS101")
   - Click "Sign Up"

2. **Login**:
   - Enter your email and password
   - Click "Login"
   - You'll be redirected based on your role

### Student Flow
1. Dashboard shows attendance percentage, events, and todos
2. Navigate to different sections using buttons
3. Ask doubts in the "Ask Doubts" section
4. Mark todos as complete

### Teacher Flow
1. Dashboard shows all available actions
2. Mark attendance for students
3. Upload marks for assessments
4. Create events for the class
5. Upload study materials
6. Answer student questions
7. Assign tasks to students

## 📁 Project Structure

```
attendanceappv1/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AttendanceTile.js
│   │   ├── EventCard.js
│   │   └── TodoItem.js
│   ├── hooks/               # Custom React hooks
│   │   ├── useAuth.js
│   │   └── useFirestoreQuery.js
│   ├── navigation/          # Navigation configuration
│   │   ├── AppNavigator.js
│   │   ├── StudentNavigator.js
│   │   └── TeacherNavigator.js
│   ├── screens/             # App screens
│   │   ├── LoginScreen.js
│   │   ├── SignupScreen.js
│   │   ├── StudentDashboard.js
│   │   ├── TeacherDashboard.js
│   │   └── ... (other screens)
│   └── services/            # Firebase services
│       ├── firebaseConfig.js
│       ├── authService.js
│       ├── firestoreService.js
│       └── storageService.js
├── assets/                  # Images, icons, fonts
├── App.js                   # Main app entry point
├── app.json                 # Expo configuration
├── package.json             # Dependencies
└── README.md               # This file
```

## 🗄️ Firestore Collections

### users
```javascript
{
  uid: string,
  name: string,
  email: string,
  role: "student" | "teacher",
  classId: string,
  createdAt: timestamp
}
```

### attendance
```javascript
{
  classId: string,
  date: string,
  records: [
    { studentId: string, status: "present" | "absent" | "late" }
  ],
  createdAt: timestamp
}
```

### marks
```javascript
{
  classId: string,
  subject: string,
  records: [
    { studentId: string, marks: string }
  ],
  createdAt: timestamp
}
```

### events
```javascript
{
  classId: string,
  title: string,
  description: string,
  date: string,
  createdAt: timestamp
}
```

### documents
```javascript
{
  classId: string,
  uploadedBy: string,
  fileUrl: string,
  name: string,
  type: string,
  createdAt: timestamp
}
```

### doubts
```javascript
{
  classId: string,
  askedBy: string,
  question: string,
  answer: string | null,
  answeredBy: string | null,
  createdAt: timestamp
}
```

### todos
```javascript
{
  classId: string,
  task: string,
  assignedBy: string,
  completedBy: [string],
  createdAt: timestamp
}
```

## 🔐 Authentication Flow

1. User signs up with email/password
2. Firebase Auth creates user account
3. User data stored in Firestore `/users/{uid}`
4. On login, app checks user role
5. User redirected to appropriate dashboard (Student/Teacher)

## 🎨 Customization

### Change Theme Colors
Edit the color values in screen styles:
- Primary: `#1976d2` (Blue)
- Success: `#4caf50` (Green)
- Warning: `#ff9800` (Orange)
- Error: `#f44336` (Red)

### Add New Features
1. Create new screen in `src/screens/`
2. Add route in appropriate navigator
3. Create service functions in `src/services/`
4. Update Firestore collections as needed

## 🐛 Troubleshooting

### Firebase Connection Issues
- Verify `apiKey` and `appId` in `firebaseConfig.js`
- Check Firebase project settings
- Ensure Authentication and Firestore are enabled

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npx expo start -c
```

### Module Not Found
```bash
# Reinstall dependencies
npm install
```

## 📦 Building for Production

### Android APK
```bash
eas build --platform android
```

### iOS IPA
```bash
eas build --platform ios
```

Note: You'll need an Expo account and EAS CLI configured.

## 🤝 Contributing

This is a template project. Feel free to:
- Add new features
- Improve UI/UX
- Fix bugs
- Enhance documentation

## 📄 License

This project is open source and available for educational purposes.

## 📞 Support

For issues or questions:
1. Check Firebase Console for backend issues
2. Review Expo documentation
3. Check React Native Paper docs for UI components

## 🎯 Next Steps

- [ ] Add profile editing functionality
- [ ] Implement push notifications
- [ ] Add data export features
- [ ] Create admin dashboard
- [ ] Add analytics and reporting
- [ ] Implement offline mode
- [ ] Add multi-language support

---

**Built with ❤️ using React Native, Expo, and Firebase**

