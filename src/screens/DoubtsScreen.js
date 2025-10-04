/**
 * DoubtsScreen
 * Allows students to ask questions and view answers
 */

import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Alert,
} from "react-native";
import {
  Title,
  Card,
  TextInput,
  Button,
  ActivityIndicator,
  Text,
  Paragraph,
} from "react-native-paper";
import { useAuth } from "../hooks/useAuth";
import { getDoubtsByClass, askDoubt } from "../services/firestoreService";

const DoubtsScreen = () => {
  const { user, userData } = useAuth();
  const [doubts, setDoubts] = useState([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const loadDoubts = async () => {
    try {
      if (!userData?.classId) return;

      const doubtsData = await getDoubtsByClass(userData.classId);
      setDoubts(doubtsData);
    } catch (error) {
      console.error("Load doubts error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadDoubts();
  }, [userData?.classId]);

  const onRefresh = () => {
    setRefreshing(true);
    loadDoubts();
  };

  const handleAskDoubt = async () => {
    if (!question.trim()) {
      Alert.alert("Error", "Please enter your question");
      return;
    }

    setSubmitting(true);
    try {
      await askDoubt(userData.classId, user.uid, question);
      setQuestion("");
      Alert.alert("Success", "Your question has been submitted!");
      loadDoubts();
    } catch (error) {
      console.error("Ask doubt error:", error);
      Alert.alert("Error", "Failed to submit question");
    } finally {
      setSubmitting(false);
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
        <Title style={styles.title}>Ask Doubts</Title>
      </View>

      {/* Ask Question Form */}
      <Card style={styles.formCard}>
        <Card.Content>
          <TextInput
            label="Your Question"
            value={question}
            onChangeText={setQuestion}
            mode="outlined"
            multiline
            numberOfLines={4}
            style={styles.input}
            disabled={submitting}
          />
          <Button
            mode="contained"
            onPress={handleAskDoubt}
            loading={submitting}
            disabled={submitting}
            style={styles.submitButton}
          >
            Submit Question
          </Button>
        </Card.Content>
      </Card>

      {/* Previous Doubts */}
      <View style={styles.section}>
        <Title style={styles.sectionTitle}>Previous Questions</Title>
        {doubts.length > 0 ? (
          doubts.map((doubt) => (
            <Card key={doubt.id} style={styles.doubtCard}>
              <Card.Content>
                <Text style={styles.questionLabel}>Question:</Text>
                <Paragraph style={styles.questionText}>
                  {doubt.question}
                </Paragraph>
                
                {doubt.answer ? (
                  <>
                    <Text style={styles.answerLabel}>Answer:</Text>
                    <Paragraph style={styles.answerText}>
                      {doubt.answer}
                    </Paragraph>
                  </>
                ) : (
                  <Text style={styles.pendingText}>
                    Waiting for teacher's response...
                  </Text>
                )}
              </Card.Content>
            </Card>
          ))
        ) : (
          <Text style={styles.emptyText}>No questions yet</Text>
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
    padding: 16,
    backgroundColor: "#fff",
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1976d2",
  },
  formCard: {
    margin: 16,
    elevation: 2,
  },
  input: {
    marginBottom: 16,
    backgroundColor: "#fff",
  },
  submitButton: {
    marginTop: 8,
  },
  section: {
    marginTop: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 16,
    marginBottom: 8,
    color: "#333",
  },
  doubtCard: {
    marginVertical: 8,
    marginHorizontal: 16,
    elevation: 2,
  },
  questionLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1976d2",
    marginBottom: 4,
  },
  questionText: {
    fontSize: 14,
    color: "#333",
    marginBottom: 12,
  },
  answerLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#4caf50",
    marginBottom: 4,
  },
  answerText: {
    fontSize: 14,
    color: "#333",
  },
  pendingText: {
    fontSize: 14,
    color: "#ff9800",
    fontStyle: "italic",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginVertical: 20,
    fontSize: 14,
  },
});

export default DoubtsScreen;

