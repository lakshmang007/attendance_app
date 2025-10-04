/**
 * AttendanceTile Component
 * Displays attendance information in a tile format
 */

import React from "react";
import { StyleSheet, View } from "react-native";
import { Card, Title, Paragraph } from "react-native-paper";

const AttendanceTile = ({ percentage }) => {
  const getColor = (percent) => {
    if (percent >= 75) return "#4caf50"; // Green
    if (percent >= 50) return "#ff9800"; // Orange
    return "#f44336"; // Red
  };

  return (
    <Card style={styles.card}>
      <Card.Content style={styles.content}>
        <View style={styles.percentageContainer}>
          <Title style={[styles.percentage, { color: getColor(percentage) }]}>
            {percentage}%
          </Title>
        </View>
        <Paragraph style={styles.label}>Attendance</Paragraph>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 16,
    elevation: 4,
    backgroundColor: "#fff",
  },
  content: {
    alignItems: "center",
    paddingVertical: 20,
  },
  percentageContainer: {
    marginBottom: 8,
  },
  percentage: {
    fontSize: 48,
    fontWeight: "bold",
  },
  label: {
    fontSize: 16,
    color: "#666",
  },
});

export default AttendanceTile;

