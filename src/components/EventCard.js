/**
 * EventCard Component
 * Displays event information in a card format
 */

import React from "react";
import { StyleSheet } from "react-native";
import { Card, Title, Paragraph, IconButton } from "react-native-paper";

const EventCard = ({ event, onDelete, showDelete = false }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Title style={styles.title}>{event.title}</Title>
        <Paragraph style={styles.date}>{formatDate(event.date)}</Paragraph>
        <Paragraph style={styles.description}>{event.description}</Paragraph>
      </Card.Content>
      {showDelete && (
        <Card.Actions>
          <IconButton
            icon="delete"
            iconColor="#d32f2f"
            size={20}
            onPress={() => onDelete(event.id)}
          />
        </Card.Actions>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    marginHorizontal: 16,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1976d2",
  },
  date: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  description: {
    fontSize: 14,
    marginTop: 8,
    color: "#333",
  },
});

export default EventCard;

