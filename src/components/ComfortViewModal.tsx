import {
  Image,
  Modal,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useSettings } from "../context/SettingsContext";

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
  const { theme } = useSettings();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  if (!imageUrl) return null;

  return (
    <Modal
      visible={visible}
      animationType="fade"
      presentationStyle="fullScreen"
      supportedOrientations={[
        "portrait",
        "portrait-upside-down",
        "landscape",
        "landscape-left",
        "landscape-right",
      ]}
      onRequestClose={onClose}
    >
      <SafeAreaProvider>
        <SafeAreaView
          style={styles.safeArea}
          edges={["top", "bottom", "left", "right"]}
        >
          <StatusBar barStyle="light-content" />
          <View
            style={[
              styles.container,
              isLandscape && styles.containerLandscape,
            ]}
          >
            <View style={[styles.topBar, isLandscape && styles.topBarCompact]}>
              <Text
                style={styles.headerTitle}
                maxFontSizeMultiplier={1.8}
                numberOfLines={1}
              >
                Comfort View
              </Text>

              <Pressable
                onPress={onClose}
                style={({ pressed }) => [
                  styles.closeButton,
                  {
                    backgroundColor: theme.isHighContrast
                      ? "#FFE600"
                      : "#FFFFFF",
                  },
                  pressed && styles.buttonPressed,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Close full-screen Comfort View"
              >
                <Text style={styles.closeText} maxFontSizeMultiplier={1.6}>
                  Close
                </Text>
              </Pressable>
            </View>

            <View style={styles.imageStage}>
              <Image
                source={{ uri: imageUrl }}
                style={styles.image}
                resizeMode="contain"
                accessible
                accessibilityLabel={`Full-screen image of ${title}`}
              />
            </View>

            <View
              style={[
                styles.captionBox,
                isLandscape && styles.captionBoxCompact,
              ]}
            >
              <Text
                style={styles.title}
                numberOfLines={isLandscape ? 1 : 2}
                maxFontSizeMultiplier={1.8}
              >
                {title}
              </Text>
              {creator ? (
                <Text
                  style={styles.creator}
                  numberOfLines={isLandscape ? 1 : 2}
                  maxFontSizeMultiplier={1.8}
                >
                  {creator}
                </Text>
              ) : null}
            </View>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000000",
  },
  container: {
    flex: 1,
    backgroundColor: "#000000",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  containerLandscape: {
    paddingVertical: 8,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingBottom: 12,
  },
  topBarCompact: {
    paddingBottom: 6,
  },
  headerTitle: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
  },
  closeButton: {
    minHeight: 48,
    minWidth: 88,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  closeText: {
    color: "#000000",
    fontSize: 16,
    fontWeight: "800",
  },
  buttonPressed: {
    opacity: 0.75,
  },
  imageStage: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 8,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  captionBox: {
    borderTopWidth: 1,
    borderTopColor: "#444444",
    paddingTop: 12,
    gap: 4,
  },
  captionBoxCompact: {
    paddingTop: 8,
    gap: 2,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },
  creator: {
    color: "#E0E0E0",
    fontSize: 15,
    fontWeight: "500",
  },
});