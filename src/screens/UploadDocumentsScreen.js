/**
 * UploadDocumentsScreen
 * Allows teachers to upload documents for students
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
  Button,
  Text,
  ActivityIndicator,
  Card,
} from "react-native-paper";
import * as DocumentPicker from "expo-document-picker";
import { useAuth } from "../hooks/useAuth";
import { uploadClassDocument } from "../services/storageService";
import { createDocument } from "../services/firestoreService";

const UploadDocumentsScreen = ({ navigation }) => {
  const { user, userData } = useAuth();
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handlePickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setSelectedFile(result.assets[0]);
      }
    } catch (error) {
      console.error("Pick document error:", error);
      Alert.alert("Error", "Failed to pick document");
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      Alert.alert("Error", "Please select a file first");
      return;
    }

    setUploading(true);
    try {
      // Note: In React Native, file upload requires converting to blob
      // This is a simplified version - actual implementation may vary
      const response = await fetch(selectedFile.uri);
      const blob = await response.blob();

      // Upload to Firebase Storage
      const downloadURL = await uploadClassDocument(
        blob,
        userData.classId,
        selectedFile.name
      );

      // Create document record in Firestore
      await createDocument(
        userData.classId,
        user.uid,
        downloadURL,
        selectedFile.name,
        selectedFile.mimeType || "application/octet-stream"
      );

      Alert.alert("Success", "Document uploaded successfully!", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      console.error("Upload document error:", error);
      Alert.alert("Error", "Failed to upload document");
    } finally {
      setUploading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.title}>Upload Documents</Title>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.infoText}>
              Upload study materials, notes, or any documents for your students.
            </Text>
          </Card.Content>
        </Card>

        <Button
          mode="outlined"
          onPress={handlePickDocument}
          style={styles.pickButton}
          icon="file-document"
          disabled={uploading}
        >
          Select Document
        </Button>

        {selectedFile && (
          <Card style={styles.fileCard}>
            <Card.Content>
              <Text style={styles.fileLabel}>Selected File:</Text>
              <Text style={styles.fileName}>{selectedFile.name}</Text>
              <Text style={styles.fileSize}>
                Size: {(selectedFile.size / 1024).toFixed(2)} KB
              </Text>
            </Card.Content>
          </Card>
        )}

        <Button
          mode="contained"
          onPress={handleUpload}
          style={styles.uploadButton}
          loading={uploading}
          disabled={!selectedFile || uploading}
        >
          Upload Document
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
  pickButton: {
    marginBottom: 16,
  },
  fileCard: {
    marginBottom: 24,
    elevation: 2,
    backgroundColor: "#e3f2fd",
  },
  fileLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1976d2",
    marginBottom: 8,
  },
  fileName: {
    fontSize: 16,
    color: "#333",
    marginBottom: 4,
  },
  fileSize: {
    fontSize: 14,
    color: "#666",
  },
  uploadButton: {
    paddingVertical: 6,
  },
});

export default UploadDocumentsScreen;

