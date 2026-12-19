import React from 'react';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TabIcon from '@/components/TabIcon';
import { colors, fonts } from '@/constants/theme';
import { useCart } from '@/hooks/useCart';
import { useResponsive } from '@/hooks/useResponsive';

const TABS = [
  { name: 'index', title: 'Home', icon: 'home' },
  { name: 'search', title: 'Search', icon: 'search' },
  { name: 'cart', title: 'Cart', icon: 'cart' },
  { name: 'account', title: 'Account', icon: 'person' },
] as const;

const PHONE_BAR_HEIGHT = 60;

export default function TabLayout() {
  const { isPhone } = useResponsive();
  const { bottom } = useSafeAreaInsets();
  const { items } = useCart();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarLabelPosition: 'below-icon',
        tabBarPosition: isPhone ? 'bottom' : 'left',
        tabBarVariant: isPhone ? 'uikit' : 'material',
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontFamily: fonts.strong, fontSize: 12 },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderColor: colors.divider,
          ...(isPhone && { height: PHONE_BAR_HEIGHT + bottom, paddingTop: 4 }),
        },
      }}
    >
      {TABS.map(({ name, title, icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ focused, color }) => (
              <TabIcon
                icon={icon}
                focused={focused}
                color={color}
                badge={name === 'cart' ? items.length : undefined}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
