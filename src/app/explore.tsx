
import { useMemo, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  useColorScheme,
} from 'react-native';

import { SymbolView } from 'expo-symbols';

import { ThemedText } from '@/components/themed-text';
import { PlaceCard } from '@/components/places/PlaceCard';

import {
  mockPlaces,
  type PlaceCategory,
} from '@/features/places/mockPlaces';

import {
  ExploreColors,
  type ExploreTheme,
} from '@/features/places/exploreTheme';

type CategoryFilter = 'All' | PlaceCategory;

const categories: CategoryFilter[] = [
  'All',
  'Hotels',
  'Restaurants',
  'Cafes',
  'Attractions',
  'Parks',
  'Museums',
];

export default function ExploreScreen() {
  // Detect the device's current system theme
  const scheme = useColorScheme();

  // Select the appropriate TripMate palette
  const colors =
    ExploreColors[scheme === 'dark' ? 'dark' : 'light'];

  const styles = createStyles(colors);

  const [searchQuery, setSearchQuery] = useState('');

  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');

  const [status, setStatus] = useState<
    'loading' | 'success' | 'error'
  >('success');

  // Combined search and category filtering
  const filteredPlaces = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return mockPlaces.filter((place) => {
      const matchesSearch = place.name
        .toLowerCase()
        .includes(query);

      const matchesCategory =
        selectedCategory === 'All' ||
        place.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // First matching place becomes featured
  const featuredPlace = filteredPlaces[0];

  // Remaining places appear in the two-column grid
  const remainingPlaces = filteredPlaces.slice(1);

  const handlePlacePress = (placeId: string) => {
    Alert.alert(
      'Place selected',
      `Selected place ID: ${placeId}`,
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerText}>
            <ThemedText style={styles.heading}>
              Explore
            </ThemedText>

            <ThemedText style={styles.subtitle}>
              Find your next somewhere.
            </ThemedText>
          </View>

          <View style={styles.compassButton}>
            <SymbolView
              name={{
                ios: 'safari',
                android: 'explore',
                web: 'compass',
              }}
              tintColor={colors.forest}
              size={23}
            />
          </View>
        </View>

        {/* SEARCH */}
        <View style={styles.searchContainer}>
          <SymbolView
            name={{
              ios: 'magnifyingglass',
              android: 'search',
              web: 'search',
            }}
            tintColor={colors.sage}
            size={20}
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search places..."
            placeholderTextColor={colors.secondaryText}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            returnKeyType="search"
          />

          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => setSearchQuery('')}
              hitSlop={10}
            >
              <SymbolView
                name={{
                  ios: 'xmark.circle.fill',
                  android: 'cancel',
                  web: 'x-circle',
                }}
                tintColor={colors.secondaryText}
                size={19}
              />
            </Pressable>
          )}
        </View>

        {/* CATEGORY FILTERS */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>
            Categories
          </ThemedText>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          >
            {categories.map((category) => {
              const selected =
                selectedCategory === category;

              return (
                <Pressable
                  key={category}
                  onPress={() => setSelectedCategory(category)}
                  style={[
                    styles.categoryChip,
                    {
                      backgroundColor: selected
                        ? colors.forest
                        : colors.paleSage,
                    },
                  ]}
                >
                  <ThemedText
                    style={{
                      color: selected
                        ? colors.background
                        : colors.text,
                      fontSize: 13,
                      fontWeight: selected ? '700' : '500',
                    }}
                  >
                    {category}
                  </ThemedText>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* PLACES */}
        {status === 'loading' ? (
          <View style={styles.stateContainer}>
            <ActivityIndicator
              size="large"
              color={colors.forest}
            />

            <ThemedText style={styles.stateText}>
              Discovering places...
            </ThemedText>
          </View>
        ) : status === 'error' ? (
          <View style={styles.stateContainer}>
            <ThemedText style={styles.sectionTitle}>
              Something went wrong
            </ThemedText>

            <ThemedText style={styles.stateText}>
              Unable to load places. Please try again.
            </ThemedText>

            <Pressable
              style={styles.retryButton}
              onPress={() => setStatus('success')}
            >
              <ThemedText style={styles.retryText}>
                Try again
              </ThemedText>
            </Pressable>
          </View>
        ) : filteredPlaces.length === 0 ? (
          <View style={styles.stateContainer}>
            <SymbolView
              name={{
                ios: 'map',
                android: 'map',
                web: 'map',
              }}
              tintColor={colors.sage}
              size={36}
            />

            <ThemedText style={styles.sectionTitle}>
              No places found
            </ThemedText>

            <ThemedText style={styles.stateText}>
              Try another search or category.
            </ThemedText>

            <Pressable
              onPress={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
            >
              <ThemedText style={styles.clearFilters}>
                Clear filters
              </ThemedText>
            </Pressable>
          </View>
        ) : (
          <>
            {/* FEATURED DESTINATION */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <ThemedText style={styles.sectionTitle}>
                  Featured destination
                </ThemedText>

                <ThemedText style={styles.countText}>
                  01 / {String(filteredPlaces.length).padStart(2, '0')}
                </ThemedText>
              </View>

              {featuredPlace && (
                <PlaceCard
                  key={featuredPlace.id}
                  place={featuredPlace}
                  variant="featured"
                  onPress={handlePlacePress}
                  colors={colors}
                />
              )}
            </View>

            {/* TWO-COLUMN GRID */}
            {remainingPlaces.length > 0 && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <ThemedText style={styles.sectionTitle}>
                    Explore more
                  </ThemedText>

                  <ThemedText style={styles.countText}>
                    {remainingPlaces.length} places
                  </ThemedText>
                </View>

                <View style={styles.grid}>
                  {remainingPlaces.map((place) => (
                    <View
                      key={place.id}
                      style={styles.gridItem}
                    >
                      <PlaceCard
                        place={place}
                        variant="grid"
                        onPress={handlePlacePress}
                        colors={colors}
                      />
                    </View>
                  ))}
                </View>
              </View>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}

// Dynamic styles based on the selected system theme
const createStyles = (colors: ExploreTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },

    scrollContent: {
      paddingHorizontal: 20,
      paddingTop: 45,
      paddingBottom: 130,
      gap: 28,
    },

    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },

    headerText: {
      gap: 5,
    },

    heading: {
      color: colors.text,
      fontSize: 32,
      fontWeight: '800',
      letterSpacing: -1,
    },

    subtitle: {
      color: colors.secondaryText,
      fontSize: 14,
    },

    compassButton: {
      width: 46,
      height: 46,
      borderRadius: 23,
      backgroundColor: colors.paleSage,
      justifyContent: 'center',
      alignItems: 'center',
    },

    searchContainer: {
      height: 54,
      backgroundColor: colors.surface,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: 15,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 11,
    },

    searchInput: {
      flex: 1,
      height: '100%',
      color: colors.text,
      fontSize: 14,
    },

    section: {
      gap: 15,
    },

    sectionTitle: {
      color: colors.text,
      fontSize: 19,
      fontWeight: '700',
    },

    categoryList: {
      gap: 9,
      paddingRight: 10,
    },

    categoryChip: {
      paddingHorizontal: 17,
      paddingVertical: 10,
      borderRadius: 24,
    },

    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },

    countText: {
      color: colors.secondaryText,
      fontSize: 12,
    },

    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      rowGap: 14,
    },

    gridItem: {
      width: '48%',
    },

    stateContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 55,
      gap: 14,
    },

    stateText: {
      color: colors.secondaryText,
      fontSize: 13,
      textAlign: 'center',
    },

    clearFilters: {
      color: colors.forest,
      fontWeight: '700',
      fontSize: 14,
    },

    retryButton: {
      backgroundColor: colors.forest,
      paddingHorizontal: 22,
      paddingVertical: 11,
      borderRadius: 12,
    },

    retryText: {
      color: colors.background,
      fontWeight: '700',
    },
  });
