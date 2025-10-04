/**
 * UploadMarksScreen
 * Allows teachers to upload marks for assessments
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
  TextInput,
  Button,
  ActivityIndicator,
  Text,
} from "react-native-paper";
import { useAuth } from "../hooks/useAuth";
import { uploadMarks } from "../services/firestoreService";

const UploadMarksScreen = ({ navigation }) => {
  const { userData } = useAuth();
  
  // Mock student data - In production, fetch from Firestore
  const [students] = useState([
    { id: "student1", name: "John Doe" },
    { id: "student2", name: "Jane Smith" },
    { id: "student3", name: "Bob Johnson" },
  ]);
  
  const [subject, setSubject] = useState("");
  const [marks, setMarks] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleMarksChange = (studentId, value) => {
    setMarks((prev) => ({
      ...prev,
      [studentId]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!subject.trim()) {
      Alert.alert("Error", "Please enter subject name");
      return;
    }

    // Check if all students have marks entered
    const unmarkedStudents = students.filter(
      (student) => !marks[student.id] || marks[student.id].trim() === ""
    );

    if (unmarkedStudents.length > 0) {
      Alert.alert(
        "Incomplete",
        "Please enter marks for all students",
        [{ text: "OK" }]
      );
      return;
    }

    setSubmitting(true);
    try {
      const records = students.map((student) => ({
        studentId: student.id,
        marks: marks[student.id],
      }));

      await uploadMarks(userData.classId, subject, records);
      
      Alert.alert("Success", "Marks uploaded successfully!", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      console.error("Upload marks error:", error);
      Alert.alert("Error", "Failed to upload marks");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.title}>Upload Marks</Title>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.formSection}>
          <TextInput
            label="Subject"
            value={subject}
            onChangeText={setSubject}
            mode="outlined"
            style={styles.subjectInput}
            disabled={submitting}
            placeholder="e.g., Mathematics, Physics"
          />
        </View>

        <View style={styles.marksSection}>
          <Text style={styles.sectionTitle}>Enter Marks</Text>
          {students.map((student) => (
            <View key={student.id} style={styles.studentItem}>
              <Text style={styles.studentName}>{student.name}</Text>
              <TextInput
                value={marks[student.id] || ""}
                onChangeText={(value) => handleMarksChange(student.id, value)}
                mode="outlined"
                keyboardType="numeric"
                style={styles.marksInput}
                disabled={submitting}
                placeholder="0-100"
              />
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          mode="contained"
          onPress={handleSubmit}
          loading={submitting}
          disabled={submitting}
          style={styles.submitButton}
        >
          Upload Marks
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
  scrollView: {
    flex: 1,
  },
  formSection: {
    padding: 16,
  },
  subjectInput: {
    backgroundColor: "#fff",
  },
  marksSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#333",
  },
  studentItem: {
    backgroundColor: "#fff",
    padding: 16,
    marginVertical: 4,
    borderRadius: 8,
    elevation: 1,
  },
  studentName: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  marksInput: {
    backgroundColor: "#fff",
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

export default UploadMarksScreen;

