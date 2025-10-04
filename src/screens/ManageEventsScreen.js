/**
 * ManageEventsScreen
 * Allows teachers to create and manage events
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
  TextInput,
  Button,
  ActivityIndicator,
  Text,
  FAB,
  Portal,
  Modal,
} from "react-native-paper";
import { useAuth } from "../hooks/useAuth";
import EventCard from "../components/EventCard";
import {
  getEventsByClass,
  createEvent,
  deleteEvent,
} from "../services/firestoreService";

const ManageEventsScreen = () => {
  const { userData } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  // Form fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  const loadEvents = async () => {
    try {
      if (!userData?.classId) return;

      const eventsData = await getEventsByClass(userData.classId);
      setEvents(eventsData);
    } catch (error) {
      console.error("Load events error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, [userData?.classId]);

  const onRefresh = () => {
    setRefreshing(true);
    loadEvents();
  };

  const handleCreateEvent = async () => {
    if (!title.trim() || !description.trim() || !date.trim()) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setSubmitting(true);
    try {
      await createEvent(userData.classId, title, description, date);
      
      // Reset form
      setTitle("");
      setDescription("");
      setDate("");
      setModalVisible(false);
      
      Alert.alert("Success", "Event created successfully!");
      loadEvents();
    } catch (error) {
      console.error("Create event error:", error);
      Alert.alert("Error", "Failed to create event");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteEvent = async (eventId) => {
    Alert.alert(
      "Delete Event",
      "Are you sure you want to delete this event?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteEvent(eventId);
              Alert.alert("Success", "Event deleted successfully!");
              loadEvents();
            } catch (error) {
              console.error("Delete event error:", error);
              Alert.alert("Error", "Failed to delete event");
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.title}>Manage Events</Title>
      </View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {events.length > 0 ? (
          events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onDelete={handleDeleteEvent}
              showDelete={true}
            />
          ))
        ) : (
          <Text style={styles.emptyText}>No events created yet</Text>
        )}
      </ScrollView>

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      />

      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          contentContainerStyle={styles.modalContent}
        >
          <Title style={styles.modalTitle}>Create Event</Title>
          
          <TextInput
            label="Event Title"
            value={title}
            onChangeText={setTitle}
            mode="outlined"
            style={styles.input}
            disabled={submitting}
          />

          <TextInput
            label="Description"
            value={description}
            onChangeText={setDescription}
            mode="outlined"
            multiline
            numberOfLines={3}
            style={styles.input}
            disabled={submitting}
          />

          <TextInput
            label="Date (YYYY-MM-DD)"
            value={date}
            onChangeText={setDate}
            mode="outlined"
            placeholder="2024-12-31"
            style={styles.input}
            disabled={submitting}
          />

          <View style={styles.modalButtons}>
            <Button
              mode="outlined"
              onPress={() => setModalVisible(false)}
              style={styles.modalButton}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button
              mode="contained"
              onPress={handleCreateEvent}
              style={styles.modalButton}
              loading={submitting}
              disabled={submitting}
            >
              Create
            </Button>
          </View>
        </Modal>
      </Portal>
    </View>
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
  scrollView: {
    flex: 1,
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginVertical: 40,
    fontSize: 16,
  },
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: "#1976d2",
  },
  modalContent: {
    backgroundColor: "white",
    padding: 20,
    margin: 20,
    borderRadius: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#1976d2",
  },
  input: {
    marginBottom: 16,
    backgroundColor: "#fff",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
  },
  modalButton: {
    marginLeft: 8,
  },
});

export default ManageEventsScreen;

