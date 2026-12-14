import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { Place } from '@/features/places/mockPlaces';
import { useTheme } from '@/hooks/use-theme';

interface PlaceCardProps {
  place: Place;
  onPress?: (place: Place) => void;
}

export function PlaceCard({ place, onPress }: PlaceCardProps) {
  const theme = useTheme();
  const [imageError, setImageError] = useState(false);
  const showPlaceholder = !place.imageUrl || imageError;

  return (
    <Pressable
      onPress={() => onPress?.(place)}
      accessibilityRole="button"
      accessibilityLabel={`${place.name}, ${place.category}, ${place.location}`}
      style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}>
      <ThemedView type="backgroundElement" style={styles.card}>
        {showPlaceholder ? (
          <ThemedView type="backgroundSelected" style={styles.imagePlaceholder}>
            <SymbolView
              name={{ ios: 'photo', android: 'image', web: 'image' }}
              size={28}
              tintColor={theme.textSecondary}
            />
          </ThemedView>
        ) : (
          <Image
            source={{ uri: place.imageUrl }}
            style={styles.image}
            contentFit="cover"
            transition={200}
            onError={() => setImageError(true)}
          />
        )}

        <View style={styles.body}>
          <View style={styles.headerRow}>
            <ThemedText type="smallBold" style={styles.name} numberOfLines={2}>
              {place.name}
            </ThemedText>
            <ThemedView type="backgroundSelected" style={styles.badge}>
              <ThemedText type="small" style={styles.badgeText} numberOfLines={1}>
                {place.category}
              </ThemedText>
            </ThemedView>
          </View>

          <View style={styles.locationRow}>
            <SymbolView
              name={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }}
              size={14}
              tintColor={theme.textSecondary}
            />
            <ThemedText type="small" themeColor="textSecondary" style={styles.location} numberOfLines={1}>
              {place.location}
            </ThemedText>
          </View>
        </View>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    width: '100%',
  },
  pressed: {
    opacity: 0.8,
  },
  card: {
    borderRadius: Spacing.three,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 160,
  },
  imagePlaceholder: {
    width: '100%',
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    padding: Spacing.three,
    gap: Spacing.two,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  name: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
  badge: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: Spacing.two,
    flexShrink: 0,
  },
  badgeText: {
    fontSize: 12,
    lineHeight: 16,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  location: {
    flex: 1,
  },
});
