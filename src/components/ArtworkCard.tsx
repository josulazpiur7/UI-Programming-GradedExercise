import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Artwork } from "../api/museum";
import { useSettings } from "../context/SettingsContext";

type ArtworkCardProps = {
  artwork: Artwork;
  onPress: (artwork: Artwork) => void;
  dataSaver?: boolean;
};

export default function ArtworkCard({
  artwork,
  onPress,
  dataSaver = false,
}: ArtworkCardProps) {
  const { theme } = useSettings();

  const accessibilityText = artwork.creator
    ? `${artwork.title}, by ${artwork.creator}. Open artwork details.`
    : `${artwork.title}. Open artwork details.`;

  const showImage = Boolean(artwork.imageUrl) && !dataSaver;

  return (
    <Pressable
      onPress={() => onPress(artwork)}
      style={({ pressed }) => [
        styles.card,
        {
          borderWidth: theme.borderWidth,
          borderColor: theme.border,
          backgroundColor: pressed ? theme.pressedSurface : theme.surface,
        },
      ]}
      accessible
      accessibilityRole="button"
      accessibilityLabel={accessibilityText}
    >
      <View
        style={[
          styles.thumbBox,
          {
            borderColor: theme.border,
            backgroundColor: theme.surfaceMuted,
          },
        ]}
      >
        {showImage && artwork.imageUrl ? (
          <Image
            source={{ uri: artwork.imageUrl }}
            style={styles.thumbImage}
            resizeMode="cover"
          />
        ) : dataSaver ? (
          <View style={styles.dataSaverBox}>
            <Ionicons name="cellular-outline" size={24} color={theme.text} />
            <Text style={[styles.dataSaverText, { color: theme.text }]}>
              Data Saver
            </Text>
          </View>
        ) : (
          <Ionicons
            name="image-outline"
            size={32}
            color={theme.placeholder}
          />
        )}
      </View>

      <View style={styles.textColumn}>
        <Text
          style={[styles.title, { color: theme.text }]}
          numberOfLines={3}
        >
          {artwork.title}
        </Text>
        {artwork.creator ? (
          <Text
            style={[styles.artist, { color: theme.textSecondary }]}
            numberOfLines={2}
          >
            {artwork.creator}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 8,
    padding: 10,
    minHeight: 112,
  },
  thumbBox: {
    width: 88,
    height: 88,
    borderWidth: 1.5,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    padding: 4,
  },
  thumbImage: {
    width: "100%",
    height: "100%",
  },
  dataSaverBox: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  dataSaverText: {
    fontSize: 11,
    fontWeight: "800",
    textAlign: "center",
  },
  textColumn: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    lineHeight: 22,
  },
  artist: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 6,
    lineHeight: 20,
  },
});