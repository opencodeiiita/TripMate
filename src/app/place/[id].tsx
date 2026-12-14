import { SymbolView } from 'expo-symbols';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { MOCK_PLACES } from '@/features/places/mockPlaces';
import { useTheme } from '@/hooks/use-theme';

export default function PlaceDetailsScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const place = MOCK_PLACES.find((p) => p.id === id);

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}>
      <Stack.Screen
        options={{
          title: place?.name ?? 'Place',
          headerBackTitle: 'Explore',
        }}
      />
      {place ? (
        <ThemedView type="backgroundElement" style={styles.card}>
          <View style={styles.imagePlaceholder}>
            <ThemedText style={styles.emoji}>{place.emoji}</ThemedText>
          </View>
          <View style={styles.info}>
            <ThemedText type="title">{place.name}</ThemedText>
            <ThemedText themeColor="textSecondary">
              {place.category} · {place.location}
            </ThemedText>
            <ThemedText>{place.description}</ThemedText>
          </View>
        </ThemedView>
      ) : (
        <View style={styles.missing}>
          <ThemedText type="subtitle">Place not found</ThemedText>
          <ThemedText themeColor="textSecondary">
            This place may have been removed.
          </ThemedText>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <ThemedText type="linkPrimary">Go back</ThemedText>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    padding: Spacing.four,
    gap: Spacing.three,
  },
  card: {
    borderRadius: Spacing.three,
    padding: Spacing.four,
    gap: Spacing.three,
    alignItems: 'center',
  },
  imagePlaceholder: {
    width: 96,
    height: 96,
    borderRadius: Spacing.three,
    backgroundColor: 'rgba(127,127,127,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 48,
  },
  info: {
    gap: Spacing.two,
    alignItems: 'center',
  },
  missing: {
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.six,
  },
  backButton: {
    marginTop: Spacing.two,
  },
});
