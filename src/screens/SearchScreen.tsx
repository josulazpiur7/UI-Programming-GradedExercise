import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SearchScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.eyebrow}>EXPLORE THE COLLECTION</Text>
      <Text style={styles.title}>Pocket Gallery</Text>
      <Text style={styles.subtitle}>Search screen ready.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", padding: 20 },
  eyebrow: { fontSize: 12, fontWeight: "800", letterSpacing: 1.2, color: "#111111" },
  title: { fontSize: 28, fontWeight: "800", color: "#111111", marginTop: 4 },
  subtitle: { fontSize: 16, color: "#111111", marginTop: 12 },
});