/**
 * StudentNavigator
 * Navigation stack for student screens
 */

import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StudentDashboard from "../screens/StudentDashboard";
import AttendanceScreen from "../screens/AttendanceScreen";
import MarksScreen from "../screens/MarksScreen";
import DocumentsScreen from "../screens/DocumentsScreen";
import DoubtsScreen from "../screens/DoubtsScreen";

const Stack = createNativeStackNavigator();

const StudentNavigator = () => {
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
        name="StudentDashboard"
        component={StudentDashboard}
        options={{ title: "Dashboard" }}
      />
      <Stack.Screen
        name="Attendance"
        component={AttendanceScreen}
        options={{ title: "My Attendance" }}
      />
      <Stack.Screen
        name="Marks"
        component={MarksScreen}
        options={{ title: "My Marks" }}
      />
      <Stack.Screen
        name="Documents"
        component={DocumentsScreen}
        options={{ title: "Documents" }}
      />
      <Stack.Screen
        name="Doubts"
        component={DoubtsScreen}
        options={{ title: "Ask Doubts" }}
      />
    </Stack.Navigator>
  );
};

export default StudentNavigator;

