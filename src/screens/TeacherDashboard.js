/**
 * TeacherDashboard
 * Main dashboard for teachers with quick actions
 */

import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { Title, Button, Card, Text } from "react-native-paper";
import { useAuth } from "../hooks/useAuth";
import { logOut } from "../services/authService";

const TeacherDashboard = ({ navigation }) => {
  const { userData } = useAuth();

  const handleLogout = async () => {
    try {
      await logOut();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const menuItems = [
    {
      title: "Mark Attendance",
      description: "Record student attendance",
      icon: "clipboard-check",
      route: "AttendanceEntry",
      color: "#4caf50",
    },
    {
      title: "Upload Marks",
      description: "Add assessment marks",
      icon: "file-document-edit",
      route: "UploadMarks",
      color: "#2196f3",
    },
    {
      title: "Manage Events",
      description: "Create and manage events",
      icon: "calendar",
      route: "ManageEvents",
      color: "#ff9800",
    },
    {
      title: "Upload Documents",
      description: "Share study materials",
      icon: "file-upload",
      route: "UploadDocuments",
      color: "#9c27b0",
    },
    {
      title: "Answer Doubts",
      description: "Respond to student questions",
      icon: "comment-question",
      route: "AnswerDoubts",
      color: "#f44336",
    },
    {
      title: "Assign To-Do",
      description: "Create tasks for students",
      icon: "format-list-checks",
      route: "AssignTodo",
      color: "#00bcd4",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.welcomeText}>
          Welcome, {userData?.name || "Teacher"}!
        </Title>
        <Button mode="text" onPress={handleLogout} compact>
          Logout
        </Button>
      </View>

      <Card style={styles.infoCard}>
        <Card.Content>
          <Text style={styles.infoText}>Class ID: {userData?.classId}</Text>
          <Text style={styles.infoText}>Role: Teacher</Text>
        </Card.Content>
      </Card>

      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <Card
            key={index}
            style={styles.menuCard}
            onPress={() => navigation.navigate(item.route)}
          >
            <Card.Content style={styles.menuContent}>
              <View style={styles.menuTextContainer}>
                <Title style={styles.menuTitle}>{item.title}</Title>
                <Text style={styles.menuDescription}>{item.description}</Text>
              </View>
            </Card.Content>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    elevation: 2,
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1976d2",
  },
  infoCard: {
    margin: 16,
    elevation: 2,
    backgroundColor: "#e3f2fd",
  },
  infoText: {
    fontSize: 16,
    marginVertical: 4,
    color: "#333",
  },
  menuContainer: {
    padding: 8,
  },
  menuCard: {
    marginVertical: 8,
    marginHorizontal: 8,
    elevation: 2,
  },
  menuContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1976d2",
  },
  menuDescription: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
});

export default TeacherDashboard;

