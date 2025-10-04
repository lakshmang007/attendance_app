/**
 * AnswerDoubtsScreen
 * Allows teachers to answer student questions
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
  Chip,
} from "react-native-paper";
import { useAuth } from "../hooks/useAuth";
import { getDoubtsByClass, answerDoubt } from "../services/firestoreService";

const AnswerDoubtsScreen = () => {
  const { user, userData } = useAuth();
  const [doubts, setDoubts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [answeringDoubtId, setAnsweringDoubtId] = useState(null);
  const [answerText, setAnswerText] = useState("");
  const [submitting, setSubmitting] = useState(false);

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

  const handleAnswerDoubt = async (doubtId) => {
    if (!answerText.trim()) {
      Alert.alert("Error", "Please enter an answer");
      return;
    }

    setSubmitting(true);
    try {
      await answerDoubt(doubtId, user.uid, answerText);
      
      setAnswerText("");
      setAnsweringDoubtId(null);
      Alert.alert("Success", "Answer submitted successfully!");
      loadDoubts();
    } catch (error) {
      console.error("Answer doubt error:", error);
      Alert.alert("Error", "Failed to submit answer");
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
        <Title style={styles.title}>Student Doubts</Title>
      </View>

      {doubts.length > 0 ? (
        doubts.map((doubt) => (
          <Card key={doubt.id} style={styles.doubtCard}>
            <Card.Content>
              <View style={styles.statusContainer}>
                <Chip
                  style={[
                    styles.statusChip,
                    doubt.answer ? styles.answeredChip : styles.pendingChip,
                  ]}
                  textStyle={styles.statusText}
                >
                  {doubt.answer ? "ANSWERED" : "PENDING"}
                </Chip>
              </View>

              <Text style={styles.questionLabel}>Question:</Text>
              <Paragraph style={styles.questionText}>
                {doubt.question}
              </Paragraph>

              {doubt.answer ? (
                <>
                  <Text style={styles.answerLabel}>Your Answer:</Text>
                  <Paragraph style={styles.answerText}>
                    {doubt.answer}
                  </Paragraph>
                </>
              ) : (
                <>
                  {answeringDoubtId === doubt.id ? (
                    <>
                      <TextInput
                        label="Your Answer"
                        value={answerText}
                        onChangeText={setAnswerText}
                        mode="outlined"
                        multiline
                        numberOfLines={4}
                        style={styles.input}
                        disabled={submitting}
                      />
                      <View style={styles.buttonContainer}>
                        <Button
                          mode="outlined"
                          onPress={() => {
                            setAnsweringDoubtId(null);
                            setAnswerText("");
                          }}
                          style={styles.button}
                          disabled={submitting}
                        >
                          Cancel
                        </Button>
                        <Button
                          mode="contained"
                          onPress={() => handleAnswerDoubt(doubt.id)}
                          style={styles.button}
                          loading={submitting}
                          disabled={submitting}
                        >
                          Submit
                        </Button>
                      </View>
                    </>
                  ) : (
                    <Button
                      mode="contained"
                      onPress={() => setAnsweringDoubtId(doubt.id)}
                      style={styles.answerButton}
                    >
                      Answer This Question
                    </Button>
                  )}
                </>
              )}
            </Card.Content>
          </Card>
        ))
      ) : (
        <Text style={styles.emptyText}>No doubts from students yet</Text>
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
  doubtCard: {
    marginVertical: 8,
    marginHorizontal: 16,
    elevation: 2,
  },
  statusContainer: {
    alignItems: "flex-end",
    marginBottom: 8,
  },
  statusChip: {
    height: 28,
  },
  statusText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
  answeredChip: {
    backgroundColor: "#4caf50",
  },
  pendingChip: {
    backgroundColor: "#ff9800",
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
  input: {
    marginTop: 8,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  button: {
    marginLeft: 8,
  },
  answerButton: {
    marginTop: 8,
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginVertical: 40,
    fontSize: 16,
  },
});

export default AnswerDoubtsScreen;

