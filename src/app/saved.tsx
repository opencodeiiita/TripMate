import { StyleSheet } from 'react-native';

import { TabScreenShell } from '@/components/tab-screen-shell';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export default function SavedPlacesScreen() {
  return (
    <TabScreenShell
      title="Saved Places"
      subtitle="Bookmark destinations and spots you want to visit later.">
      <ThemedView type="backgroundElement" style={styles.card}>
        <ThemedText type="smallBold">No saved places yet</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          Save destinations from Explore to access them quickly while planning.
        </ThemedText>
      </ThemedView>
    </TabScreenShell>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.four,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
});
