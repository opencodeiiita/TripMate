import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function PlacesLoadingState() {
  const theme = useTheme();
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={theme.textSecondary} />
      <ThemedText type="small" themeColor="textSecondary">
        Loading places…
      </ThemedText>
    </View>
  );
}

export function PlacesEmptyState({ query, category }: { query: string; category: string }) {
  return (
    <View style={styles.center}>
      <ThemedText style={styles.emoji}>🔍</ThemedText>
      <ThemedText type="smallBold">No places found</ThemedText>
      <ThemedText type="small" themeColor="textSecondary" style={styles.centerText}>
        Nothing matches {query ? `"${query}"` : 'your filters'}
        {category !== 'All' ? ` in ${category}` : ''}. Try a different search or category.
      </ThemedText>
    </View>
  );
}

export function PlacesErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <View style={styles.center}>
      <ThemedText style={styles.emoji}>⚠️</ThemedText>
      <ThemedText type="smallBold">Could not load places</ThemedText>
      <ThemedText type="small" themeColor="textSecondary" style={styles.centerText}>
        Something went wrong while fetching places. Please try again later.
      </ThemedText>
      {onRetry ? (
        <ThemedView
          type="backgroundElement"
          style={styles.retryButton}>
          <ThemedText
            type="smallBold"
            onPress={onRetry}>
            Retry
          </ThemedText>
        </ThemedView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.six,
  },
  centerText: {
    textAlign: 'center',
    paddingHorizontal: Spacing.four,
  },
  emoji: {
    fontSize: 32,
  },
  retryButton: {
    marginTop: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.three,
  },
});
