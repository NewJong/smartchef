import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Grid from '@/components/ui/Grid';
import { colors } from '@/constants/theme';
import { Dish } from '@/interfaces/Dish';

const COLUMNS = { phone: 2, tablet: 4, desktop: 4 };

export default function NutrientList({ dish }: { dish: Dish }) {
  const nutrients = [
    { icon: 'leaf-outline', text: `${dish.carbs}g carbs` },
    { icon: 'nutrition-outline', text: `${dish.proteins}g proteins` },
    { icon: 'flame-outline', text: `${dish.calories} Kcal` },
    { icon: 'pizza-outline', text: `${dish.fats}g fats` },
  ] as const;

  return (
    <Grid columns={COLUMNS}>
      {nutrients.map(({ icon, text }) => (
        <View key={icon} style={styles.item}>
          <View style={styles.icon}>
            <Ionicons name={icon} size={24} color={colors.text} />
          </View>
          <Text style={styles.text}>{text}</Text>
        </View>
      ))}
    </Grid>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceMuted,
  },
  text: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
  },
});
