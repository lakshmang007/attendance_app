/**
 * Storage Service
 * Handles Firebase Storage operations for file uploads
 */

import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { storage } from "./firebaseConfig";

/**
 * Upload a file to Firebase Storage
 * @param {Blob|File} file - File to upload
 * @param {string} path - Storage path (e.g., 'documents/classId/filename')
 * @returns {Promise<string>} Download URL
 */
export const uploadFile = async (file, path) => {
  try {
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return downloadURL;
  } catch (error) {
    console.error("Upload file error:", error);
    throw error;
  }
};

/**
 * Delete a file from Firebase Storage
 * @param {string} path - Storage path
 * @returns {Promise<void>}
 */
export const deleteFile = async (path) => {
  try {
    const storageRef = ref(storage, path);
    await deleteObject(storageRef);
  } catch (error) {
    console.error("Delete file error:", error);
    throw error;
  }
};

/**
 * Upload document for a class
 * @param {Blob|File} file - File to upload
 * @param {string} classId - Class ID
 * @param {string} fileName - File name
 * @returns {Promise<string>} Download URL
 */
export const uploadClassDocument = async (file, classId, fileName) => {
  const path = `documents/${classId}/${Date.now()}_${fileName}`;
  return uploadFile(file, path);
};

