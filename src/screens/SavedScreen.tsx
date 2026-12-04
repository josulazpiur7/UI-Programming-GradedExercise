// src/screens/SavedScreen.tsx
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSettings } from "../context/SettingsContext";
import { SavedArtworkRow } from "../db/schema";
import { useSavedArtworks } from "../hooks/useSavedArtworks";

export default function SavedScreen() {
  const router = useRouter();
  const { theme } = useSettings();
  const { fontScale } = useWindowDimensions();
  const isLargeText = fontScale > 1.35;

  const { items, loading, error, removeArtwork, saveArtwork, refresh } =
    useSavedArtworks();

  const [lastRemoved, setLastRemoved] = useState<SavedArtworkRow | null>(null);

  useFocusEffect(
    useCallback(() => {
      return () => {
        setLastRemoved(null);
      };
    }, [])
  );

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

  const headerElement = (
    <View
      style={[
        styles.header,
        {
          borderBottomColor: theme.borderMuted,
          borderBottomWidth: theme.isHighContrast ? 2 : 1,
        },
      ]}
    >
      <Text
        style={[styles.eyebrow, { color: theme.text }]}
        maxFontSizeMultiplier={2}
      >
        YOUR COLLECTION
      </Text>
      <Text
        style={[styles.title, { color: theme.text }]}
        maxFontSizeMultiplier={2}
      >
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
  );

  function renderEmptyOrStatus() {
    if (loading) {
      return (
        <View style={styles.stateBox}>
          <ActivityIndicator size="large" color={theme.text} />
          <Text style={[styles.stateText, { color: theme.textSecondary }]}>
            Loading saved artworks...
          </Text>
        </View>
      );
    }

    if (error) {
      return (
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
      );
    }

    return (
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
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={["top", "left", "right"]}
    >
      <FlatList
        data={loading || error ? [] : items}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={headerElement}
        ListEmptyComponent={renderEmptyOrStatus}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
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
                  isLargeText && styles.cardMainStacked,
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
                    numberOfLines={isLargeText ? 4 : 2}
                  >
                    {item.title}
                  </Text>
                  {item.creator ? (
                    <Text
                      style={[
                        styles.cardArtist,
                        { color: theme.textSecondary },
                      ]}
                      numberOfLines={isLargeText ? 4 : 2}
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
          </View>
        )}
      />

      {lastRemoved ? (
        <View
          style={[
            styles.undoBar,
            isLargeText && styles.undoBarStacked,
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
            style={[
              styles.undoText,
              !isLargeText && styles.undoTextRow,
              { color: theme.undoText },
            ]}
            numberOfLines={isLargeText ? 4 : 2}
          >
            &quot;{lastRemoved.title}&quot; removed
          </Text>

          <View style={styles.undoActions}>
            <Pressable
              onPress={handleUndo}
              style={({ pressed }) => [
                styles.undoButton,
                isLargeText && styles.undoButtonExpanded,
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

            <Pressable
              onPress={() => setLastRemoved(null)}
              style={({ pressed }) => [
                styles.dismissButton,
                { borderColor: theme.undoText },
                pressed && styles.buttonPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Dismiss undo banner"
            >
              <Ionicons name="close" size={22} color={theme.undoText} />
            </Pressable>
          </View>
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
    marginBottom: 14,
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
    flexGrow: 1,
    paddingBottom: 24,
  },
  cardWrapper: {
    paddingHorizontal: 20,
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
  cardMainStacked: {
    flexDirection: "column",
    alignItems: "flex-start",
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
    paddingVertical: 10,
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
  undoBarStacked: {
    flexDirection: "column",
    alignItems: "stretch",
  },
  undoText: {
    flexShrink: 1,
    fontSize: 14,
    fontWeight: "700",
  },
  undoTextRow: {
    flex: 1,
  },
  undoActions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 8,
  },
  undoButton: {
    minHeight: 44,
    minWidth: 76,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  undoButtonExpanded: {
    flex: 1,
  },
  undoButtonText: {
    fontSize: 14,
    fontWeight: "800",
  },
  dismissButton: {
    minWidth: 44,
    minHeight: 44,
    borderWidth: 1.5,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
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
    paddingVertical: 12,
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