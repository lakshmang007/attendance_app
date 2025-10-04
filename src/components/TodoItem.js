/**
 * TodoItem Component
 * Displays a todo item with completion status
 */

import React from "react";
import { StyleSheet, View } from "react-native";
import { List, Checkbox, Text } from "react-native-paper";

const TodoItem = ({ todo, userId, onToggle }) => {
  const isCompleted = todo.completedBy?.includes(userId);

  return (
    <List.Item
      title={todo.task}
      titleStyle={[styles.title, isCompleted && styles.completedTitle]}
      left={() => (
        <Checkbox
          status={isCompleted ? "checked" : "unchecked"}
          onPress={() => onToggle(todo.id)}
        />
      )}
      style={styles.item}
    />
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#fff",
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 8,
    elevation: 1,
  },
  title: {
    fontSize: 16,
    color: "#333",
  },
  completedTitle: {
    textDecorationLine: "line-through",
    color: "#999",
  },
});

export default TodoItem;

