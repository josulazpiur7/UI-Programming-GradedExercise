// src/screens/SearchScreen.tsx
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

  function renderFooter() {
    if (items.length === 0) return null;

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
          EXPLORE THE COLLECTION
        </Text>
        <Text style={[styles.title, { color: theme.text }]}>
          Pocket Gallery
        </Text>

        <View style={styles.searchRow}>
          <TextInput
            style={[
              styles.input,
              {
                borderWidth: theme.borderWidth,
                borderColor: theme.border,
                color: theme.text,
                backgroundColor: theme.surface,
              },
            ]}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Art or artist (e.g. cat, Monet)"
            placeholderTextColor={theme.placeholder}
            returnKeyType="search"
            onSubmitEditing={handleSubmit}
            accessibilityLabel="Search artworks by keyword or artist"
          />
          <Pressable
            onPress={handleSubmit}
            style={({ pressed }) => [
              styles.searchButton,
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

      {loading ? (
        <View style={styles.stateBox}>
          <ActivityIndicator size="large" color={theme.text} />
          <Text style={[styles.stateText, { color: theme.textSecondary }]}>
            Loading artworks from the museum...
          </Text>
        </View>
      ) : error ? (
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
      ) : items.length === 0 ? (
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
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <ArtworkCard
              artwork={item}
              onPress={handleOpenDetail}
              dataSaver={dataSaver}
            />
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListFooterComponent={renderFooter}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
        />
      )}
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
    paddingBottom: 12,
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
    flexWrap: "wrap",
    gap: 8,
  },
  input: {
    flex: 1,
    minWidth: 170,
    minHeight: 52,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  searchButton: {
    minWidth: 96,
    minHeight: 52,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButton: {
    marginTop: 14,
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
  secondaryButton: {
    width: "100%",
    minHeight: 52,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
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
    paddingVertical: 5,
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
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 24,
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