import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SavedScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.eyebrow}>YOUR COLLECTION</Text>
      <Text style={styles.title}>Saved Artworks</Text>
      <Text style={styles.subtitle}>Available offline (SQLite coming in Block 4).</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", padding: 20 },
  eyebrow: { fontSize: 12, fontWeight: "800", letterSpacing: 1.2, color: "#111111" },
  title: { fontSize: 28, fontWeight: "800", color: "#111111", marginTop: 4 },
  subtitle: { fontSize: 16, color: "#111111", marginTop: 12 },
});