import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSettings } from "../context/SettingsContext";
import { SavedArtworkRow } from "../db/schema";
import { useSavedArtworks } from "../hooks/useSavedArtworks";

export default function SavedScreen() {
  const router = useRouter();
  const { theme } = useSettings();
  const { items, loading, error, removeArtwork, saveArtwork, refresh } =
    useSavedArtworks();

  const [lastRemoved, setLastRemoved] = useState<SavedArtworkRow | null>(null);

  function handleOpenDetail(artwork: SavedArtworkRow) {
    router.push({
      pathname: "/detail/[id]",
      params: {
        id: String(artwork.id),
        title: artwork.title,
        creator: artwork.creator ?? "",
        creationDate: artwork.creationDate ?? "",
        currentLocation: artwork.currentLocation ?? "",
        technique: artwork.technique ?? "",
        tombstone: artwork.tombstone ?? "",
        imageUrl: artwork.imageUrl ?? "",
        aspectRatio: String(artwork.aspectRatio),
        fromSaved: "1",
      },
    });
  }

  async function handleRemove(artwork: SavedArtworkRow) {
    const ok = await removeArtwork(artwork.id);
    if (ok) {
      setLastRemoved(artwork);
    }
  }

  async function handleUndo() {
    if (!lastRemoved) return;
    const restored = await saveArtwork(lastRemoved);
    if (restored) {
      setLastRemoved(null);
    }
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={["top", "left", "right"]}
    >
      <View
        style={[
          styles.header,
          {
            borderBottomColor: theme.borderMuted,
            borderBottomWidth: theme.isHighContrast ? 2 : 1,
          },
        ]}
      >
        <Text style={[styles.eyebrow, { color: theme.text }]}>
          YOUR COLLECTION
        </Text>
        <Text style={[styles.title, { color: theme.text }]}>
          Saved Artworks
        </Text>
        <View style={styles.badgeRow}>
          <View
            style={[
              styles.badge,
              {
                borderColor: theme.border,
                borderWidth: theme.borderWidth,
                backgroundColor: theme.surface,
              },
            ]}
          >
            <Text style={[styles.badgeText, { color: theme.text }]}>
              Available offline
            </Text>
          </View>
          <Text style={[styles.countText, { color: theme.textSecondary }]}>
            {items.length} {items.length === 1 ? "artwork" : "artworks"}
          </Text>
        </View>
      </View>

      {loading ? (
        <View style={styles.stateBox}>
          <ActivityIndicator size="large" color={theme.text} />
          <Text style={[styles.stateText, { color: theme.textSecondary }]}>
            Loading saved artworks...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.stateBox}>
          <Text style={[styles.stateTitle, { color: theme.text }]}>
            Storage problem
          </Text>
          <Text style={[styles.stateText, { color: theme.textSecondary }]}>
            {error}
          </Text>
          <Pressable
            onPress={refresh}
            style={({ pressed }) => [
              styles.primaryButton,
              { backgroundColor: theme.primaryBg },
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Try loading saved artworks again"
          >
            <Text
              style={[styles.primaryButtonText, { color: theme.primaryText }]}
            >
              Try again
            </Text>
          </Pressable>
        </View>
      ) : items.length === 0 ? (
        <View style={styles.stateBox}>
          <Ionicons name="bookmark-outline" size={40} color={theme.text} />
          <Text style={[styles.stateTitle, { color: theme.text }]}>
            No saved artworks yet
          </Text>
          <Text style={[styles.stateText, { color: theme.textSecondary }]}>
            Open any artwork in Search and tap &quot;Save to Favorites&quot; to
            keep it here for offline viewing.
          </Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <View
              style={[
                styles.card,
                {
                  borderColor: theme.border,
                  borderWidth: theme.borderWidth,
                  backgroundColor: theme.surface,
                },
              ]}
            >
              <Pressable
                onPress={() => handleOpenDetail(item)}
                style={({ pressed }) => [
                  styles.cardMain,
                  pressed && { backgroundColor: theme.pressedSurface },
                ]}
                accessible
                accessibilityRole="button"
                accessibilityLabel={
                  item.creator
                    ? `${item.title}, by ${item.creator}. Open saved artwork offline.`
                    : `${item.title}. Open saved artwork offline.`
                }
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
                  {item.imageUrl ? (
                    <Image
                      source={{ uri: item.imageUrl }}
                      style={styles.thumbImage}
                      resizeMode="cover"
                    />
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
                    style={[styles.cardTitle, { color: theme.text }]}
                    numberOfLines={2}
                  >
                    {item.title}
                  </Text>
                  {item.creator ? (
                    <Text
                      style={[
                        styles.cardArtist,
                        { color: theme.textSecondary },
                      ]}
                      numberOfLines={2}
                    >
                      {item.creator}
                    </Text>
                  ) : null}
                </View>
              </Pressable>

              <View
                style={[
                  styles.cardActions,
                  { borderTopColor: theme.borderMuted },
                ]}
              >
                <Pressable
                  onPress={() => handleRemove(item)}
                  style={({ pressed }) => [
                    styles.removeButton,
                    {
                      borderColor: theme.border,
                      borderWidth: theme.borderWidth,
                      backgroundColor: pressed
                        ? theme.pressedSurface
                        : theme.surface,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={`Remove ${item.title} from saved artworks`}
                >
                  <Text style={[styles.removeText, { color: theme.text }]}>
                    Remove
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      )}

      {lastRemoved ? (
        <View
          style={[
            styles.undoBar,
            {
              backgroundColor: theme.undoBg,
              borderColor: theme.border,
              borderWidth: theme.isHighContrast ? 2 : 0,
            },
          ]}
          accessibilityLiveRegion="polite"
          accessibilityRole="alert"
        >
          <Text
            style={[styles.undoText, { color: theme.undoText }]}
            numberOfLines={2}
          >
            &quot;{lastRemoved.title}&quot; removed
          </Text>
          <Pressable
            onPress={handleUndo}
            style={({ pressed }) => [
              styles.undoButton,
              { backgroundColor: theme.undoBtnBg },
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Undo removing ${lastRemoved.title}`}
          >
            <Text
              style={[styles.undoButtonText, { color: theme.undoBtnText }]}
            >
              UNDO
            </Text>
          </Pressable>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    marginTop: 4,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 10,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: "800",
  },
  countText: {
    fontSize: 14,
    fontWeight: "700",
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 24,
  },
  separator: {
    height: 12,
  },
  card: {
    borderRadius: 8,
    overflow: "hidden",
  },
  cardMain: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 10,
  },
  thumbBox: {
    width: 88,
    height: 88,
    borderWidth: 1.5,
    borderRadius: 4,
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
  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    lineHeight: 22,
  },
  cardArtist: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 6,
    lineHeight: 20,
  },
  cardActions: {
    borderTopWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  removeButton: {
    borderRadius: 6,
    paddingHorizontal: 16,
    minHeight: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  removeText: {
    fontSize: 14,
    fontWeight: "800",
  },
  undoBar: {
    marginHorizontal: 16,
    marginBottom: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  undoText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "700",
  },
  undoButton: {
    minHeight: 44,
    minWidth: 76,
    paddingHorizontal: 14,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  undoButtonText: {
    fontSize: 14,
    fontWeight: "800",
  },
  stateBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 28,
    gap: 10,
  },
  stateTitle: {
    fontSize: 20,
    fontWeight: "800",
    textAlign: "center",
  },
  stateText: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
  },
  primaryButton: {
    marginTop: 8,
    minHeight: 52,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "800",
  },
  buttonPressed: {
    opacity: 0.75,
  },
});