import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { type Href, useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';

import { PlaceCard } from '@/components/places/PlaceCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import {
  CATEGORY_FILTERS,
  type CategoryFilter,
  MOCK_PLACES,
  type Place,
} from '@/features/places/mockPlaces';
import { useTheme } from '@/hooks/use-theme';

function filterPlaces(
  places: Place[],
  searchQuery: string,
  selectedCategory: CategoryFilter
): Place[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return places.filter((place) => {
    const matchesCategory =
      selectedCategory === 'All' || place.category === selectedCategory;
    const matchesSearch =
      normalizedQuery.length === 0 ||
      place.name.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });
}

export default function ExploreScreen() {
  const router = useRouter();
  const theme = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [isLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const filteredPlaces = useMemo(
    () => filterPlaces(MOCK_PLACES, searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  const handlePlacePress = (place: Place) => {
    router.push(`/places/${place.id}` as Href);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  const renderStateContent = () => {
    if (isLoading) {
      return (
        <View style={styles.stateContainer}>
          <ActivityIndicator size="large" color={theme.text} />
          <ThemedText type="small" themeColor="textSecondary">
            Loading places...
          </ThemedText>
        </View>
      );
    }

    if (errorMessage) {
      return (
        <View style={styles.stateContainer}>
          <SymbolView
            name={{ ios: 'exclamationmark.triangle', android: 'error_outline', web: 'error_outline' }}
            size={32}
            tintColor={theme.textSecondary}
          />
          <ThemedText type="smallBold">Something went wrong</ThemedText>
          <ThemedText type="small" themeColor="textSecondary" style={styles.stateSubtext}>
            {errorMessage}
          </ThemedText>
          <Pressable
            onPress={() => setErrorMessage(null)}
            style={({ pressed }) => [styles.stateButton, pressed && styles.pressed]}>
            <ThemedView type="backgroundSelected" style={styles.stateButtonInner}>
              <ThemedText type="smallBold">Try Again</ThemedText>
            </ThemedView>
          </Pressable>
        </View>
      );
    }

    return (
      <View style={styles.stateContainer}>
        <SymbolView
          name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
          size={32}
          tintColor={theme.textSecondary}
        />
        <ThemedText type="smallBold">No matching places</ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.stateSubtext}>
          Try adjusting your search or selecting a different category.
        </ThemedText>
        {(searchQuery.length > 0 || selectedCategory !== 'All') && (
          <Pressable
            onPress={handleResetFilters}
            style={({ pressed }) => [styles.stateButton, pressed && styles.pressed]}>
            <ThemedView type="backgroundSelected" style={styles.stateButtonInner}>
              <ThemedText type="smallBold">Clear Filters</ThemedText>
            </ThemedView>
          </Pressable>
        )}
      </View>
    );
  };

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.contentWrapper}>
          <View style={styles.header}>
            <ThemedText type="title">Explore Places</ThemedText>
            <ThemedText type="subtitle" themeColor="textSecondary">
              Discover destinations, local favorites, and hidden gems.
            </ThemedText>
          </View>

          <ThemedView type="backgroundElement" style={styles.searchContainer}>
            <SymbolView
              name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
              size={18}
              tintColor={theme.textSecondary}
            />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search places..."
              placeholderTextColor={theme.textSecondary}
              style={[styles.searchInput, { color: theme.text }]}
              returnKeyType="search"
              autoCorrect={false}
              accessibilityLabel="Search places"
            />
            {searchQuery.length > 0 && (
              <Pressable
                onPress={() => setSearchQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                hitSlop={8}
                style={({ pressed }) => pressed && styles.pressed}>
                <SymbolView
                  name={{ ios: 'xmark.circle.fill', android: 'cancel', web: 'cancel' }}
                  size={18}
                  tintColor={theme.textSecondary}
                />
              </Pressable>
            )}
          </ThemedView>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsContainer}
            style={styles.chipsScroll}>
            {CATEGORY_FILTERS.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <Pressable
                  key={category}
                  onPress={() => setSelectedCategory(category)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isActive }}
                  style={({ pressed }) => pressed && styles.pressed}>
                  <ThemedView
                    type={isActive ? 'backgroundSelected' : 'backgroundElement'}
                    style={[styles.chip, isActive && styles.chipActive]}>
                    <ThemedText
                      type={isActive ? 'smallBold' : 'small'}
                      themeColor={isActive ? 'text' : 'textSecondary'}>
                      {category}
                    </ThemedText>
                  </ThemedView>
                </Pressable>
              );
            })}
          </ScrollView>

          <FlatList
            data={isLoading || errorMessage ? [] : filteredPlaces}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <PlaceCard place={item} onPress={handlePlacePress} />
            )}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={renderStateContent}
          />
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  contentWrapper: {
    flex: 1,
    paddingHorizontal: Spacing.four,
  },
  header: {
    gap: Spacing.two,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.three,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    gap: Spacing.two,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: Spacing.one,
  },
  chipsScroll: {
    flexGrow: 0,
    marginTop: Spacing.three,
    marginBottom: Spacing.three,
  },
  chipsContainer: {
    gap: Spacing.two,
    paddingRight: Spacing.two,
  },
  chip: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
  },
  chipActive: {
    borderWidth: 1,
    borderColor: 'rgba(128, 128, 128, 0.25)',
  },
  listContent: {
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.four,
    flexGrow: 1,
  },
  stateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.six,
    gap: Spacing.two,
  },
  stateSubtext: {
    textAlign: 'center',
    maxWidth: 280,
  },
  stateButton: {
    marginTop: Spacing.two,
  },
  stateButtonInner: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.three,
  },
  pressed: {
    opacity: 0.75,
  },
});
