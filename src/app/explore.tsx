import { SymbolView } from 'expo-symbols';
import { useMemo, useState } from 'react';
import {
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PlaceCard } from '@/components/places/PlaceCard';
import {
  PlacesEmptyState,
  PlacesErrorState,
  PlacesLoadingState,
} from '@/components/places/PlaceStates';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import {
  filterPlaces,
  MOCK_PLACES,
  Place,
  PLACE_CATEGORIES,
  PlaceCategory,
} from '@/features/places/mockPlaces';
import { useTheme } from '@/hooks/use-theme';

export default function ExploreScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const theme = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PlaceCategory>('All');
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [isLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const filteredPlaces = useMemo(
    () => filterPlaces(MOCK_PLACES, searchQuery, selectedCategory),
    [searchQuery, selectedCategory],
  );

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  const handlePlacePress = (place: Place) => {
    // Prepared for future Place Details route contract (`/places/${place.id}`)
    setSelectedPlace(place);
  };

  const listBottomPadding = safeAreaInsets.bottom + BottomTabInset + Spacing.four;

  const listHeader = (
    <View style={styles.headerSection}>
      <View style={styles.titleBlock}>
        <ThemedText type="title">Explore Places</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          Discover hotels, restaurants, cafes, parks, and local attractions.
        </ThemedText>
      </View>

      <ThemedView
        type="backgroundElement"
        style={[styles.searchContainer, { borderColor: theme.backgroundSelected }]}>
        <SymbolView
          name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
          tintColor={theme.textSecondary}
          size={18}
        />
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search places..."
          placeholderTextColor={theme.textSecondary}
          accessibilityLabel="Search places"
          returnKeyType="search"
          style={[styles.searchInput, { color: theme.text }]}
        />
        {searchQuery.length > 0 && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            onPress={() => setSearchQuery('')}
            style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}>
            <SymbolView
              name={{ ios: 'xmark.circle.fill', android: 'cancel', web: 'cancel' }}
              tintColor={theme.textSecondary}
              size={18}
            />
          </Pressable>
        )}
      </ThemedView>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}>
        {PLACE_CATEGORIES.map((category) => {
          const isSelected = category === selectedCategory;
          return (
            <Pressable
              key={category}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              onPress={() => setSelectedCategory(category)}
              style={({ pressed }) => [
                styles.chip,
                {
                  backgroundColor: isSelected ? theme.text : theme.backgroundElement,
                  borderColor: isSelected ? theme.text : theme.backgroundSelected,
                },
                pressed && styles.pressed,
              ]}>
              <ThemedText
                type="smallBold"
                style={{ color: isSelected ? theme.background : theme.text }}>
                {category}
              </ThemedText>
            </Pressable>
          );
        })}
      </ScrollView>

      {selectedPlace && (
        <ThemedView
          type="backgroundElement"
          style={[styles.selectionBanner, { borderColor: theme.backgroundSelected }]}>
          <View style={styles.selectionCopy}>
            <ThemedText type="smallBold" numberOfLines={1}>
              {selectedPlace.name}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {selectedPlace.category} · ID: {selectedPlace.id}
            </ThemedText>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Dismiss selected place"
            onPress={() => setSelectedPlace(null)}
            style={({ pressed }) => pressed && styles.pressed}>
            <SymbolView
              name={{ ios: 'xmark', android: 'close', web: 'close' }}
              tintColor={theme.textSecondary}
              size={16}
            />
          </Pressable>
        </ThemedView>
      )}

      <View style={styles.resultsMeta}>
        <ThemedText type="small" themeColor="textSecondary">
          {filteredPlaces.length} {filteredPlaces.length === 1 ? 'place' : 'places'} found
        </ThemedText>
      </View>
    </View>
  );

  const renderBodyState = () => {
    if (isLoading) {
      return <PlacesLoadingState />;
    }
    if (errorMessage) {
      return (
        <PlacesErrorState
          message={errorMessage}
          onRetry={() => setErrorMessage(null)}
        />
      );
    }
    return (
      <PlacesEmptyState
        query={searchQuery}
        category={selectedCategory}
        onReset={handleResetFilters}
      />
    );
  };

  return (
    <ThemedView style={styles.screen}>
      <FlatList
        data={isLoading || errorMessage ? [] : filteredPlaces}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PlaceCard place={item} onPress={handlePlacePress} />}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={renderBodyState}
        ItemSeparatorComponent={() => <View style={styles.cardGap} />}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: Platform.OS === 'web' ? Spacing.six : safeAreaInsets.top + Spacing.three,
            paddingBottom: listBottomPadding,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
  },
  listContent: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.three,
  },
  headerSection: {
    gap: Spacing.three,
    marginBottom: Spacing.two,
  },
  titleBlock: {
    gap: Spacing.one,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: Spacing.three,
    height: 46,
    gap: Spacing.two,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  clearButton: {
    padding: Spacing.half,
  },
  chipsRow: {
    gap: Spacing.two,
    paddingVertical: Spacing.half,
  },
  chip: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: 999,
    borderWidth: 1,
  },
  selectionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.three,
    borderRadius: 12,
    borderWidth: 1,
    gap: Spacing.two,
  },
  selectionCopy: {
    flex: 1,
    gap: 2,
  },
  resultsMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardGap: {
    height: Spacing.three,
  },
  pressed: {
    opacity: 0.7,
  },
});
