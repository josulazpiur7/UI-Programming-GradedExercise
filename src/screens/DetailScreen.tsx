import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArtworkDetail } from "../api/museum";
import ComfortViewModal from "../components/ComfortViewModal";
import { useSettings } from "../context/SettingsContext";
import { useArtworkDetail } from "../hooks/useArtworkDetail";
import { useSavedArtworks } from "../hooks/useSavedArtworks";
import { AppTheme } from "../theme/theme";

function firstParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

type MetaRowProps = {
  label: string;
  value: string | null | undefined;
  theme: AppTheme;
};

function MetaRow({ label, value, theme }: MetaRowProps) {
  const cleaned = value?.trim();
  if (!cleaned) return null;

  return (
    <View style={[styles.metaRow, { borderTopColor: theme.borderMuted }]}>
      <Text style={[styles.metaLabel, { color: theme.text }]}>{label}</Text>
      <Text style={[styles.metaValue, { color: theme.textSecondary }]}>
        {cleaned}
      </Text>
    </View>
  );
}

export default function DetailScreen() {
  const params = useLocalSearchParams<{
    id?: string | string[];
    title?: string | string[];
    creator?: string | string[];
    creationDate?: string | string[];
    currentLocation?: string | string[];
    technique?: string | string[];
    tombstone?: string | string[];
    imageUrl?: string | string[];
    aspectRatio?: string | string[];
    fromSaved?: string | string[];
  }>();
  const router = useRouter();
  const { theme } = useSettings();
  const { fontScale, width, height } = useWindowDimensions();
  const useScrollingFooter = fontScale > 1.35 || width > height;

  const fromSaved = firstParam(params.fromSaved) === "1";

  const numericId = useMemo(() => {
    const raw = firstParam(params.id);
    const parsed = Number(raw);
    return Number.isFinite(parsed) && raw !== "" ? parsed : null;
  }, [params.id]);

  const initialArtwork = useMemo<ArtworkDetail | null>(() => {
    const title = firstParam(params.title);
    if (numericId === null || !title) return null;

    const parsedRatio = Number(firstParam(params.aspectRatio));
    return {
      id: numericId,
      title,
      creator: firstParam(params.creator) || null,
      creationDate: firstParam(params.creationDate) || null,
      currentLocation: firstParam(params.currentLocation) || null,
      imageUrl: firstParam(params.imageUrl) || null,
      aspectRatio: parsedRatio > 0 ? parsedRatio : 1,
      technique: firstParam(params.technique) || null,
      tombstone: firstParam(params.tombstone) || null,
      sourceUrl: null,
    };
  }, [
    numericId,
    params.title,
    params.creator,
    params.creationDate,
    params.currentLocation,
    params.technique,
    params.tombstone,
    params.imageUrl,
    params.aspectRatio,
  ]);

  const { artwork, loading, error, retry } = useArtworkDetail(
    numericId,
    initialArtwork,
    fromSaved
  );

  const [comfortOpen, setComfortOpen] = useState(false);
  const { isSaved, toggleSave } = useSavedArtworks();
  const saved = artwork ? isSaved(artwork.id) : false;

  const footerContent = artwork ? (
    <>
      <Text style={[styles.source, { color: theme.textSecondary }]}>
        Source: Cleveland Museum of Art Open Access (CC0)
      </Text>
      <Pressable
        onPress={() => {
          toggleSave(artwork);
        }}
        style={({ pressed }) => [
          styles.primaryButton,
          {
            borderColor: theme.border,
            borderWidth: theme.borderWidth,
            backgroundColor: saved ? theme.surface : theme.primaryBg,
          },
          pressed && styles.buttonPressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel={
          saved ? "Remove artwork from favorites" : "Save artwork to favorites"
        }
      >
        <Text
          style={[
            styles.primaryButtonText,
            { color: saved ? theme.text : theme.primaryText },
          ]}
        >
          {saved ? "Saved to Favorites ✓" : "Save to Favorites"}
        </Text>
      </Pressable>
    </>
  ) : null;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={["top", "left", "right", "bottom"]}
    >
      <View
        style={[
          styles.topBar,
          {
            borderBottomColor: theme.borderMuted,
            borderBottomWidth: theme.isHighContrast ? 2 : 1,
          },
        ]}
      >
        <Pressable
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.replace("/");
            }
          }}
          style={({ pressed }) => [
            styles.backButton,
            {
              borderColor: theme.border,
              borderWidth: theme.borderWidth,
              backgroundColor: pressed ? theme.pressedSurface : theme.surface,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Go back to previous screen"
        >
          <Text
            style={[styles.backText, { color: theme.text }]}
            maxFontSizeMultiplier={1.6}
          >
            {"< Back"}
          </Text>
        </Pressable>
      </View>

      {!artwork && loading ? (
        <View style={styles.stateBox}>
          <ActivityIndicator size="large" color={theme.text} />
          <Text style={[styles.stateText, { color: theme.textSecondary }]}>
            Loading artwork details...
          </Text>
        </View>
      ) : !artwork && error ? (
        <View style={styles.stateBox}>
          <Text style={[styles.stateTitle, { color: theme.text }]}>
            Connection problem
          </Text>
          <Text style={[styles.stateText, { color: theme.textSecondary }]}>
            {error}
          </Text>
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
            accessibilityLabel="Try loading artwork details again"
          >
            <Text
              style={[styles.primaryButtonText, { color: theme.primaryText }]}
            >
              Try again
            </Text>
          </Pressable>
        </View>
      ) : artwork ? (
        <>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
          >
            {artwork.imageUrl ? (
              <>
                <Pressable
                  onPress={() => setComfortOpen(true)}
                  style={({ pressed }) => [
                    styles.heroFrame,
                    {
                      backgroundColor: theme.surfaceMuted,
                      borderColor: theme.border,
                      borderWidth: theme.borderWidth,
                    },
                    pressed && styles.buttonPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={`Open ${artwork.title} in full-screen Comfort View`}
                >
                  <Image
                    source={{ uri: artwork.imageUrl }}
                    style={styles.heroImage}
                    resizeMode="contain"
                  />
                </Pressable>
                <Text style={[styles.caption, { color: theme.textSecondary }]}>
                  Tap image for full-screen Comfort View
                </Text>
              </>
            ) : (
              <View
                style={[
                  styles.heroPlaceholder,
                  {
                    backgroundColor: theme.surfaceMuted,
                    borderColor: theme.border,
                    borderWidth: theme.borderWidth,
                  },
                ]}
              >
                <Ionicons
                  name="image-outline"
                  size={56}
                  color={theme.placeholder}
                />
                <Text
                  style={[
                    styles.placeholderText,
                    { color: theme.textSecondary },
                  ]}
                >
                  No image available
                </Text>
              </View>
            )}

            <Text
              style={[styles.title, { color: theme.text }]}
              accessibilityRole="header"
            >
              {artwork.title}
            </Text>

            {artwork.creator ? (
              <Text style={[styles.artist, { color: theme.textSecondary }]}>
                {artwork.creator}
              </Text>
            ) : null}

            <View style={styles.metaSection}>
              <MetaRow label="Date" value={artwork.creationDate} theme={theme} />
              <MetaRow
                label="Gallery location"
                value={artwork.currentLocation}
                theme={theme}
              />
              <MetaRow
                label="Technique"
                value={artwork.technique}
                theme={theme}
              />
              <MetaRow
                label="Reference"
                value={artwork.tombstone}
                theme={theme}
              />
            </View>

            {loading ? (
              <View style={styles.inlineStatus}>
                <ActivityIndicator size="small" color={theme.text} />
                <Text
                  style={[
                    styles.inlineStatusText,
                    { color: theme.textSecondary },
                  ]}
                >
                  Loading additional museum notes...
                </Text>
              </View>
            ) : error ? (
              <View
                style={[
                  styles.inlineErrorBox,
                  {
                    borderColor: theme.border,
                    borderWidth: theme.borderWidth,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.inlineStatusText,
                    { color: theme.textSecondary },
                  ]}
                >
                  {error}
                </Text>
                <Pressable
                  onPress={retry}
                  style={({ pressed }) => [
                    styles.retrySmallButton,
                    {
                      borderColor: theme.border,
                      borderWidth: theme.borderWidth,
                      backgroundColor: pressed
                        ? theme.pressedSurface
                        : theme.surface,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Retry loading additional museum notes"
                >
                  <Text style={[styles.retrySmallText, { color: theme.text }]}>
                    Try again
                  </Text>
                </Pressable>
              </View>
            ) : null}

            {useScrollingFooter ? (
              <View
                style={[
                  styles.scrollingFooter,
                  {
                    borderTopColor: theme.border,
                    borderTopWidth: theme.borderWidth,
                  },
                ]}
              >
                {footerContent}
              </View>
            ) : null}
          </ScrollView>

          {!useScrollingFooter ? (
            <View
              style={[
                styles.footer,
                {
                  borderTopColor: theme.border,
                  borderTopWidth: theme.borderWidth,
                  backgroundColor: theme.background,
                },
              ]}
            >
              {footerContent}
            </View>
          ) : null}

          <ComfortViewModal
            visible={comfortOpen}
            imageUrl={artwork.imageUrl}
            title={artwork.title}
            creator={artwork.creator}
            onClose={() => setComfortOpen(false)}
          />
        </>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 12,
  },
  backButton: {
    alignSelf: "flex-start",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    minHeight: 48,
    justifyContent: "center",
  },
  backText: {
    fontSize: 16,
    fontWeight: "800",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  heroFrame: {
    width: "100%",
    height: 280,
    borderRadius: 8,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroPlaceholder: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginBottom: 18,
  },
  placeholderText: {
    fontSize: 15,
    fontWeight: "700",
  },
  caption: {
    marginTop: 8,
    marginBottom: 18,
    fontSize: 14,
    fontWeight: "700",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    lineHeight: 34,
    marginBottom: 8,
  },
  artist: {
    fontSize: 19,
    fontWeight: "700",
    lineHeight: 24,
    marginBottom: 18,
  },
  metaSection: {
    marginTop: 4,
  },
  metaRow: {
    borderTopWidth: 1,
    paddingVertical: 12,
    gap: 4,
  },
  metaLabel: {
    fontSize: 14,
    fontWeight: "800",
  },
  metaValue: {
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 22,
    flexShrink: 1,
  },
  inlineStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 14,
  },
  inlineErrorBox: {
    marginTop: 14,
    padding: 12,
    borderRadius: 8,
    gap: 10,
  },
  inlineStatusText: {
    fontSize: 14,
    fontWeight: "600",
    flexShrink: 1,
  },
  retrySmallButton: {
    alignSelf: "flex-start",
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    minHeight: 44,
    justifyContent: "center",
  },
  retrySmallText: {
    fontSize: 14,
    fontWeight: "800",
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
  },
  scrollingFooter: {
    marginTop: 24,
    paddingTop: 16,
  },
  source: {
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 10,
  },
  primaryButton: {
    width: "100%",
    minHeight: 56,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  primaryButtonText: {
    fontSize: 17,
    fontWeight: "800",
    textAlign: "center",
  },
  buttonPressed: {
    opacity: 0.75,
  },
  stateBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 28,
    gap: 12,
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
});