/**
 * TeacherNavigator
 * Navigation stack for teacher screens
 */

import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TeacherDashboard from "../screens/TeacherDashboard";
import ManageEventsScreen from "../screens/ManageEventsScreen";
import AttendanceEntryScreen from "../screens/AttendanceEntryScreen";
import UploadMarksScreen from "../screens/UploadMarksScreen";
import UploadDocumentsScreen from "../screens/UploadDocumentsScreen";
import AnswerDoubtsScreen from "../screens/AnswerDoubtsScreen";
import AssignTodoScreen from "../screens/AssignTodoScreen";

const Stack = createNativeStackNavigator();

const TeacherNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: "#1976d2",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen
        name="TeacherDashboard"
        component={TeacherDashboard}
        options={{ title: "Teacher Dashboard" }}
      />
      <Stack.Screen
        name="ManageEvents"
        component={ManageEventsScreen}
        options={{ title: "Manage Events" }}
      />
      <Stack.Screen
        name="AttendanceEntry"
        component={AttendanceEntryScreen}
        options={{ title: "Mark Attendance" }}
      />
      <Stack.Screen
        name="UploadMarks"
        component={UploadMarksScreen}
        options={{ title: "Upload Marks" }}
      />
      <Stack.Screen
        name="UploadDocuments"
        component={UploadDocumentsScreen}
        options={{ title: "Upload Documents" }}
      />
      <Stack.Screen
        name="AnswerDoubts"
        component={AnswerDoubtsScreen}
        options={{ title: "Answer Doubts" }}
      />
      <Stack.Screen
        name="AssignTodo"
        component={AssignTodoScreen}
        options={{ title: "Assign To-Do" }}
      />
    </Stack.Navigator>
  );
};

export default TeacherNavigator;

