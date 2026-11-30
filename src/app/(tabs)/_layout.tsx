import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#FFFFFF",
        tabBarInactiveTintColor: "#111111",
        tabBarActiveBackgroundColor: "#111111",
        tabBarInactiveBackgroundColor: "#FFFFFF",
        tabBarStyle: {
          height: 74,
          borderTopWidth: 2,
          borderTopColor: "#111111",
          backgroundColor: "#FFFFFF",
        },
        tabBarLabelStyle: {
          fontSize: 13,
          fontWeight: "800",
          paddingBottom: 6,
        },
        tabBarIconStyle: {
          marginTop: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Search",
          tabBarAccessibilityLabel: "Search artworks tab",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" size={size} color={typeof color === "string" ? color : undefined} />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          tabBarAccessibilityLabel: "Saved artworks tab",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bookmark" size={size} color={typeof color === "string" ? color : undefined} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarAccessibilityLabel: "Settings tab",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={typeof color === "string" ? color : undefined} />
          ),
        }}
      />
    </Tabs>
  );
}