import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Artwork } from "../api/museum";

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
  const accessibilityText = artwork.creator
    ? `${artwork.title}, by ${artwork.creator}. Open artwork details.`
    : `${artwork.title}. Open artwork details.`;

  const showImage = Boolean(artwork.imageUrl) && !dataSaver;

  return (
    <Pressable
      onPress={() => onPress(artwork)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      accessible
      accessibilityRole="button"
      accessibilityLabel={accessibilityText}
    >
      <View style={styles.thumbBox}>
        {showImage && artwork.imageUrl ? (
          <Image
            source={{ uri: artwork.imageUrl }}
            style={styles.thumbImage}
            resizeMode="cover"
          />
        ) : (
          <Ionicons name="image-outline" size={32} color="#444444" />
        )}
      </View>

      <View style={styles.textColumn}>
        <Text style={styles.title} numberOfLines={3}>
          {artwork.title}
        </Text>
        {artwork.creator ? (
          <Text style={styles.artist} numberOfLines={2}>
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
    borderWidth: 2,
    borderColor: "#111111",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    padding: 10,
    minHeight: 112,
  },
  cardPressed: {
    backgroundColor: "#EFEFEF",
  },
  thumbBox: {
    width: 88,
    height: 88,
    borderWidth: 1.5,
    borderColor: "#111111",
    borderRadius: 4,
    backgroundColor: "#E5E5E5",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  thumbImage: {
    width: "100%",
    height: "100%",
  },
  textColumn: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111111",
    lineHeight: 22,
  },
  artist: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222222",
    marginTop: 6,
    lineHeight: 20,
  },
});