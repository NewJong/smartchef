import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import SortButton from '@/components/Buttons/SortButton';
import DishGrid from '@/components/dishes/DishGrid';
import AuthModal from '@/components/Modals/AuthModal';
import SettingsModal from '@/components/Modals/SettingsModal';
import StatisticsModal from '@/components/Modals/StatisticsModal';
import ProfileCard from '@/components/ProfileCard';
import Content from '@/components/ui/Content';
import IconButton from '@/components/ui/IconButton';
import Screen from '@/components/ui/Screen';
import ScreenHeader from '@/components/ui/ScreenHeader';
import Section from '@/components/ui/Section';
import StatusMessage from '@/components/ui/StatusMessage';
import { colors } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { useDishModal } from '@/hooks/useDishModal';
import { useFavorites } from '@/hooks/useFavorites';
import { SortOption, sortDishes } from '@/utils/sortDishes';

type OpenModal = 'auth' | 'settings' | 'statistics' | null;

export default function AccountScreen() {
  const { user, signOut } = useAuth();
  const { favoriteDishes } = useFavorites();
  const { openDish, dishModal } = useDishModal();
  const [openModal, setOpenModal] = useState<OpenModal>(null);
  const [sort, setSort] = useState<SortOption>('calories_desc');

  const closeModal = () => setOpenModal(null);

  return (
    <Screen>
      <ScreenHeader
        title="Account"
        left={
          <IconButton
            icon="stats-chart-outline"
            label="Open statistics"
            onPress={() => setOpenModal('statistics')}
          />
        }
        right={
          <IconButton
            icon="settings-outline"
            label="Open settings"
            onPress={() => setOpenModal('settings')}
          />
        }
      />
      <ScrollView>
        <Content>
          <View style={styles.profile}>
            <ProfileCard guestTitle="Log in to your account">
              <IconButton
                icon={user ? 'log-out-outline' : 'log-in-outline'}
                label={user ? 'Log out' : 'Log in'}
                size={20}
                onPress={() => (user ? signOut() : setOpenModal('auth'))}
                style={styles.authButton}
              />
            </ProfileCard>
          </View>
          <Section
            title="My Favorite Dishes"
            action={<SortButton value={sort} onChange={setSort} />}
          >
            {favoriteDishes.length > 0 ? (
              <DishGrid
                items={sortDishes(favoriteDishes, sort)}
                onPress={openDish}
              />
            ) : (
              <StatusMessage
                text={
                  user
                    ? 'Tap the heart on a dish to save it here.'
                    : 'Log in to see your favorite dishes.'
                }
              />
            )}
          </Section>
        </Content>
      </ScrollView>

      <AuthModal visible={openModal === 'auth'} onClose={closeModal} />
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
  profile: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingVertical: 8,
    marginBottom: 16,
  },
  authButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceAccent,
  },
});
