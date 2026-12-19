import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import CategorySelectorButtons from '@/components/Buttons/CategorySelectorButtons';
import SortButton from '@/components/Buttons/SortButton';
import DishCard from '@/components/dishes/DishCard';
import { DishGridSkeleton } from '@/components/dishes/DishGrid';
import DishSuggestions from '@/components/dishes/DishSuggestions';
import { ThemedText } from '@/components/ThemedText';
import Button from '@/components/ui/Button';
import Content from '@/components/ui/Content';
import EmptyState from '@/components/ui/EmptyState';
import IconButton from '@/components/ui/IconButton';
import Screen from '@/components/ui/Screen';
import ScreenHeader from '@/components/ui/ScreenHeader';
import StatusMessage from '@/components/ui/StatusMessage';
import Tappable from '@/components/ui/Tappable';
import TextField from '@/components/ui/TextField';
import { DISH_COLUMNS, GRID_GAP, MAX_CONTENT_WIDTH } from '@/constants/layout';
import { colors, radius } from '@/constants/theme';
import { useDishes } from '@/hooks/useDishes';
import { useDishModal } from '@/hooks/useDishModal';
import { useResponsive } from '@/hooks/useResponsive';
import { filterDishes, getCategories, suggestSimilar } from '@/utils/dishes';
import { pluralize } from '@/utils/format';
import { SortOption, sortDishes } from '@/utils/sortDishes';

const SKELETONS = 10;
const FEW_RESULTS = 6;

type Params = { category?: string; time?: string; sort?: SortOption };

export default function SearchScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<Params>();
  const { gutter, select } = useResponsive();
  const { dishes, loading, error } = useDishes();
  const { openDish, dishModal } = useDishModal();
  const [text, setText] = useState('');

  const category = params.category || undefined;
  const maxTime = Number(params.time) || undefined;
  const sort = params.sort || 'created_desc';
  const columns = select(DISH_COLUMNS);

  const categories = useMemo(() => getCategories(dishes), [dishes]);
  const results = useMemo(
    () => sortDishes(filterDishes(dishes, { text, category, maxTime }), sort),
    [dishes, text, category, maxTime, sort],
  );

  const clearFilters = () => {
    setText('');
    router.setParams({ category: '', time: '' });
  };

  const renderEmpty = () => {
    if (loading) return <DishGridSkeleton count={SKELETONS} />;
    if (error) return <StatusMessage text={error} />;
    return (
      <EmptyState
        title="No dish fits that"
        hint="Try an ingredient such as tomato or egg, or loosen the filters."
        suggestions="Or cook one of these"
      >
        <Button title="Clear filters" onPress={clearFilters} />
      </EmptyState>
    );
  };

  return (
    <Screen>
      <ScreenHeader title="Search" />
      <Content style={styles.search}>
        <TextField
          icon="search-outline"
          placeholder="Dish or ingredient"
          returnKeyType="search"
          value={text}
          onChangeText={setText}
        >
          {text !== '' && (
            <IconButton
              icon="close-circle"
              label="Clear search"
              size={20}
              color={colors.textMuted}
              onPress={() => setText('')}
            />
          )}
        </TextField>
      </Content>

      <FlatList
        key={columns}
        data={results}
        numColumns={columns}
        keyExtractor={({ dish }) => String(dish.id)}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={columns * 4}
        maxToRenderPerBatch={columns * 2}
        windowSize={5}
        contentContainerStyle={[styles.list, { paddingHorizontal: gutter }]}
        columnWrapperStyle={styles.row}
        ListHeaderComponent={
          <View style={styles.filters}>
            <CategorySelectorButtons
              categories={categories}
              selected={category}
              onSelect={key => router.setParams({ category: key ?? '' })}
            />
            <View style={styles.summary}>
              <ThemedText color={colors.textMuted}>
                {loading
                  ? 'Loading dishes'
                  : pluralize(results.length, 'dish', 'dishes')}
              </ThemedText>
              {maxTime && (
                <Tappable
                  accessibilityLabel="Remove the time limit"
                  style={styles.timeChip}
                  onPress={() => router.setParams({ time: '' })}
                >
                  <ThemedText type="label">Up to {maxTime} min</ThemedText>
                  <Ionicons name="close" size={16} color={colors.text} />
                </Tappable>
              )}
              <View style={styles.sort}>
                <SortButton
                  value={sort}
                  onChange={option => router.setParams({ sort: option })}
                />
              </View>
            </View>
          </View>
        }
        ListEmptyComponent={renderEmpty()}
        ListFooterComponent={
          results.length > 0 && results.length < FEW_RESULTS ? (
            <View style={styles.more}>
              <DishSuggestions
                title="More to try"
                pick={all => suggestSimilar(all, results)}
              />
            </View>
          ) : null
        }
        renderItem={({ item }) => (
          <View style={[styles.cell, { width: `${100 / columns}%` }]}>
            <DishCard item={item} onPress={() => openDish(item)} />
          </View>
        )}
      />
      {dishModal}
    </Screen>
  );
}

const styles = StyleSheet.create({
  search: {
    marginBottom: 12,
  },
  list: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
    paddingBottom: 32,
  },
  filters: {
    gap: 4,
    marginBottom: 8,
  },
  summary: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: 12,
  },
  timeChip: {
    minHeight: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    borderRadius: radius.pill,
    backgroundColor: colors.yolk,
  },
  sort: {
    marginLeft: 'auto',
  },
  more: {
    marginTop: 24,
  },
  row: {
    marginHorizontal: -GRID_GAP / 2,
  },
  cell: {
    padding: GRID_GAP / 2,
  },
});
