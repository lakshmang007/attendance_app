/**
 * Firestore Service
 * Handles all Firestore database operations
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebaseConfig";

// ==================== ATTENDANCE ====================

/**
 * Create attendance session
 * @param {string} classId - Class ID
 * @param {Array} records - Array of {studentId, status}
 * @returns {Promise<string>} Session ID
 */
export const createAttendanceSession = async (classId, records) => {
  try {
    const docRef = await addDoc(collection(db, "attendance"), {
      classId,
      date: new Date().toISOString(),
      records,
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Create attendance error:", error);
    throw error;
  }
};

/**
 * Get attendance records for a class
 * @param {string} classId - Class ID
 * @returns {Promise<Array>} Attendance records
 */
export const getAttendanceByClass = async (classId) => {
  try {
    const q = query(
      collection(db, "attendance"),
      where("classId", "==", classId),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Get attendance error:", error);
    throw error;
  }
};

/**
 * Get attendance percentage for a student
 * @param {string} classId - Class ID
 * @param {string} studentId - Student ID
 * @returns {Promise<number>} Attendance percentage
 */
export const getStudentAttendancePercentage = async (classId, studentId) => {
  try {
    const records = await getAttendanceByClass(classId);
    let present = 0;
    let total = 0;

    records.forEach((session) => {
      const studentRecord = session.records.find((r) => r.studentId === studentId);
      if (studentRecord) {
        total++;
        if (studentRecord.status === "present") present++;
      }
    });

    return total > 0 ? Math.round((present / total) * 100) : 0;
  } catch (error) {
    console.error("Get attendance percentage error:", error);
    throw error;
  }
};

// ==================== MARKS ====================

/**
 * Upload marks for an assessment
 * @param {string} classId - Class ID
 * @param {string} subject - Subject name
 * @param {Array} records - Array of {studentId, marks}
 * @returns {Promise<string>} Assessment ID
 */
export const uploadMarks = async (classId, subject, records) => {
  try {
    const docRef = await addDoc(collection(db, "marks"), {
      classId,
      subject,
      records,
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Upload marks error:", error);
    throw error;
  }
};

/**
 * Get marks for a class
 * @param {string} classId - Class ID
 * @returns {Promise<Array>} Marks records
 */
export const getMarksByClass = async (classId) => {
  try {
    const q = query(
      collection(db, "marks"),
      where("classId", "==", classId),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Get marks error:", error);
    throw error;
  }
};

// ==================== EVENTS ====================

/**
 * Create an event
 * @param {string} classId - Class ID
 * @param {string} title - Event title
 * @param {string} description - Event description
 * @param {string} date - Event date
 * @returns {Promise<string>} Event ID
 */
export const createEvent = async (classId, title, description, date) => {
  try {
    const docRef = await addDoc(collection(db, "events"), {
      classId,
      title,
      description,
      date,
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Create event error:", error);
    throw error;
  }
};

/**
 * Get events for a class
 * @param {string} classId - Class ID
 * @returns {Promise<Array>} Events
 */
export const getEventsByClass = async (classId) => {
  try {
    const q = query(
      collection(db, "events"),
      where("classId", "==", classId),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Get events error:", error);
    throw error;
  }
};

/**
 * Delete an event
 * @param {string} eventId - Event ID
 * @returns {Promise<void>}
 */
export const deleteEvent = async (eventId) => {
  try {
    await deleteDoc(doc(db, "events", eventId));
  } catch (error) {
    console.error("Delete event error:", error);
    throw error;
  }
};

// ==================== DOCUMENTS ====================

/**
 * Create document record
 * @param {string} classId - Class ID
 * @param {string} uploadedBy - User ID who uploaded
 * @param {string} fileUrl - Storage URL
 * @param {string} name - File name
 * @param {string} type - File type
 * @returns {Promise<string>} Document ID
 */
export const createDocument = async (classId, uploadedBy, fileUrl, name, type) => {
  try {
    const docRef = await addDoc(collection(db, "documents"), {
      classId,
      uploadedBy,
      fileUrl,
      name,
      type,
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Create document error:", error);
    throw error;
  }
};

/**
 * Get documents for a class
 * @param {string} classId - Class ID
 * @returns {Promise<Array>} Documents
 */
export const getDocumentsByClass = async (classId) => {
  try {
    const q = query(
      collection(db, "documents"),
      where("classId", "==", classId),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Get documents error:", error);
    throw error;
  }
};

// ==================== DOUBTS ====================

/**
 * Ask a doubt
 * @param {string} classId - Class ID
 * @param {string} askedBy - Student ID
 * @param {string} question - Question text
 * @returns {Promise<string>} Doubt ID
 */
export const askDoubt = async (classId, askedBy, question) => {
  try {
    const docRef = await addDoc(collection(db, "doubts"), {
      classId,
      askedBy,
      question,
      answer: null,
      answeredBy: null,
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Ask doubt error:", error);
    throw error;
  }
};

/**
 * Answer a doubt
 * @param {string} doubtId - Doubt ID
 * @param {string} answeredBy - Teacher ID
 * @param {string} answer - Answer text
 * @returns {Promise<void>}
 */
export const answerDoubt = async (doubtId, answeredBy, answer) => {
  try {
    await updateDoc(doc(db, "doubts", doubtId), {
      answer,
      answeredBy,
      answeredAt: Timestamp.now(),
    });
  } catch (error) {
    console.error("Answer doubt error:", error);
    throw error;
  }
};

/**
 * Get doubts for a class
 * @param {string} classId - Class ID
 * @returns {Promise<Array>} Doubts
 */
export const getDoubtsByClass = async (classId) => {
  try {
    const q = query(
      collection(db, "doubts"),
      where("classId", "==", classId),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Get doubts error:", error);
    throw error;
  }
};

// ==================== TODOS ====================

/**
 * Create a todo
 * @param {string} classId - Class ID
 * @param {string} task - Task description
 * @param {string} assignedBy - Teacher ID
 * @returns {Promise<string>} Todo ID
 */
export const createTodo = async (classId, task, assignedBy) => {
  try {
    const docRef = await addDoc(collection(db, "todos"), {
      classId,
      task,
      assignedBy,
      completedBy: [],
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Create todo error:", error);
    throw error;
  }
};

/**
 * Mark todo as complete
 * @param {string} todoId - Todo ID
 * @param {string} studentId - Student ID
 * @returns {Promise<void>}
 */
export const completeTodo = async (todoId, studentId) => {
  try {
    const todoRef = doc(db, "todos", todoId);
    const todoDoc = await getDoc(todoRef);
    
    if (todoDoc.exists()) {
      const completedBy = todoDoc.data().completedBy || [];
      if (!completedBy.includes(studentId)) {
        completedBy.push(studentId);
        await updateDoc(todoRef, { completedBy });
      }
    }
  } catch (error) {
    console.error("Complete todo error:", error);
    throw error;
  }
};

/**
 * Get todos for a class
 * @param {string} classId - Class ID
 * @returns {Promise<Array>} Todos
 */
export const getTodosByClass = async (classId) => {
  try {
    const q = query(
      collection(db, "todos"),
      where("classId", "==", classId),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Get todos error:", error);
    throw error;
  }
};

