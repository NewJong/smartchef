import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AddAllToCartButton from '@/components/Buttons/AddAllToCartButton';
import AddToStatisticsButton from '@/components/Buttons/AddToStatisticsButton';
import FavoriteButton from '@/components/Buttons/FavoriteButton';
import LoginButton from '@/components/Buttons/LoginButton';
import DishMeta from '@/components/dishes/DishMeta';
import IngredientRow from '@/components/IngredientRow';
import { ThemedText } from '@/components/ThemedText';
import IconButton from '@/components/ui/IconButton';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import { colors, radius } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { useResponsive } from '@/hooks/useResponsive';
import { Dish } from '@/interfaces/Dish';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';
import { ModalProps } from '@/interfaces/ModalProps';

const NUTRIENTS = [
  { label: 'Protein', field: 'proteins' },
  { label: 'Fat', field: 'fats' },
  { label: 'Carbs', field: 'carbs' },
] as const;

const splitSteps = (instruction: string) =>
  instruction
    .split(/Step\s*\d+\s*[:.]?/i)
    .map(step => step.trim())
    .filter(Boolean);

interface Props extends ModalProps {
  item: DishWithIngredients;
}

export default function DishModal({ item, visible, onClose }: Props) {
  const { user } = useAuth();
  const { isPhone } = useResponsive();
  const { top, bottom } = useSafeAreaInsets();
  const { dish, ingredients } = item;
  const buttonTop = { top: (isPhone ? top : 0) + 16 };

  return (
    <Modal
      visible={visible}
      transparent
      animationType={isPhone ? 'slide' : 'fade'}
      onRequestClose={onClose}
    >
      <View style={[styles.overlay, !isPhone && styles.dialogOverlay]}>
        <Pressable
          accessibilityLabel="Close dish"
          style={StyleSheet.absoluteFill}
          onPress={onClose}
        />
        <View style={[styles.page, !isPhone && styles.dialog]}>
          <ScrollView>
            <Photo
              image={dish.image}
              style={isPhone ? styles.squarePhoto : styles.widePhoto}
            />
            <FavoriteButton item={item} style={[styles.favorite, buttonTop]} />
            <View style={styles.body}>
              <View style={styles.heading}>
                <ThemedText type="display" accessibilityRole="header">
                  {dish.name}
                </ThemedText>
                <DishMeta dish={dish} type="label" />
              </View>
              <Nutrients dish={dish} />
              <View style={[styles.recipe, !isPhone && styles.sideBySide]}>
                {ingredients.length > 0 && (
                  <View style={!isPhone && styles.ingredients}>
                    <Section title="Ingredients">
                      <View>
                        {ingredients.map(ingredient => (
                          <IngredientRow
                            key={ingredient.id}
                            ingredient={ingredient}
                          >
                            <ThemedText type="label">
                              {ingredient.quantity}
                            </ThemedText>
                          </IngredientRow>
                        ))}
                      </View>
                    </Section>
                  </View>
                )}
                <View style={!isPhone && styles.steps}>
                  <Section title="Method">
                    <Steps instruction={dish.instruction} />
                  </Section>
                </View>
              </View>
            </View>
          </ScrollView>
          <View style={[styles.actions, { paddingBottom: (bottom || 4) + 12 }]}>
            {user ? (
              <>
                <AddToStatisticsButton dishId={dish.id} style={styles.action} />
                {ingredients.length > 0 && (
                  <AddAllToCartButton
                    ingredients={ingredients}
                    style={styles.action}
                  />
                )}
              </>
            ) : (
              <LoginButton
                title="Log in to save and shop"
                style={styles.action}
              />
            )}
          </View>
          <IconButton
            icon="close"
            label="Close dish"
            color={colors.onPhoto}
            onPress={onClose}
            style={[styles.close, buttonTop]}
          />
        </View>
      </View>
    </Modal>
  );
}

function Nutrients({ dish }: { dish: Dish }) {
  return (
    <View style={styles.nutrients}>
      {NUTRIENTS.map(({ label, field }) => (
        <View key={field} style={styles.nutrient}>
          <ThemedText type="title">{dish[field]} g</ThemedText>
          <ThemedText type="small" color={colors.textMuted}>
            {label}
          </ThemedText>
        </View>
      ))}
    </View>
  );
}

function Steps({ instruction }: { instruction: string }) {
  const steps = splitSteps(instruction);
  if (steps.length < 2) return <ThemedText>{instruction}</ThemedText>;

  return steps.map((step, index) => (
    <View key={index} style={styles.step}>
      <ThemedText type="title" color={colors.primary} style={styles.number}>
        {index + 1}
      </ThemedText>
      <ThemedText style={styles.stepText}>{step}</ThemedText>
    </View>
  ));
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  dialogOverlay: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.scrim,
  },
  page: {
    flex: 1,
    backgroundColor: colors.background,
  },
  dialog: {
    width: '100%',
    maxWidth: 920,
    borderRadius: radius.sheet,
    overflow: 'hidden',
  },
  squarePhoto: {
    width: '100%',
    aspectRatio: 1,
  },
  widePhoto: {
    width: '100%',
    height: 340,
  },
  body: {
    gap: 24,
    padding: 20,
    paddingBottom: 32,
  },
  heading: {
    gap: 8,
  },
  nutrients: {
    flexDirection: 'row',
    paddingVertical: 14,
    borderRadius: radius.photo,
    backgroundColor: colors.tint,
  },
  nutrient: {
    flex: 1,
    alignItems: 'center',
  },
  recipe: {
    gap: 32,
  },
  sideBySide: {
    flexDirection: 'row',
    gap: 40,
  },
  ingredients: {
    flex: 2,
  },
  steps: {
    flex: 3,
  },
  step: {
    flexDirection: 'row',
    gap: 8,
  },
  number: {
    width: 34,
  },
  stepText: {
    flex: 1,
    paddingTop: 5,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    paddingTop: 12,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    backgroundColor: colors.background,
  },
  action: {
    flex: 1,
    paddingHorizontal: 10,
  },
  close: {
    position: 'absolute',
    left: 16,
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.scrim,
  },
  favorite: {
    position: 'absolute',
    right: 16,
  },
});
