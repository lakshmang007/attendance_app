/**
 * useAuth Hook
 * Manages authentication state and user data
 */

import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../services/firebaseConfig";
import { getUserRole } from "../services/authService";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Subscribe to auth state changes
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          setUser(firebaseUser);
          
          // Fetch user data from Firestore
          const userDoc = await getUserRole(firebaseUser.uid);
          setUserData(userDoc);
        } else {
          setUser(null);
          setUserData(null);
        }
      } catch (err) {
        console.error("Auth state change error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    });

    // Cleanup subscription
    return () => unsubscribe();
  }, []);

  return {
    user,
    userData,
    loading,
    error,
    isAuthenticated: !!user,
    isStudent: userData?.role === "student",
    isTeacher: userData?.role === "teacher",
  };
};

