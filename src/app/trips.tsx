import { StyleSheet } from 'react-native';

import { TabScreenShell } from '@/components/tab-screen-shell';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export default function MyTripsScreen() {
  return (
    <TabScreenShell
      title="My Trips"
      subtitle="View and organize your upcoming and past itineraries.">
      <ThemedView type="backgroundElement" style={styles.card}>
        <ThemedText type="smallBold">No planned trips yet</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          Your upcoming itineraries, schedules, and trip checklists will appear here.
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
