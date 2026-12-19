import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import Appear from '@/components/ui/Appear';
import Photo from '@/components/ui/Photo';
import Tappable from '@/components/ui/Tappable';
import { colors, radius } from '@/constants/theme';
import { Ingredient } from '@/interfaces/Ingredient';

interface Props {
  ingredient: Pick<Ingredient, 'name' | 'image'>;
  selected?: boolean;
  onPress?: () => void;
}

export default function IngredientRow({
  ingredient,
  selected,
  onPress,
  children,
}: React.PropsWithChildren<Props>) {
  const content = (
    <>
      <View>
        <Photo image={ingredient.image} style={styles.photo} />
        {selected && (
          <Appear offset={6} duration={180} style={styles.check}>
            <Ionicons name="checkmark" size={14} color={colors.surface} />
          </Appear>
        )}
      </View>
      <ThemedText
        type={selected ? 'label' : 'body'}
        color={selected ? colors.primary : colors.text}
        style={styles.name}
      >
        {ingredient.name}
      </ThemedText>
    </>
  );

  return (
    <View style={styles.row}>
      {onPress ? (
        <Tappable
          accessibilityRole="checkbox"
          aria-checked={selected}
          onPress={onPress}
          style={styles.main}
        >
          {content}
        </Tappable>
      ) : (
        <View style={styles.main}>{content}</View>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  main: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  photo: {
    width: 48,
    height: 48,
    borderRadius: radius.control,
  },
  check: {
    position: 'absolute',
    right: -6,
    bottom: -6,
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  name: {
    flex: 1,
  },
});
