/**
 * useFirestoreQuery Hook
 * Generic hook for Firestore queries with real-time updates
 */

import { useState, useEffect } from "react";
import { collection, query, onSnapshot } from "firebase/firestore";
import { db } from "../services/firebaseConfig";

/**
 * Hook for real-time Firestore queries
 * @param {string} collectionName - Firestore collection name
 * @param {Array} queryConstraints - Array of query constraints (where, orderBy, etc.)
 * @returns {Object} { data, loading, error }
 */
export const useFirestoreQuery = (collectionName, queryConstraints = []) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!collectionName) {
      setLoading(false);
      return;
    }

    try {
      // Create query with constraints
      const collectionRef = collection(db, collectionName);
      const q = queryConstraints.length > 0 
        ? query(collectionRef, ...queryConstraints)
        : collectionRef;

      // Subscribe to real-time updates
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const documents = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          setData(documents);
          setLoading(false);
        },
        (err) => {
          console.error("Firestore query error:", err);
          setError(err.message);
          setLoading(false);
        }
      );

      // Cleanup subscription
      return () => unsubscribe();
    } catch (err) {
      console.error("Query setup error:", err);
      setError(err.message);
      setLoading(false);
    }
  }, [collectionName, JSON.stringify(queryConstraints)]);

  return { data, loading, error };
};

