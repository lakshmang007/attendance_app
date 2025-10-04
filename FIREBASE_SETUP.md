# 🔥 Firebase Setup Instructions

Detailed guide for setting up Firebase for the Attendance App.

## Project Information

- **Project Name**: attendanceappv1
- **Project ID**: attendance-10120
- **Project Number**: 362641021587

## 1. Firebase Authentication Setup

### Enable Email/Password Authentication

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: **attendance-10120**
3. Navigate to **Authentication** > **Sign-in method**
4. Click on **Email/Password**
5. Toggle **Enable**
6. Click **Save**

### Optional: Email Verification

To enable email verification:
1. In Authentication settings
2. Toggle **Email verification**
3. Customize email templates if needed

## 2. Firestore Database Setup

### Create Database

1. Navigate to **Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (for development)
4. Select location (choose closest to your users)
5. Click **Enable**

### Test Mode Rules (Development)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.time < timestamp.date(2025, 12, 31);
    }
  }
}
```

### Production Rules (Recommended)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Attendance collection
    match /attendance/{sessionId} {
      allow read: if request.auth != null;
      allow create, update: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'teacher';
      allow delete: if false;
    }
    
    // Marks collection
    match /marks/{assessmentId} {
      allow read: if request.auth != null;
      allow create, update: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'teacher';
      allow delete: if false;
    }
    
    // Events collection
    match /events/{eventId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'teacher';
    }
    
    // Documents collection
    match /documents/{docId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'teacher';
      allow update, delete: if request.auth != null && 
        resource.data.uploadedBy == request.auth.uid;
    }
    
    // Doubts collection
    match /doubts/{doubtId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'student';
      allow update: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'teacher';
      allow delete: if false;
    }
    
    // Todos collection
    match /todos/{todoId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'teacher';
      allow update: if request.auth != null;
      allow delete: if request.auth != null && 
        resource.data.assignedBy == request.auth.uid;
    }
    
    // Classes collection (optional)
    match /classes/{classId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'teacher';
    }
  }
}
```

### Create Indexes (Optional for Performance)

Go to **Firestore** > **Indexes** and create composite indexes:

1. **Attendance by Class and Date**
   - Collection: `attendance`
   - Fields: `classId` (Ascending), `createdAt` (Descending)

2. **Marks by Class**
   - Collection: `marks`
   - Fields: `classId` (Ascending), `createdAt` (Descending)

3. **Events by Class**
   - Collection: `events`
   - Fields: `classId` (Ascending), `createdAt` (Descending)

## 3. Firebase Storage Setup

### Enable Storage

1. Navigate to **Storage**
2. Click **Get started**
3. Choose **Start in test mode** (for development)
4. Click **Done**

### Test Mode Rules (Development)

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if request.time < timestamp.date(2025, 12, 31);
    }
  }
}
```

### Production Rules (Recommended)

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    
    // Documents folder
    match /documents/{classId}/{fileName} {
      // Anyone authenticated can read
      allow read: if request.auth != null;
      
      // Only teachers can upload
      allow write: if request.auth != null && 
        firestore.get(/databases/(default)/documents/users/$(request.auth.uid)).data.role == 'teacher';
    }
    
    // Prevent access to other paths
    match /{allPaths=**} {
      allow read, write: if false;
    }
  }
}
```

## 4. Get Firebase Configuration

### Web App Configuration

1. Go to **Project Settings** (gear icon)
2. Scroll to **Your apps** section
3. If no web app exists:
   - Click **Add app** > **Web** (</>)
   - Enter app nickname: "Attendance App Web"
   - Click **Register app**
4. Copy the `firebaseConfig` object

### Configuration Object

You'll get something like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC1234567890abcdefghijklmnopqrst",
  authDomain: "attendance-10120.firebaseapp.com",
  projectId: "attendance-10120",
  storageBucket: "attendance-10120.appspot.com",
  messagingSenderId: "362641021587",
  appId: "1:362641021587:web:abc123def456",
  measurementId: "G-XXXXXXXXXX" // Optional
};
```

### Update App Configuration

Paste these values into `src/services/firebaseConfig.js`:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",           // Replace
  authDomain: "attendance-10120.firebaseapp.com",
  projectId: "attendance-10120",
  storageBucket: "attendance-10120.appspot.com",
  messagingSenderId: "362641021587",
  appId: "YOUR_ACTUAL_APP_ID",             // Replace
};
```

## 5. Optional: Cloud Messaging (Push Notifications)

### Enable Cloud Messaging

1. Go to **Project Settings** > **Cloud Messaging**
2. Note your **Server Key** and **Sender ID**
3. For mobile apps, you'll need to configure:
   - iOS: APNs certificates
   - Android: google-services.json

### Implementation (Future Enhancement)

```javascript
import { getMessaging, getToken } from "firebase/messaging";

const messaging = getMessaging(app);
const token = await getToken(messaging);
```

## 6. Monitoring and Analytics

### Enable Analytics (Optional)

1. Go to **Analytics** > **Dashboard**
2. Click **Enable Google Analytics**
3. Select or create Analytics account
4. Click **Enable Analytics**

### View Usage

Monitor your app usage:
- **Authentication**: User sign-ups and logins
- **Firestore**: Read/write operations
- **Storage**: Upload/download bandwidth

## 7. Security Checklist

Before going to production:

- [ ] Update Firestore rules from test mode
- [ ] Update Storage rules from test mode
- [ ] Enable email verification
- [ ] Set up password reset flow
- [ ] Configure authorized domains
- [ ] Set up billing alerts
- [ ] Enable App Check (optional)
- [ ] Review security rules regularly

## 8. Billing and Quotas

### Free Tier Limits (Spark Plan)

- **Authentication**: Unlimited
- **Firestore**: 
  - 50K reads/day
  - 20K writes/day
  - 1 GB storage
- **Storage**: 
  - 5 GB storage
  - 1 GB/day downloads

### Upgrade to Blaze Plan

For production apps with more users:
1. Go to **Project Settings** > **Usage and billing**
2. Click **Modify plan**
3. Select **Blaze (Pay as you go)**
4. Set up billing account

## 9. Testing Firebase Connection

### Test Authentication

```javascript
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebaseConfig";

const testAuth = async () => {
  try {
    await signInWithEmailAndPassword(auth, "test@test.com", "password");
    console.log("✅ Firebase Auth working!");
  } catch (error) {
    console.error("❌ Firebase Auth error:", error);
  }
};
```

### Test Firestore

```javascript
import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebaseConfig";

const testFirestore = async () => {
  try {
    await addDoc(collection(db, "test"), { message: "Hello" });
    console.log("✅ Firestore working!");
  } catch (error) {
    console.error("❌ Firestore error:", error);
  }
};
```

## 10. Troubleshooting

### Common Issues

**Issue**: "Firebase: Error (auth/api-key-not-valid)"
- **Solution**: Check that `apiKey` is correct in `firebaseConfig.js`

**Issue**: "Missing or insufficient permissions"
- **Solution**: Update Firestore rules or use test mode

**Issue**: "Storage upload fails"
- **Solution**: Enable Storage and check rules

**Issue**: "CORS error in web"
- **Solution**: Add your domain to authorized domains in Firebase Console

## 📚 Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Storage Security Rules](https://firebase.google.com/docs/storage/security)
- [Firebase Pricing](https://firebase.google.com/pricing)

---

**Ready to code?** Go back to `README.md` for app setup instructions.

