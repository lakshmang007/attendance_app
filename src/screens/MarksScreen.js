/**
 * MarksScreen
 * Shows marks/grades for students
 */

import React, { useState, useEffect } from "react";
import { View, StyleSheet, ScrollView, RefreshControl } from "react-native";
import {
  Title,
  Card,
  DataTable,
  ActivityIndicator,
  Text,
} from "react-native-paper";
import { useAuth } from "../hooks/useAuth";
import { getMarksByClass } from "../services/firestoreService";

const MarksScreen = () => {
  const { user, userData } = useAuth();
  const [marksData, setMarksData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadMarks = async () => {
    try {
      if (!userData?.classId || !user?.uid) return;

      const marks = await getMarksByClass(userData.classId);
      
      // Filter marks for current student
      const studentMarks = marks.map((assessment) => {
        const studentRecord = assessment.records.find(
          (r) => r.studentId === user.uid
        );
        return {
          id: assessment.id,
          subject: assessment.subject,
          marks: studentRecord?.marks || "N/A",
          date: assessment.createdAt,
        };
      });

      setMarksData(studentMarks);
    } catch (error) {
      console.error("Load marks error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadMarks();
  }, [userData?.classId, user?.uid]);

  const onRefresh = () => {
    setRefreshing(true);
    loadMarks();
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
        <Title style={styles.title}>My Marks</Title>
      </View>

      {marksData.length > 0 ? (
        <Card style={styles.card}>
          <DataTable>
            <DataTable.Header>
              <DataTable.Title>Subject</DataTable.Title>
              <DataTable.Title numeric>Marks</DataTable.Title>
            </DataTable.Header>

            {marksData.map((item) => (
              <DataTable.Row key={item.id}>
                <DataTable.Cell>{item.subject}</DataTable.Cell>
                <DataTable.Cell numeric>{item.marks}</DataTable.Cell>
              </DataTable.Row>
            ))}
          </DataTable>
        </Card>
      ) : (
        <Text style={styles.emptyText}>No marks available</Text>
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
  card: {
    margin: 16,
    elevation: 2,
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginVertical: 40,
    fontSize: 16,
  },
});

export default MarksScreen;

