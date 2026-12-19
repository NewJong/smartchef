import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/constants/theme';

export default function Screen({ children }: React.PropsWithChildren) {
  const { top } = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { paddingTop: top + 16 }]}>{children}</View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
