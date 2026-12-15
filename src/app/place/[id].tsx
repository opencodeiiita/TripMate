import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSyncExternalStore } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useThemeMode } from "@/context/theme-mode";
import { mockPlaces } from "@/features/places/mockPlaces";
import { savedPlacesStore } from "@/features/places/savedPlaces";

const theme = {
  light: {
    background: "#F7F8F5",
    surface: "#FFFFFF",
    ink: "#18302E",
    muted: "#687B76",
    border: "#E3EAE5",
    accent: "#157367",
    pale: "#EAF4EF",
  },
  dark: {
    background: "#111D1B",
    surface: "#1C2B28",
    ink: "#F5F8F3",
    muted: "#A9BAB3",
    border: "#344640",
    accent: "#8ED5BD",
    pale: "#294139",
  },
};

const subscribe = savedPlacesStore.subscribe;

export default function PlaceDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colorMode } = useThemeMode();
  const colors = theme[colorMode];
  const insets = useSafeAreaInsets();
  const savedIds = useSyncExternalStore(
    subscribe,
    savedPlacesStore.getSnapshot,
    savedPlacesStore.getSnapshot,
  );

  const place = mockPlaces.find((p) => p.id === id);

  if (!place) {
    return (
      <View
        style={[
          styles.page,
          styles.center,
          {
            backgroundColor: colors.background,
            paddingTop: Platform.OS === "web" ? 32 : insets.top + 20,
          },
        ]}
      >
        <Text style={[styles.notFoundTitle, { color: colors.ink }]}>
          Place not found
        </Text>
        <Text style={[styles.notFoundBody, { color: colors.muted }]}>
          We couldn't find a place with that ID.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={[styles.backButton, { backgroundColor: colors.accent }]}
        >
          <Text style={[styles.backButtonText, { color: colors.background }]}>
            ← Back to Explore
          </Text>
        </Pressable>
      </View>
    );
  }

  const isSaved = savedIds.has(place.id);

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.page,
        {
          paddingTop: Platform.OS === "web" ? 32 : insets.top + 20,
          paddingBottom: insets.bottom + 40,
        },
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back to Explore"
        onPress={() => router.back()}
        style={[styles.backLink, { borderColor: colors.border }]}
      >
        <Text style={[styles.backLinkText, { color: colors.accent }]}>
          ← Back
        </Text>
      </Pressable>

      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Image
          source={place.image}
          style={styles.heroImage}
          contentFit="cover"
          accessibilityLabel={place.name}
        />
        <View style={styles.body}>
          <Text style={[styles.category, { color: colors.accent }]}>
            {place.category.toUpperCase()}
          </Text>
          <Text style={[styles.title, { color: colors.ink }]}>{place.name}</Text>
          <Text style={[styles.location, { color: colors.muted }]}>
            ⌖ {place.location}
          </Text>
          <Text style={[styles.description, { color: colors.ink }]}>
            {place.description}
          </Text>

          <View style={styles.infoGrid}>
            <View style={[styles.infoItem, { backgroundColor: colors.pale }]}>
              <Text style={[styles.infoLabel, { color: colors.muted }]}>Category</Text>
              <Text style={[styles.infoValue, { color: colors.ink }]}>{place.category}</Text>
            </View>
            <View style={[styles.infoItem, { backgroundColor: colors.pale }]}>
              <Text style={[styles.infoLabel, { color: colors.muted }]}>Location</Text>
              <Text style={[styles.infoValue, { color: colors.ink }]}>{place.location}</Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: isSaved }}
            accessibilityLabel={isSaved ? "Unsave place" : "Save place"}
            onPress={() => savedPlacesStore.toggle(place.id)}
            style={({ pressed }) => [
              styles.saveButton,
              {
                backgroundColor: isSaved ? colors.pale : colors.accent,
                borderColor: colors.border,
              },
              pressed && styles.pressed,
            ]}
          >
            <Text
              style={[
                styles.saveButtonText,
                { color: isSaved ? colors.accent : colors.background },
              ]}
            >
              {isSaved ? "★ Saved — tap to unsave" : "☆ Save this place"}
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    paddingHorizontal: 24,
    maxWidth: 860,
    width: "100%",
    alignSelf: "center",
  },
  center: { alignItems: "center", justifyContent: "center", gap: 12 },
  backLink: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 16,
  },
  backLinkText: { fontSize: 14, fontWeight: "700" },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
  },
  heroImage: { width: "100%", height: 260 },
  body: { padding: 24 },
  category: { fontSize: 12, fontWeight: "800", letterSpacing: 1.5 },
  title: { fontSize: 26, fontWeight: "800", marginTop: 6 },
  location: { fontSize: 14, marginTop: 6 },
  description: { fontSize: 15, lineHeight: 22, marginTop: 16 },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 20,
  },
  infoItem: { borderRadius: 12, padding: 14, minWidth: 180, flex: 1 },
  infoLabel: { fontSize: 11, fontWeight: "700", textTransform: "uppercase", letterSpacing: 1 },
  infoValue: { fontSize: 15, fontWeight: "700", marginTop: 4 },
  saveButton: {
    marginTop: 20,
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 14,
    alignItems: "center",
  },
  saveButtonText: { fontSize: 15, fontWeight: "800" },
  pressed: { opacity: 0.85 },
  notFoundTitle: { fontSize: 24, fontWeight: "800" },
  notFoundBody: { fontSize: 15 },
  backButton: { borderRadius: 14, paddingHorizontal: 22, paddingVertical: 13, marginTop: 8 },
  backButtonText: { fontSize: 15, fontWeight: "800" },
});
