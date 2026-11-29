import { Image, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ComfortViewModalProps = {
  visible: boolean;
  imageUrl: string | null;
  title: string;
  creator: string | null;
  onClose: () => void;
};

export default function ComfortViewModal({
  visible,
  imageUrl,
  title,
  creator,
  onClose,
}: ComfortViewModalProps) {
  return (
    <Modal
      visible={visible}
      animationType="fade"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.topBar}>
          <Text style={styles.heading} accessibilityRole="header">
            Comfort View
          </Text>
          <Pressable
            onPress={onClose}
            style={({ pressed }) => [
              styles.closeButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Close full-screen Comfort View"
          >
            <Text style={styles.closeText}>Close</Text>
          </Pressable>
        </View>

        <View style={styles.imageWrapper}>
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              style={styles.fullImage}
              resizeMode="contain"
              accessibilityLabel={`Full-screen view of ${title}`}
            />
          ) : (
            <Text style={styles.noImageText}>No image available for this artwork.</Text>
          )}
        </View>

        <View style={styles.captionBar}>
          <Text style={styles.captionTitle} numberOfLines={2}>
            {title}
          </Text>
          {creator ? (
            <Text style={styles.captionArtist} numberOfLines={2}>
              {creator}
            </Text>
          ) : null}
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingVertical: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  closeButton: {
    minHeight: 48,
    minWidth: 92,
    paddingHorizontal: 18,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#FFFFFF",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPressed: {
    opacity: 0.75,
  },
  closeText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111111",
  },
  imageWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 8,
  },
  fullImage: {
    width: "100%",
    height: "100%",
  },
  noImageText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    textAlign: "center",
  },
  captionBar: {
    borderTopWidth: 1,
    borderTopColor: "#444444",
    paddingTop: 12,
  },
  captionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  captionArtist: {
    fontSize: 15,
    fontWeight: "600",
    color: "#E0E0E0",
    marginTop: 4,
  },
});