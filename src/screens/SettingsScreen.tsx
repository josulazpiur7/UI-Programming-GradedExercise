import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.eyebrow}>PREFERENCES</Text>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.subtitle}>High Contrast & Data Saver will live here.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", padding: 20 },
  eyebrow: { fontSize: 12, fontWeight: "800", letterSpacing: 1.2, color: "#111111" },
  title: { fontSize: 28, fontWeight: "800", color: "#111111", marginTop: 4 },
  subtitle: { fontSize: 16, color: "#111111", marginTop: 12 },
});