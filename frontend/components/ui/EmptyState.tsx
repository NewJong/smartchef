import React from 'react';
import { StyleSheet, View } from 'react-native';
import DishSuggestions, {
  PickDishes,
} from '@/components/dishes/DishSuggestions';
import { ThemedText } from '@/components/ThemedText';
import { colors, radius } from '@/constants/theme';

interface Props {
  title: string;
  hint: string;
  suggestions?: string;
  pick?: PickDishes;
}

export default function EmptyState({
  title,
  hint,
  suggestions,
  pick,
  children,
}: React.PropsWithChildren<Props>) {
  return (
    <View style={styles.container}>
      <View style={styles.panel}>
        <ThemedText type="title">{title}</ThemedText>
        <ThemedText color={colors.textMuted} style={styles.hint}>
          {hint}
        </ThemedText>
        {children && <View style={styles.action}>{children}</View>}
      </View>
      {suggestions && <DishSuggestions title={suggestions} pick={pick} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 28,
  },
  panel: {
    alignItems: 'flex-start',
    gap: 8,
    padding: 24,
    borderRadius: radius.photo,
    backgroundColor: colors.tint,
  },
  hint: {
    maxWidth: 480,
  },
  action: {
    marginTop: 8,
  },
});
