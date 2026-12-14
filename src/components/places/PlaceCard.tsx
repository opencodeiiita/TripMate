import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { Place, SpecificPlaceCategory } from '@/features/places/mockPlaces';
import { useTheme } from '@/hooks/use-theme';

interface PlaceCardProps {
  place: Place;
  onPress: (place: Place) => void;
}

const CATEGORY_ICONS = {
  Hotels: { ios: 'bed.double.fill', android: 'hotel', web: 'hotel' },
  Restaurants: { ios: 'fork.knife', android: 'restaurant', web: 'restaurant' },
  Cafes: { ios: 'cup.and.saucer.fill', android: 'local_cafe', web: 'local_cafe' },
  Attractions: { ios: 'star.fill', android: 'star', web: 'star' },
  Parks: { ios: 'leaf.fill', android: 'park', web: 'park' },
  Museums: { ios: 'building.columns.fill', android: 'museum', web: 'museum' },
} as const satisfies Record<SpecificPlaceCategory, { ios: string; android: string; web: string }>;

export function PlaceCard({ place, onPress }: PlaceCardProps) {
  const theme = useTheme();
  const icon = CATEGORY_ICONS[place.category];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${place.name}, ${place.category} in ${place.location}`}
      onPress={() => onPress(place)}
      style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}>
      <ThemedView
        type="backgroundElement"
        style={[styles.card, { borderColor: theme.backgroundSelected }]}>
        <View style={[styles.imagePlaceholder, { backgroundColor: `${place.accentColor}1F` }]}>
          <View style={[styles.iconBadge, { backgroundColor: `${place.accentColor}33` }]}>
            <SymbolView
              name={{ ios: icon.ios, android: icon.android, web: icon.web }}
              tintColor={place.accentColor}
              size={24}
            />
          </View>
          <View style={[styles.categoryChip, { backgroundColor: theme.background }]}>
            <ThemedText style={styles.categoryText}>{place.category}</ThemedText>
          </View>
        </View>

        <View style={styles.cardBody}>
          <ThemedText type="smallBold" numberOfLines={2} style={styles.placeName}>
            {place.name}
          </ThemedText>

          <View style={styles.locationRow}>
            <SymbolView
              name={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }}
              tintColor={theme.textSecondary}
              size={14}
            />
            <ThemedText
              type="small"
              themeColor="textSecondary"
              numberOfLines={1}
              style={styles.locationText}>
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
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  imagePlaceholder: {
    height: 112,
    padding: Spacing.three,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryChip: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: 999,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  cardBody: {
    padding: Spacing.three,
    gap: Spacing.two,
  },
  placeName: {
    fontSize: 16,
    lineHeight: 22,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  locationText: {
    flex: 1,
  },
});
