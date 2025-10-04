/**
 * Firebase Configuration
 *
 * Uses environment variables for secure configuration
 *
 * For local development:
 * 1. Create a .env file in the root directory
 * 2. Add your Firebase credentials:
 *    EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
 *    EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
 *
 * For Vercel deployment:
 * 1. Go to Vercel Dashboard > Your Project > Settings > Environment Variables
 * 2. Add the same variables there
 *
 * To get these values:
 * 1. Go to Firebase Console: https://console.firebase.google.com/
 * 2. Select project: attendance-10120
 * 3. Go to Project Settings > General
 * 4. Scroll to "Your apps" section
 * 5. Copy the config values
 */

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Get environment variables (works in both Expo and web)
const getEnvVar = (key, fallback = '') => {
  // For Expo (mobile)
  if (typeof process !== 'undefined' && process.env && process.env[key]) {
    return process.env[key];
  }
  // For web build
  if (typeof window !== 'undefined' && window.ENV && window.ENV[key]) {
    return window.ENV[key];
  }
  return fallback;
};

const firebaseConfig = {
  apiKey: getEnvVar('EXPO_PUBLIC_FIREBASE_API_KEY', 'YOUR_API_KEY'),
  authDomain: getEnvVar('EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN', 'attendance-10120.firebaseapp.com'),
  projectId: getEnvVar('EXPO_PUBLIC_FIREBASE_PROJECT_ID', 'attendance-10120'),
  storageBucket: getEnvVar('EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET', 'attendance-10120.appspot.com'),
  messagingSenderId: getEnvVar('EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID', '362641021587'),
  appId: getEnvVar('EXPO_PUBLIC_FIREBASE_APP_ID', 'YOUR_APP_ID'),
};

// Validate configuration
if (firebaseConfig.apiKey === 'YOUR_API_KEY' || firebaseConfig.appId === 'YOUR_APP_ID') {
  console.warn('⚠️ Firebase not configured! Please set environment variables.');
  console.warn('See src/services/firebaseConfig.js for instructions.');
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

