import { Pressable, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <Pressable
        onPress={() => router.back()}
        style={styles.backButton}
        accessibilityRole="button"
        accessibilityLabel="Go back to previous screen"
      >
        <Text style={styles.backText}>{"< Back"}</Text>
      </Pressable>
      <Text style={styles.title}>Artwork Detail #{id}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", padding: 20 },
  backButton: {
    alignSelf: "flex-start",
    borderWidth: 2,
    borderColor: "#111111",
    borderRadius: 8,
    paddingHorizontal: 16,
    minHeight: 48,
    justifyContent: "center",
    marginBottom: 20,
  },
  backText: { fontSize: 16, fontWeight: "800", color: "#111111" },
  title: { fontSize: 24, fontWeight: "800", color: "#111111" },
});