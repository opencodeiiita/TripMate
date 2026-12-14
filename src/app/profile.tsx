import { StyleSheet } from 'react-native';

import { TabScreenShell } from '@/components/tab-screen-shell';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export default function ProfileScreen() {
  return (
    <TabScreenShell
      title="Profile"
      subtitle="Manage your TripMate preferences and travel profile.">
      <ThemedView type="backgroundElement" style={styles.card}>
        <ThemedText type="smallBold">Traveler Account</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          Account details, currency preferences, and offline settings will live here.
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
