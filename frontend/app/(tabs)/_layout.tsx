import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { IconName } from '@/components/ui/IconButton';
import { colors } from '@/constants/theme';
import { useResponsive } from '@/hooks/useResponsive';

const TABS: { name: string; title: string; icon: IconName }[] = [
  { name: 'index', title: 'Home', icon: 'home' },
  { name: 'search', title: 'Search', icon: 'search' },
  { name: 'account', title: 'Account', icon: 'person' },
];

export default function TabLayout() {
  const { isPhone } = useResponsive();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: !isPhone,
        tabBarLabelPosition: 'below-icon',
        tabBarPosition: isPhone ? 'bottom' : 'left',
        tabBarVariant: isPhone ? 'uikit' : 'material',
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
      }}
    >
      {TABS.map(({ name, title, icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color }) => (
              <Ionicons name={icon} size={28} color={color} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
