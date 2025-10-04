/**
 * AssignTodoScreen
 * Allows teachers to create todo tasks for students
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
  Card,
  Text,
} from "react-native-paper";
import { useAuth } from "../hooks/useAuth";
import { createTodo } from "../services/firestoreService";

const AssignTodoScreen = ({ navigation }) => {
  const { user, userData } = useAuth();
  const [task, setTask] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleAssignTodo = async () => {
    if (!task.trim()) {
      Alert.alert("Error", "Please enter a task");
      return;
    }

    setSubmitting(true);
    try {
      await createTodo(userData.classId, task, user.uid);
      
      Alert.alert("Success", "Task assigned successfully!", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      console.error("Assign todo error:", error);
      Alert.alert("Error", "Failed to assign task");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.title}>Assign To-Do</Title>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.infoText}>
              Create a task for all students in your class. Students will be able
              to mark it as complete once they finish.
            </Text>
          </Card.Content>
        </Card>

        <TextInput
          label="Task Description"
          value={task}
          onChangeText={setTask}
          mode="outlined"
          multiline
          numberOfLines={6}
          style={styles.input}
          disabled={submitting}
          placeholder="e.g., Complete Chapter 5 exercises, Submit assignment by Friday"
        />

        <Button
          mode="contained"
          onPress={handleAssignTodo}
          style={styles.submitButton}
          loading={submitting}
          disabled={submitting}
        >
          Assign Task
        </Button>
      </ScrollView>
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
  content: {
    padding: 16,
  },
  card: {
    marginBottom: 24,
    elevation: 2,
  },
  infoText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  input: {
    marginBottom: 24,
    backgroundColor: "#fff",
  },
  submitButton: {
    paddingVertical: 6,
  },
});

export default AssignTodoScreen;

