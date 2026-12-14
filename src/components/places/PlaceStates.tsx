import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface PlacesEmptyStateProps {
  query: string;
  category: string;
  onReset: () => void;
}

interface PlacesErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export function PlacesLoadingState() {
  const theme = useTheme();

  return (
    <ThemedView type="backgroundElement" style={styles.stateBox}>
      <ActivityIndicator size="large" color={theme.text} />
      <ThemedText type="smallBold">Loading places...</ThemedText>
      <ThemedText type="small" themeColor="textSecondary" style={styles.centerText}>
        Fetching destinations around you.
      </ThemedText>
    </ThemedView>
  );
}

export function PlacesEmptyState({ query, category, onReset }: PlacesEmptyStateProps) {
  const theme = useTheme();

  return (
    <ThemedView type="backgroundElement" style={styles.stateBox}>
      <ThemedText type="smallBold">No matching places</ThemedText>
      <ThemedText type="small" themeColor="textSecondary" style={styles.centerText}>
        {query.trim()
          ? `No places named "${query.trim()}" found in ${category}.`
          : `No places available in ${category} yet.`}
      </ThemedText>
      <Pressable
        onPress={onReset}
        style={({ pressed }) => [
          styles.actionButton,
          { backgroundColor: theme.backgroundSelected },
          pressed && styles.pressed,
        ]}>
        <ThemedText type="smallBold">Reset filters</ThemedText>
      </Pressable>
    </ThemedView>
  );
}

export function PlacesErrorState({
  message = 'Unable to load places right now.',
  onRetry,
}: PlacesErrorStateProps) {
  const theme = useTheme();

  return (
    <ThemedView type="backgroundElement" style={styles.stateBox}>
      <ThemedText type="smallBold">Something went wrong</ThemedText>
      <ThemedText type="small" themeColor="textSecondary" style={styles.centerText}>
        {message}
      </ThemedText>
      <Pressable
        onPress={onRetry}
        style={({ pressed }) => [
          styles.actionButton,
          { backgroundColor: theme.backgroundSelected },
          pressed && styles.pressed,
        ]}>
        <View>
          <ThemedText type="smallBold">Try again</ThemedText>
        </View>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  stateBox: {
    borderRadius: 16,
    padding: Spacing.four,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    marginTop: Spacing.two,
  },
  centerText: {
    textAlign: 'center',
  },
  actionButton: {
    marginTop: Spacing.one,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: 999,
  },
  pressed: {
    opacity: 0.75,
  },
});
