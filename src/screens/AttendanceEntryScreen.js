/**
 * AttendanceEntryScreen
 * Allows teachers to mark attendance for students
 */

import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import {
  Title,
  List,
  Button,
  ActivityIndicator,
  Text,
  SegmentedButtons,
} from "react-native-paper";
import { useAuth } from "../hooks/useAuth";
import { createAttendanceSession } from "../services/firestoreService";

const AttendanceEntryScreen = ({ navigation }) => {
  const { userData } = useAuth();
  
  // Mock student data - In production, fetch from Firestore
  const [students] = useState([
    { id: "student1", name: "John Doe" },
    { id: "student2", name: "Jane Smith" },
    { id: "student3", name: "Bob Johnson" },
  ]);
  
  const [attendance, setAttendance] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleStatusChange = (studentId, status) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleSubmit = async () => {
    // Check if all students have attendance marked
    const unmarkedStudents = students.filter(
      (student) => !attendance[student.id]
    );

    if (unmarkedStudents.length > 0) {
      Alert.alert(
        "Incomplete",
        "Please mark attendance for all students",
        [{ text: "OK" }]
      );
      return;
    }

    setSubmitting(true);
    try {
      const records = students.map((student) => ({
        studentId: student.id,
        status: attendance[student.id],
      }));

      await createAttendanceSession(userData.classId, records);
      
      Alert.alert("Success", "Attendance recorded successfully!", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      console.error("Submit attendance error:", error);
      Alert.alert("Error", "Failed to record attendance");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.title}>Mark Attendance</Title>
        <Text style={styles.subtitle}>
          {new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </Text>
      </View>

      <ScrollView style={styles.scrollView}>
        {students.map((student) => (
          <View key={student.id} style={styles.studentItem}>
            <Text style={styles.studentName}>{student.name}</Text>
            <SegmentedButtons
              value={attendance[student.id] || ""}
              onValueChange={(value) => handleStatusChange(student.id, value)}
              buttons={[
                {
                  value: "present",
                  label: "Present",
                  style: attendance[student.id] === "present" && styles.presentButton,
                },
                {
                  value: "absent",
                  label: "Absent",
                  style: attendance[student.id] === "absent" && styles.absentButton,
                },
                {
                  value: "late",
                  label: "Late",
                  style: attendance[student.id] === "late" && styles.lateButton,
                },
              ]}
              style={styles.segmentedButtons}
            />
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          mode="contained"
          onPress={handleSubmit}
          loading={submitting}
          disabled={submitting}
          style={styles.submitButton}
        >
          Submit Attendance
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    padding: 16,
    backgroundColor: "#fff",
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1976d2",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  studentItem: {
    backgroundColor: "#fff",
    padding: 16,
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 8,
    elevation: 1,
  },
  studentName: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#333",
  },
  segmentedButtons: {
    marginTop: 8,
  },
  presentButton: {
    backgroundColor: "#4caf50",
  },
  absentButton: {
    backgroundColor: "#f44336",
  },
  lateButton: {
    backgroundColor: "#ff9800",
  },
  footer: {
    padding: 16,
    backgroundColor: "#fff",
    elevation: 4,
  },
  submitButton: {
    paddingVertical: 6,
  },
});

export default AttendanceEntryScreen;

