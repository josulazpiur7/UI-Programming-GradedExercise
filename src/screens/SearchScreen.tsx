import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Artwork } from "../api/museum";
import ArtworkCard from "../components/ArtworkCard";
import { useSettings } from "../context/SettingsContext";
import { useArtworkSearch } from "../hooks/useArtworkSearch";

export default function SearchScreen() {
  const [inputText, setInputText] = useState("");
  const router = useRouter();
  const { theme, dataSaver } = useSettings();
  const { fontScale } = useWindowDimensions();
  const isLargeText = fontScale > 1.35;

  const {
    items,
    total,
    activeQuery,
    loading,
    loadingMore,
    error,
    loadMoreError,
    hasMore,
    search,
    loadMore,
    retry,
  } = useArtworkSearch();

  useEffect(() => {
    setInputText(activeQuery);
  }, [activeQuery]);

  function handleSubmit() {
    Keyboard.dismiss();
    search(inputText);
  }

  function handleClear() {
    setInputText("");
    if (activeQuery) {
      search("");
    }
  }

  function handleOpenDetail(artwork: Artwork) {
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
      },
    });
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
        EXPLORE THE COLLECTION
      </Text>
      <Text
        style={[styles.title, { color: theme.text }]}
        maxFontSizeMultiplier={2}
      >
        Pocket Gallery
      </Text>

      <View style={[styles.searchRow, isLargeText && styles.searchRowStacked]}>
        <View
          style={[
            styles.inputContainer,
            {
              borderWidth: theme.borderWidth,
              borderColor: theme.border,
              backgroundColor: theme.surface,
            },
          ]}
        >
          <TextInput
            style={[styles.input, { color: theme.text }]}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Art or artist (e.g. cat, Monet)"
            placeholderTextColor={theme.placeholder}
            returnKeyType="search"
            onSubmitEditing={handleSubmit}
            accessibilityLabel="Search artworks by keyword or artist"
          />
          {inputText.length > 0 ? (
            <Pressable
              onPress={handleClear}
              style={({ pressed }) => [
                styles.clearButton,
                pressed && styles.buttonPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Clear search text"
            >
              <Ionicons name="close-circle" size={24} color={theme.text} />
            </Pressable>
          ) : null}
        </View>

        <Pressable
          onPress={handleSubmit}
          style={({ pressed }) => [
            styles.searchButton,
            isLargeText && styles.searchButtonFull,
            {
              backgroundColor: theme.primaryBg,
              borderColor: theme.border,
              borderWidth: theme.borderWidth,
            },
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Search artworks"
        >
          <Text
            style={[styles.primaryButtonText, { color: theme.primaryText }]}
          >
            Search
          </Text>
        </Pressable>
      </View>

      {dataSaver ? (
        <View
          style={[
            styles.dataSaverBadge,
            {
              borderColor: theme.border,
              backgroundColor: theme.surfaceMuted,
            },
          ]}
        >
          <Text style={[styles.dataSaverBadgeText, { color: theme.text }]}>
            Data Saver active · Thumbnails hidden
          </Text>
        </View>
      ) : null}

      <Text style={[styles.metaText, { color: theme.textSecondary }]}>
        {!loading && !error
          ? activeQuery
            ? `${items.length} of ${total} results for "${activeQuery}" · Cleveland Museum of Art (CC0)`
            : `${items.length} of ${total} artworks · Cleveland Museum of Art (CC0)`
          : "Source: Cleveland Museum of Art Open Access (CC0)"}
      </Text>
    </View>
  );

  function renderEmptyOrStatus() {
    if (loading) {
      return (
        <View style={styles.stateBox}>
          <ActivityIndicator size="large" color={theme.text} />
          <Text style={[styles.stateText, { color: theme.textSecondary }]}>
            Loading artworks from the museum...
          </Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.stateBox}>
          <Text style={[styles.stateTitle, { color: theme.text }]}>
            Connection problem
          </Text>
          <Text style={[styles.errorText, { color: theme.text }]}>{error}</Text>
          <Pressable
            onPress={retry}
            style={({ pressed }) => [
              styles.primaryButton,
              {
                backgroundColor: theme.primaryBg,
                borderColor: theme.border,
                borderWidth: theme.borderWidth,
              },
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Try loading artworks again"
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
        <Text style={[styles.stateTitle, { color: theme.text }]}>
          No artworks found
        </Text>
        <Text style={[styles.stateText, { color: theme.textSecondary }]}>
          {activeQuery
            ? `No artworks matched "${activeQuery}". Try a simpler word such as "cat", "portrait", or "flowers".`
            : "No artworks available right now."}
        </Text>
      </View>
    );
  }

  function renderFooter() {
    if (loading || error || items.length === 0) return null;

    if (loadingMore) {
      return (
        <View style={styles.footerBox}>
          <ActivityIndicator size="small" color={theme.text} />
          <Text style={[styles.footerText, { color: theme.textSecondary }]}>
            Loading more artworks...
          </Text>
        </View>
      );
    }

    if (loadMoreError) {
      return (
        <View style={styles.footerBox}>
          <Text style={[styles.errorText, { color: theme.text }]}>
            {loadMoreError}
          </Text>
          <Pressable
            onPress={loadMore}
            style={({ pressed }) => [
              styles.primaryButton,
              {
                backgroundColor: theme.primaryBg,
                borderColor: theme.border,
                borderWidth: theme.borderWidth,
              },
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Try loading more artworks again"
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

    if (hasMore) {
      return (
        <View style={styles.footerBox}>
          <Pressable
            onPress={loadMore}
            style={({ pressed }) => [
              styles.secondaryButton,
              {
                borderWidth: theme.borderWidth,
                borderColor: theme.border,
                backgroundColor: pressed
                  ? theme.pressedSurface
                  : theme.surface,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Load more artworks. Currently showing ${items.length} of ${total}`}
          >
            <Text style={[styles.secondaryButtonText, { color: theme.text }]}>
              Load more ({items.length} / {total})
            </Text>
          </Pressable>
        </View>
      );
    }

    return (
      <View style={styles.footerBox}>
        <Text style={[styles.footerText, { color: theme.textSecondary }]}>
          End of results · Cleveland Museum of Art (CC0)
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
        ListFooterComponent={renderFooter}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <ArtworkCard
              artwork={item}
              onPress={handleOpenDetail}
              dataSaver={dataSaver}
            />
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
      />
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
    marginBottom: 14,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: 8,
  },
  searchRowStacked: {
    flexDirection: "column",
  },
  inputContainer: {
    flex: 1,
    minHeight: 52,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 12,
    paddingRight: 4,
  },
  input: {
    flex: 1,
    minHeight: 48,
    paddingVertical: 10,
    fontSize: 16,
  },
  clearButton: {
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  searchButton: {
    minWidth: 96,
    minHeight: 52,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  searchButtonFull: {
    width: "100%",
  },
  primaryButton: {
    marginTop: 14,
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
  secondaryButton: {
    width: "100%",
    minHeight: 52,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "800",
  },
  buttonPressed: {
    opacity: 0.75,
  },
  dataSaverBadge: {
    alignSelf: "flex-start",
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1.5,
    borderRadius: 6,
  },
  dataSaverBadgeText: {
    fontSize: 13,
    fontWeight: "800",
  },
  metaText: {
    marginTop: 10,
    fontSize: 13,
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
    height: 10,
  },
  stateBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 28,
  },
  stateTitle: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 8,
    textAlign: "center",
  },
  stateText: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
    marginTop: 8,
  },
  errorText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 22,
  },
  footerBox: {
    paddingHorizontal: 20,
    paddingVertical: 18,
    alignItems: "center",
    gap: 8,
  },
  footerText: {
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
  },
});