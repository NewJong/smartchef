import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Avatar from '@/components/Avatar';
import LoginButton from '@/components/Buttons/LoginButton';
import SortButton from '@/components/Buttons/SortButton';
import DishGrid from '@/components/dishes/DishGrid';
import DishSuggestions from '@/components/dishes/DishSuggestions';
import SettingsModal from '@/components/Modals/SettingsModal';
import StatisticsModal from '@/components/Modals/StatisticsModal';
import { ThemedText } from '@/components/ThemedText';
import Button from '@/components/ui/Button';
import Content from '@/components/ui/Content';
import EmptyState from '@/components/ui/EmptyState';
import IconButton from '@/components/ui/IconButton';
import Screen from '@/components/ui/Screen';
import ScreenHeader from '@/components/ui/ScreenHeader';
import Section from '@/components/ui/Section';
import { colors } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { useDishModal } from '@/hooks/useDishModal';
import { useFavorites } from '@/hooks/useFavorites';
import { suggestSimilar } from '@/utils/dishes';
import { SortOption, sortDishes } from '@/utils/sortDishes';

type OpenModal = 'settings' | 'statistics' | null;

export default function AccountScreen() {
  const { user } = useAuth();
  const { favoriteDishes } = useFavorites();
  const { openDish, dishModal } = useDishModal();
  const [openModal, setOpenModal] = useState<OpenModal>(null);
  const [sort, setSort] = useState<SortOption>('created_desc');

  const closeModal = () => setOpenModal(null);

  return (
    <Screen>
      <ScreenHeader title={user ? user.user_name || 'Chef' : 'Account'}>
        {user && (
          <IconButton
            icon="settings-outline"
            label="Open settings"
            onPress={() => setOpenModal('settings')}
          />
        )}
      </ScreenHeader>
      <ScrollView>
        <Content style={styles.content}>
          {user ? (
            <>
              <View style={styles.profile}>
                <Avatar size={64} />
                <ThemedText
                  color={colors.textMuted}
                  numberOfLines={1}
                  style={styles.email}
                >
                  {user.email}
                </ThemedText>
                <Button
                  title="Statistics"
                  variant="soft"
                  icon="stats-chart"
                  onPress={() => setOpenModal('statistics')}
                />
              </View>
              {favoriteDishes.length > 0 ? (
                <>
                  <Section
                    title="Favorites"
                    action={<SortButton value={sort} onChange={setSort} />}
                  >
                    <DishGrid
                      items={sortDishes(favoriteDishes, sort)}
                      onPress={openDish}
                    />
                  </Section>
                  <DishSuggestions
                    title="More like your favorites"
                    pick={dishes => suggestSimilar(dishes, favoriteDishes)}
                  />
                </>
              ) : (
                <EmptyState
                  title="No favorites yet"
                  hint="Tap the heart on a dish and it will wait for you here."
                  suggestions="Any of these look good?"
                />
              )}
            </>
          ) : (
            <EmptyState
              title="Keep the dishes you love"
              hint="Log in to save favorites, fill a shopping cart and see what you cook most."
              suggestions="Have a look around first"
            >
              <LoginButton title="Log in or sign up" />
            </EmptyState>
          )}
        </Content>
      </ScrollView>

      <SettingsModal visible={openModal === 'settings'} onClose={closeModal} />
      <StatisticsModal
        visible={openModal === 'statistics'}
        onClose={closeModal}
      />
      {dishModal}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 32,
    paddingBottom: 32,
  },
  profile: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 14,
  },
  email: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 150,
  },
});
