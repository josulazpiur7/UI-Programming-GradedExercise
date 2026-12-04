import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSettings } from "../context/SettingsContext";
import { AppTheme } from "../theme/theme";

type SettingRowProps = {
  title: string;
  description: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  theme: AppTheme;
  isLargeText: boolean;
};

function SettingToggleCard({
  title,
  description,
  value,
  onValueChange,
  theme,
  isLargeText,
}: SettingRowProps) {
  const offTrackColor = theme.isHighContrast ? "#555555" : "#6E6E73";

  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      style={({ pressed }) => [
        styles.card,
        isLargeText && styles.cardStacked,
        {
          backgroundColor: pressed ? theme.pressedSurface : theme.surface,
          borderColor: theme.border,
          borderWidth: theme.borderWidth,
        },
      ]}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={`${title}. ${description}`}
    >
      <View style={styles.cardTextColumn}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>{title}</Text>
        <Text style={[styles.cardDescription, { color: theme.textSecondary }]}>
          {description}
        </Text>
      </View>

      <View style={styles.switchColumn}>
        <Switch
          value={value}
          onValueChange={onValueChange}
          ios_backgroundColor={offTrackColor}
          trackColor={{
            false: offTrackColor,
            true: theme.accent,
          }}
          thumbColor={
            value && theme.isHighContrast ? "#000000" : "#FFFFFF"
          }
          importantForAccessibility="no"
        />
        <Text style={[styles.switchStateText, { color: theme.text }]}>
          {value ? "ON" : "OFF"}
        </Text>
      </View>
    </Pressable>
  );
}

export default function SettingsScreen() {
  const {
    highContrast,
    dataSaver,
    continuity,
    lastQuery,
    theme,
    setHighContrast,
    setDataSaver,
    setContinuity,
    clearLastQuery,
  } = useSettings();

  const { fontScale } = useWindowDimensions();
  const isLargeText = fontScale > 1.35;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={["top", "left", "right"]}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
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
          <Text
            style={[styles.eyebrow, { color: theme.text }]}
            maxFontSizeMultiplier={2}
          >
            PREFERENCES
          </Text>
          <Text
            style={[styles.title, { color: theme.text }]}
            maxFontSizeMultiplier={2}
          >
            Settings
          </Text>
        </View>

        <View style={styles.body}>
          <SettingToggleCard
            title="High Contrast Mode"
            description="Switches to a pure black background with high-contrast text, thicker borders, and yellow highlights for easier reading."
            value={highContrast}
            onValueChange={(next) => {
              setHighContrast(next);
            }}
            theme={theme}
            isLargeText={isLargeText}
          />

          <SettingToggleCard
            title="Data Saver Mode"
            description="Hides artwork thumbnails in Search results to reduce mobile data usage. Opening an artwork still displays its full image."
            value={dataSaver}
            onValueChange={(next) => {
              setDataSaver(next);
            }}
            theme={theme}
            isLargeText={isLargeText}
          />

          <SettingToggleCard
            title="Remember Last Search"
            description="Restores your previous search term automatically when you reopen Pocket Gallery."
            value={continuity}
            onValueChange={(next) => {
              setContinuity(next);
            }}
            theme={theme}
            isLargeText={isLargeText}
          />

          <View
            style={[
              styles.infoCard,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
                borderWidth: theme.borderWidth,
              },
            ]}
          >
            <Text style={[styles.cardTitle, { color: theme.text }]}>
              Saved Search Session
            </Text>
            <Text
              style={[styles.cardDescription, { color: theme.textSecondary }]}
            >
              {lastQuery
                ? `Current saved search: "${lastQuery}"`
                : "No search term saved yet."}
            </Text>

            {lastQuery ? (
              <Pressable
                onPress={() => {
                  clearLastQuery();
                }}
                style={({ pressed }) => [
                  styles.secondaryButton,
                  {
                    borderColor: theme.border,
                    borderWidth: theme.borderWidth,
                    backgroundColor: pressed
                      ? theme.pressedSurface
                      : theme.surface,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel="Clear saved search term"
              >
                <Text
                  style={[styles.secondaryButtonText, { color: theme.text }]}
                >
                  Clear saved search
                </Text>
              </Pressable>
            ) : null}
          </View>

          <View
            style={[
              styles.footer,
              { borderTopColor: theme.borderMuted },
            ]}
          >
            <Text style={[styles.footerTitle, { color: theme.text }]}>
              About Pocket Gallery
            </Text>
            <Text style={[styles.footerText, { color: theme.textSecondary }]}>
              Artwork records and public-domain images are provided by the
              Cleveland Museum of Art Open Access API (CC0 1.0 Universal).
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 28,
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
  body: {
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 14,
  },
  card: {
    borderRadius: 8,
    padding: 16,
    minHeight: 72,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
  },
  cardStacked: {
    flexDirection: "column",
    alignItems: "flex-start",
  },
  cardTextColumn: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  switchColumn: {
    alignItems: "center",
    gap: 4,
  },
  switchStateText: {
    fontSize: 12,
    fontWeight: "800",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
  },
  cardDescription: {
    fontSize: 15,
    fontWeight: "500",
    lineHeight: 21,
  },
  infoCard: {
    borderRadius: 8,
    padding: 16,
    gap: 8,
  },
  secondaryButton: {
    alignSelf: "flex-start",
    marginTop: 6,
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: "800",
  },
  footer: {
    marginTop: 8,
    paddingTop: 14,
    borderTopWidth: 1,
    gap: 4,
  },
  footerTitle: {
    fontSize: 13,
    fontWeight: "800",
  },
  footerText: {
    fontSize: 13,
    lineHeight: 19,
  },
});