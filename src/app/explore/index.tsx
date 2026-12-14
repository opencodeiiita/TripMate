import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import {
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
  PLACE_CATEGORIES,
  type CategoryFilter,
} from '@/features/places/mockPlaces';
import { useFilteredPlaces } from '@/features/places/useFilteredPlaces';
import { useTheme } from '@/hooks/use-theme';

export default function ExploreScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();
  const { query, setQuery, category, setCategory, places, status } =
    useFilteredPlaces();
  const [reloadKey, setReloadKey] = useState(0);

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  const renderPlaces = () => {
    if (status === 'loading') return <PlacesLoadingState />;
    if (status === 'error') {
      return <PlacesErrorState onRetry={() => setReloadKey((k) => k + 1)} />;
    }
    if (places.length === 0) {
      return <PlacesEmptyState query={query} category={category} />;
    }
    return (
      <View style={styles.list} key={reloadKey}>
        {places.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </View>
    );
  };

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <ThemedView style={styles.container}>
        <View style={styles.header}>
          <ThemedText type="title">Explore Places</ThemedText>
          <ThemedText themeColor="textSecondary">
            Discover stays, food and experiences for your next trip.
          </ThemedText>
        </View>

        <View
          style={[
            styles.searchBar,
            { backgroundColor: theme.backgroundElement },
          ]}>
          <SymbolView
            tintColor={theme.textSecondary}
            name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
            size={16}
          />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search places..."
            placeholderTextColor={theme.textSecondary}
            style={[styles.searchInput, { color: theme.text }]}
            autoCorrect={false}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')} hitSlop={8}>
              <SymbolView
                tintColor={theme.textSecondary}
                name={{ ios: 'xmark.circle.fill', android: 'cancel', web: 'cancel' }}
                size={16}
              />
            </Pressable>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}>
          {PLACE_CATEGORIES.map((cat) => {
            const selected = category === cat;
            return (
              <Pressable
                key={cat}
                onPress={() => setCategory(cat as CategoryFilter)}
                style={({ pressed }) => [
                  styles.chip,
                  {
                    backgroundColor: selected
                      ? theme.backgroundSelected
                      : theme.backgroundElement,
                  },
                  pressed && styles.chipPressed,
                ]}>
                <ThemedText
                  type="small"
                  style={selected ? styles.chipTextSelected : undefined}>
                  {cat}
                </ThemedText>
              </Pressable>
            );
          })}
        </ScrollView>

        {renderPlaces()}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
    width: '100%',
    paddingHorizontal: Spacing.four,
    gap: Spacing.three,
    paddingTop: Spacing.four,
  },
  header: {
    gap: Spacing.one,
    paddingTop: Spacing.two,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two + Spacing.half,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    padding: 0,
  },
  chipsRow: {
    gap: Spacing.two,
    paddingVertical: Spacing.one,
  },
  chip: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
  },
  chipPressed: {
    opacity: 0.8,
  },
  chipTextSelected: {
    fontWeight: '700',
  },
  list: {
    gap: Spacing.two,
    paddingBottom: Spacing.four,
  },
});
