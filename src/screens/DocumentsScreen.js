/**
 * DocumentsScreen
 * Shows documents uploaded by teachers
 */

import React, { useState, useEffect } from "react";
import { View, StyleSheet, ScrollView, RefreshControl, Linking, Alert } from "react-native";
import { Title, List, ActivityIndicator, Text, IconButton } from "react-native-paper";
import { useAuth } from "../hooks/useAuth";
import { getDocumentsByClass } from "../services/firestoreService";

const DocumentsScreen = () => {
  const { userData } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadDocuments = async () => {
    try {
      if (!userData?.classId) return;

      const docs = await getDocumentsByClass(userData.classId);
      setDocuments(docs);
    } catch (error) {
      console.error("Load documents error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, [userData?.classId]);

  const onRefresh = () => {
    setRefreshing(true);
    loadDocuments();
  };

  const handleOpenDocument = async (url) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert("Error", "Cannot open this document");
      }
    } catch (error) {
      console.error("Open document error:", error);
      Alert.alert("Error", "Failed to open document");
    }
  };

  const getFileIcon = (type) => {
    if (type?.includes("pdf")) return "file-pdf-box";
    if (type?.includes("image")) return "file-image";
    if (type?.includes("word") || type?.includes("document")) return "file-word";
    return "file-document";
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
        <Title style={styles.title}>Documents</Title>
      </View>

      {documents.length > 0 ? (
        documents.map((doc) => (
          <List.Item
            key={doc.id}
            title={doc.name}
            description={doc.type}
            left={(props) => (
              <List.Icon {...props} icon={getFileIcon(doc.type)} />
            )}
            right={(props) => (
              <IconButton
                icon="download"
                onPress={() => handleOpenDocument(doc.fileUrl)}
              />
            )}
            style={styles.listItem}
          />
        ))
      ) : (
        <Text style={styles.emptyText}>No documents available</Text>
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
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginVertical: 40,
    fontSize: 16,
  },
});

export default DocumentsScreen;

