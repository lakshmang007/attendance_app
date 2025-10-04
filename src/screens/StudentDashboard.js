/**
 * StudentDashboard
 * Main dashboard for students showing attendance, events, and todos
 */

import React, { useState, useEffect } from "react";
import { View, StyleSheet, ScrollView, RefreshControl } from "react-native";
import { Title, Button, ActivityIndicator, Text } from "react-native-paper";
import { useAuth } from "../hooks/useAuth";
import AttendanceTile from "../components/AttendanceTile";
import EventCard from "../components/EventCard";
import TodoItem from "../components/TodoItem";
import {
  getStudentAttendancePercentage,
  getEventsByClass,
  getTodosByClass,
  completeTodo,
} from "../services/firestoreService";
import { logOut } from "../services/authService";

const StudentDashboard = ({ navigation }) => {
  const { user, userData } = useAuth();
  const [attendancePercentage, setAttendancePercentage] = useState(0);
  const [events, setEvents] = useState([]);
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      if (!userData?.classId || !user?.uid) return;

      // Load attendance percentage
      const percentage = await getStudentAttendancePercentage(
        userData.classId,
        user.uid
      );
      setAttendancePercentage(percentage);

      // Load events
      const eventsData = await getEventsByClass(userData.classId);
      setEvents(eventsData.slice(0, 3)); // Show only 3 recent events

      // Load todos
      const todosData = await getTodosByClass(userData.classId);
      setTodos(todosData);
    } catch (error) {
      console.error("Load data error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [userData?.classId, user?.uid]);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const handleToggleTodo = async (todoId) => {
    try {
      await completeTodo(todoId, user.uid);
      loadData(); // Refresh data
    } catch (error) {
      console.error("Toggle todo error:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await logOut();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Title style={styles.welcomeText}>
          Welcome, {userData?.name || "Student"}!
        </Title>
        <Button mode="text" onPress={handleLogout} compact>
          Logout
        </Button>
      </View>

      {/* Attendance Section */}
      <AttendanceTile percentage={attendancePercentage} />

      {/* Quick Actions */}
      <View style={styles.actionsContainer}>
        <Button
          mode="contained"
          onPress={() => navigation.navigate("Attendance")}
          style={styles.actionButton}
        >
          View Attendance
        </Button>
        <Button
          mode="contained"
          onPress={() => navigation.navigate("Marks")}
          style={styles.actionButton}
        >
          View Marks
        </Button>
        <Button
          mode="contained"
          onPress={() => navigation.navigate("Documents")}
          style={styles.actionButton}
        >
          Documents
        </Button>
        <Button
          mode="contained"
          onPress={() => navigation.navigate("Doubts")}
          style={styles.actionButton}
        >
          Ask Doubts
        </Button>
      </View>

      {/* Recent Events */}
      <View style={styles.section}>
        <Title style={styles.sectionTitle}>Recent Events</Title>
        {events.length > 0 ? (
          events.map((event) => <EventCard key={event.id} event={event} />)
        ) : (
          <Text style={styles.emptyText}>No events available</Text>
        )}
      </View>

      {/* Todos */}
      <View style={styles.section}>
        <Title style={styles.sectionTitle}>To-Do List</Title>
        {todos.length > 0 ? (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              userId={user.uid}
              onToggle={handleToggleTodo}
            />
          ))
        ) : (
          <Text style={styles.emptyText}>No tasks available</Text>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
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
  actionsContainer: {
    padding: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  actionButton: {
    width: "48%",
    marginBottom: 12,
  },
  section: {
    marginTop: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 16,
    marginBottom: 8,
    color: "#333",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginVertical: 20,
    fontSize: 14,
  },
});

export default StudentDashboard;

