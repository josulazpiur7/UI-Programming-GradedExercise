import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { SettingsProvider, useSettings } from "../context/SettingsContext";

function RootNavigator() {
  const { highContrast, theme } = useSettings();

  return (
    <>
      <StatusBar barStyle={highContrast ? "light-content" : "dark-content"} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.background },
        }}
      />
    </>
  );
}

export default function RootLayout() {
  return (
    <SettingsProvider>
      <RootNavigator />
    </SettingsProvider>
  );
}