import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useSettings } from "../../context/SettingsContext";

export default function TabsLayout() {
  const { theme } = useSettings();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.tabActiveText,
        tabBarInactiveTintColor: theme.tabInactiveText,
        tabBarActiveBackgroundColor: theme.tabActiveBg,
        tabBarInactiveBackgroundColor: theme.tabBarBg,
        tabBarStyle: {
          height: 68,
          backgroundColor: theme.tabBarBg,
          borderTopWidth: theme.borderWidth,
          borderTopColor: theme.border,
        },
        tabBarLabelStyle: {
          fontSize: 13,
          fontWeight: "800",
          marginBottom: 6,
        },
        tabBarIconStyle: {
          marginTop: 6,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Search",
          tabBarAccessibilityLabel: "Search artworks tab",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="search"
              size={size}
              color={typeof color === "string" ? color : undefined}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          tabBarAccessibilityLabel: "Saved artworks tab",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="bookmark"
              size={size}
              color={typeof color === "string" ? color : undefined}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarAccessibilityLabel: "Settings tab",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="settings"
              size={size}
              color={typeof color === "string" ? color : undefined}
            />
          ),
        }}
      />
    </Tabs>
  );
}