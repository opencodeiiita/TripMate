
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { Image } from 'expo-image';

import { ThemedText } from '@/components/themed-text';
import type { Place } from '@/features/places/mockPlaces';
import type { ExploreTheme } from '@/features/places/exploreTheme';

interface PlaceCardProps {
  place: Place;
  variant?: 'featured' | 'grid';
  onPress: (id: string) => void;
  colors: ExploreTheme;
}

const categoryIcons: Record<string, string> = {
  Hotels: '🏨',
  Restaurants: '🍽️',
  Cafes: '☕',
  Attractions: '🏛️',
  Parks: '🌳',
  Museums: '🖼️',
};

export function PlaceCard({
  place,
  variant = 'grid',
  onPress,
  colors,
}: PlaceCardProps) {
  const [imageError, setImageError] = useState(false);

  const isFeatured = variant === 'featured';
  const showImage = place.image && !imageError;

  const styles = createStyles(colors);

  return (
    <Pressable
      onPress={() => onPress(place.id)}
      style={({ pressed }) => [
        styles.card,
        isFeatured ? styles.featuredCard : styles.gridCard,
        { opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <View
        style={[
          styles.imageContainer,
          isFeatured ? styles.featuredImage : styles.gridImage,
        ]}
      >
        {showImage ? (
          <Image
            source={{ uri: place.image! }}
            style={styles.image}
            contentFit="cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <View style={styles.placeholder}>
            <ThemedText style={styles.placeholderIcon}>
              {categoryIcons[place.category] ?? '📍'}
            </ThemedText>

            <ThemedText style={styles.placeholderText}>
              Photo coming soon
            </ThemedText>
          </View>
        )}

        {isFeatured && (
          <View style={styles.featuredLabel}>
            <ThemedText style={styles.featuredLabelText}>
              FEATURED DESTINATION
            </ThemedText>
          </View>
        )}
      </View>

      <View style={styles.details}>
        <ThemedText
          numberOfLines={isFeatured ? 2 : 1}
          style={[
            styles.name,
            isFeatured && styles.featuredName,
          ]}
        >
          {place.name}
        </ThemedText>

        <View style={styles.categoryRow}>
          <ThemedText style={styles.categoryIcon}>
            {categoryIcons[place.category] ?? '📍'}
          </ThemedText>

          <ThemedText style={styles.category}>
            {place.category}
          </ThemedText>
        </View>

        <View style={styles.locationRow}>
          <ThemedText style={styles.locationIcon}>
            📍
          </ThemedText>

          <ThemedText
            numberOfLines={2}
            style={styles.location}
          >
            {place.location}
          </ThemedText>
        </View>
      </View>
    </Pressable>
  );
}

const createStyles = (colors: ExploreTheme) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderRadius: 18,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: colors.border,
    },

    featuredCard: {
      width: '100%',
      marginBottom: 4,
    },

    gridCard: {
      flex: 1,
      marginBottom: 4,
    },

    imageContainer: {
      width: '100%',
      backgroundColor: colors.placeholder,
      position: 'relative',
    },

    featuredImage: {
      height: 210,
    },

    gridImage: {
      height: 125,
    },

    image: {
      width: '100%',
      height: '100%',
    },

    placeholder: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
    },

    placeholderIcon: {
      fontSize: 34,
    },

    placeholderText: {
      color: colors.secondaryText,
      fontSize: 11,
    },

    featuredLabel: {
      position: 'absolute',
      left: 12,
      top: 12,
      backgroundColor: colors.forest,
      paddingHorizontal: 12,
      paddingVertical: 7,
      borderRadius: 20,
    },

    featuredLabelText: {
      color: colors.background,
      fontSize: 9,
      fontWeight: '700',
      letterSpacing: 1,
    },

    details: {
      padding: 13,
      gap: 7,
    },

    name: {
      color: colors.text,
      fontSize: 15,
      fontWeight: '700',
    },

    featuredName: {
      fontSize: 21,
    },

    categoryRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },

    categoryIcon: {
      fontSize: 12,
    },

    category: {
      color: colors.sage,
      fontSize: 12,
      fontWeight: '600',
    },

    locationRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 4,
    },

    locationIcon: {
      fontSize: 11,
    },

    location: {
      flex: 1,
      color: colors.secondaryText,
      fontSize: 11,
      lineHeight: 16,
    },
  });
