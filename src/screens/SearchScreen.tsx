import { useRouter } from "expo-router";
import { useState } from "react";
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
import { useArtworkSearch } from "../hooks/useArtworkSearch";

export default function SearchScreen() {
const [inputText, setInputText] = useState("");
const router = useRouter();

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
          <ActivityIndicator size="small" color="#111111" />
          <Text style={styles.footerText}>Loading more artworks...</Text>
        </View>
      );
    }

    if (loadMoreError) {
      return (
        <View style={styles.footerBox}>
          <Text style={styles.errorText}>{loadMoreError}</Text>
          <Pressable
            onPress={loadMore}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}
            accessibilityRole="button"
            accessibilityLabel="Try loading more artworks again"
          >
            <Text style={styles.primaryButtonText}>Try again</Text>
          </Pressable>
        </View>
      );
    }

    if (hasMore) {
      return (
        <View style={styles.footerBox}>
          <Pressable
            onPress={loadMore}
            style={({ pressed }) => [styles.secondaryButton, pressed && styles.secondaryPressed]}
            accessibilityRole="button"
            accessibilityLabel={`Load more artworks. Currently showing ${items.length} of ${total}`}
          >
            <Text style={styles.secondaryButtonText}>
              Load more ({items.length} / {total})
            </Text>
          </Pressable>
        </View>
      );
    }

    return (
      <View style={styles.footerBox}>
        <Text style={styles.footerText}>
          End of results · Cleveland Museum of Art (CC0)
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>EXPLORE THE COLLECTION</Text>
        <Text style={styles.title}>Pocket Gallery</Text>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Art or artist (e.g. cat, Monet)"
            placeholderTextColor="#555555"
            returnKeyType="search"
            onSubmitEditing={handleSubmit}
            accessibilityLabel="Search artworks by keyword or artist"
          />
          <Pressable
            onPress={handleSubmit}
            style={({ pressed }) => [styles.searchButton, pressed && styles.buttonPressed]}
            accessibilityRole="button"
            accessibilityLabel="Search artworks"
          >
            <Text style={styles.primaryButtonText}>Search</Text>
          </Pressable>
        </View>

        <Text style={styles.metaText}>
          {!loading && !error
            ? activeQuery
              ? `${items.length} of ${total} results for "${activeQuery}" · Cleveland Museum of Art (CC0)`
              : `${items.length} of ${total} artworks · Cleveland Museum of Art (CC0)`
            : "Source: Cleveland Museum of Art Open Access (CC0)"}
        </Text>
      </View>

      {loading ? (
        <View style={styles.stateBox}>
          <ActivityIndicator size="large" color="#111111" />
          <Text style={styles.stateText}>Loading artworks from the museum...</Text>
        </View>
      ) : error ? (
        <View style={styles.stateBox}>
          <Text style={styles.stateTitle}>Connection problem</Text>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable
            onPress={retry}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}
            accessibilityRole="button"
            accessibilityLabel="Try loading artworks again"
          >
            <Text style={styles.primaryButtonText}>Try again</Text>
          </Pressable>
        </View>
      ) : items.length === 0 ? (
        <View style={styles.stateBox}>
          <Text style={styles.stateTitle}>No artworks found</Text>
          <Text style={styles.stateText}>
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
            <ArtworkCard artwork={item} onPress={handleOpenDetail} />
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
    backgroundColor: "#FFFFFF",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#DDDDDD",
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.2,
    color: "#111111",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111111",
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
    borderWidth: 2,
    borderColor: "#111111",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: "#111111",
    backgroundColor: "#FFFFFF",
  },
  searchButton: {
    minWidth: 96,
    minHeight: 52,
    paddingHorizontal: 16,
    backgroundColor: "#111111",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButton: {
    marginTop: 14,
    minHeight: 52,
    paddingHorizontal: 24,
    backgroundColor: "#111111",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  secondaryButton: {
    width: "100%",
    minHeight: 52,
    borderWidth: 2,
    borderColor: "#111111",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  secondaryPressed: {
    backgroundColor: "#EFEFEF",
  },
  secondaryButtonText: {
    color: "#111111",
    fontSize: 16,
    fontWeight: "800",
  },
  buttonPressed: {
    opacity: 0.75,
  },
  warningText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "700",
    color: "#B00020",
  },
  metaText: {
    marginTop: 10,
    fontSize: 13,
    fontWeight: "700",
    color: "#222222",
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
    color: "#111111",
    marginBottom: 8,
    textAlign: "center",
  },
  stateText: {
    fontSize: 16,
    color: "#222222",
    textAlign: "center",
    lineHeight: 22,
    marginTop: 8,
  },
  errorText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111111",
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
    color: "#333333",
    textAlign: "center",
  },
});