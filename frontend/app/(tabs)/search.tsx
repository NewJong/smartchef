import React, { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CategorySelectorButtons from '@/components/Buttons/CategorySelectorButtons';
import ViewAllButton from '@/components/Buttons/ViewAllButton';
import DishMiniCard from '@/components/dishes/DishMiniCard';
import DishRowCard from '@/components/dishes/DishRowCard';
import DishListModal from '@/components/Modals/DishListModal';
import Content from '@/components/ui/Content';
import Grid from '@/components/ui/Grid';
import Screen from '@/components/ui/Screen';
import Section from '@/components/ui/Section';
import Shelf from '@/components/ui/Shelf';
import StatusMessage from '@/components/ui/StatusMessage';
import { colors, shadow } from '@/constants/theme';
import { useCategoryFilter } from '@/hooks/useCategoryFilter';
import { useDishes } from '@/hooks/useDishes';
import { useDishModal } from '@/hooks/useDishModal';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';
import { fetchData, getErrorMessage } from '@/utils/fetchData';
import { sortDishes } from '@/utils/sortDishes';

const QUICK_DISHES = 6;

export default function SearchScreen() {
  const { dishes, loading, error } = useDishes();
  const { filtered, categoryProps } = useCategoryFilter(dishes);
  const { openDish, dishModal } = useDishModal();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<DishWithIngredients[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [resultsVisible, setResultsVisible] = useState(false);

  const handleSearch = async () => {
    const text = query.trim();
    if (!text) return;
    try {
      setResults(
        await fetchData<DishWithIngredients[]>(
          `dishes/search?q=${encodeURIComponent(text)}`,
        ),
      );
      setMessage(`No recipes found for "${text}"`);
    } catch (err) {
      setResults([]);
      setMessage(getErrorMessage(err));
    }
    setResultsVisible(true);
  };

  return (
    <Screen>
      <Content style={styles.header}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={24} color={colors.text} />
          <TextInput
            style={styles.input}
            placeholder="Search"
            placeholderTextColor={colors.textMuted}
            returnKeyType="search"
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSearch}
          />
        </View>
      </Content>

      <ScrollView>
        <Content>
          {dishes.length === 0 ? (
            <StatusMessage loading={loading} text={error} />
          ) : (
            <>
              <View style={styles.categories}>
                <CategorySelectorButtons {...categoryProps} />
              </View>
              <Section
                title="Low calorie dishes"
                action={<ViewAllButton sort="calories_asc" />}
              >
                <Shelf
                  items={sortDishes(filtered, 'calories_asc')}
                  columns={{ tablet: 5, desktop: 8 }}
                  phoneCardWidth={108}
                  renderItem={item => (
                    <DishMiniCard
                      key={item.dish.id}
                      item={item}
                      onPress={() => openDish(item)}
                    />
                  )}
                />
              </Section>
              <Section
                title="Quick Cooking"
                action={<ViewAllButton sort="time_asc" />}
              >
                <Grid columns={{ phone: 1, tablet: 2, desktop: 3 }}>
                  {sortDishes(filtered, 'time_asc')
                    .slice(0, QUICK_DISHES)
                    .map(item => (
                      <DishRowCard
                        key={item.dish.id}
                        item={item}
                        onPress={() => openDish(item)}
                      />
                    ))}
                </Grid>
              </Section>
            </>
          )}
        </Content>
      </ScrollView>

      <DishListModal
        visible={resultsVisible}
        onClose={() => setResultsVisible(false)}
        title="Search Results"
        dishes={results}
        message={message}
      />
      {dishModal}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 18,
    backgroundColor: colors.surface,
    ...shadow,
  },
  input: {
    flex: 1,
    minWidth: 0,
    fontSize: 18,
    color: colors.text,
  },
  categories: {
    marginBottom: 20,
  },
});
