import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CategorySelectorButtons from '@/components/Buttons/CategorySelectorButtons';
import ViewAllButton from '@/components/Buttons/ViewAllButton';
import DishFeaturedCard from '@/components/dishes/DishFeaturedCard';
import DishGridCard from '@/components/dishes/DishGridCard';
import CartModal from '@/components/Modals/CartModal';
import { ThemedText } from '@/components/ThemedText';
import Content from '@/components/ui/Content';
import IconButton from '@/components/ui/IconButton';
import Screen from '@/components/ui/Screen';
import Section from '@/components/ui/Section';
import Shelf from '@/components/ui/Shelf';
import StatusMessage from '@/components/ui/StatusMessage';
import { useAuth } from '@/hooks/useAuth';
import { useCategoryFilter } from '@/hooks/useCategoryFilter';
import { useDishes } from '@/hooks/useDishes';
import { useDishModal } from '@/hooks/useDishModal';
import { sortDishes } from '@/utils/sortDishes';

const getGreeting = (hour: number) => {
  if (hour >= 5 && hour < 12) return 'Good Morning';
  if (hour >= 12 && hour < 18) return 'Good Afternoon';
  return 'Good Evening';
};

export default function HomeScreen() {
  const { user } = useAuth();
  const { dishes, loading, error } = useDishes();
  const { filtered, categoryProps } = useCategoryFilter(dishes, {
    withAll: false,
    initial: 'Dessert',
  });
  const { openDish, dishModal } = useDishModal();
  const [cartVisible, setCartVisible] = useState(false);
  const greeting = getGreeting(new Date().getHours());

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Content>
          <View style={styles.header}>
            <View style={styles.greeting}>
              <Ionicons
                name={
                  greeting === 'Good Evening' ? 'moon-outline' : 'sunny-outline'
                }
                size={28}
                color="#4d8194"
              />
              <ThemedText>{greeting}</ThemedText>
            </View>
            <IconButton
              icon="cart-outline"
              label="Open cart"
              onPress={() => setCartVisible(true)}
            />
          </View>
          {user && <ThemedText type="subtitle">{user.user_name}</ThemedText>}

          {dishes.length === 0 ? (
            <StatusMessage loading={loading} text={error} />
          ) : (
            <View style={styles.sections}>
              <Section title="Featured">
                <Shelf
                  items={dishes}
                  columns={{ tablet: 2, desktop: 3 }}
                  rows={2}
                  phoneCardWidth={310}
                  renderItem={item => (
                    <DishFeaturedCard
                      key={item.dish.id}
                      item={item}
                      onPress={() => openDish(item)}
                    />
                  )}
                />
              </Section>
              <Section title="Category" action={<ViewAllButton />}>
                <CategorySelectorButtons {...categoryProps} />
              </Section>
              <Section
                title="New Dishes"
                action={<ViewAllButton sort="created_desc" />}
              >
                <Shelf
                  items={sortDishes(filtered, 'created_desc')}
                  columns={{ tablet: 3, desktop: 5 }}
                  rows={2}
                  phoneCardWidth={220}
                  renderItem={item => (
                    <DishGridCard
                      key={item.dish.id}
                      item={item}
                      onPress={() => openDish(item)}
                    />
                  )}
                />
              </Section>
            </View>
          )}
        </Content>
      </ScrollView>

      <CartModal visible={cartVisible} onClose={() => setCartVisible(false)} />
      {dishModal}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  greeting: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sections: {
    marginTop: 16,
  },
});
