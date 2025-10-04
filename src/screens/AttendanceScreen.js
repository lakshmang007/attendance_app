/**
 * AttendanceScreen
 * Shows detailed attendance records for students
 */

import React, { useState, useEffect } from "react";
import { View, StyleSheet, ScrollView, RefreshControl } from "react-native";
import { Title, List, ActivityIndicator, Text, Chip } from "react-native-paper";
import { useAuth } from "../hooks/useAuth";
import { getAttendanceByClass } from "../services/firestoreService";

const AttendanceScreen = () => {
  const { user, userData } = useAuth();
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadAttendance = async () => {
    try {
      if (!userData?.classId || !user?.uid) return;

      const records = await getAttendanceByClass(userData.classId);
      
      // Filter records for current student
      const studentRecords = records.map((session) => {
        const studentRecord = session.records.find(
          (r) => r.studentId === user.uid
        );
        return {
          id: session.id,
          date: session.date,
          status: studentRecord?.status || "absent",
        };
      });

      setAttendanceRecords(studentRecords);
    } catch (error) {
      console.error("Load attendance error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadAttendance();
  }, [userData?.classId, user?.uid]);

  const onRefresh = () => {
    setRefreshing(true);
    loadAttendance();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "present":
        return "#4caf50";
      case "absent":
        return "#f44336";
      case "late":
        return "#ff9800";
      default:
        return "#999";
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
        <Title style={styles.title}>Attendance Records</Title>
      </View>

      {attendanceRecords.length > 0 ? (
        attendanceRecords.map((record) => (
          <List.Item
            key={record.id}
            title={formatDate(record.date)}
            right={() => (
              <Chip
                style={[
                  styles.statusChip,
                  { backgroundColor: getStatusColor(record.status) },
                ]}
                textStyle={styles.statusText}
              >
                {record.status.toUpperCase()}
              </Chip>
            )}
            style={styles.listItem}
          />
        ))
      ) : (
        <Text style={styles.emptyText}>No attendance records available</Text>
      )}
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
    padding: 16,
    backgroundColor: "#fff",
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1976d2",
  },
  listItem: {
    backgroundColor: "#fff",
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 8,
    elevation: 1,
  },
  statusChip: {
    marginRight: 8,
  },
  statusText: {
    color: "#fff",
    fontWeight: "bold",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginVertical: 40,
    fontSize: 16,
  },
});

export default AttendanceScreen;

