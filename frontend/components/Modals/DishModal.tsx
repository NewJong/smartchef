import React, { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AddAllToCartButton from '@/components/Buttons/AddAllToCartButton';
import AddToStatisticsButton from '@/components/Buttons/AddToStatisticsButton';
import FavoriteButton from '@/components/Buttons/FavoriteButton';
import DishMeta from '@/components/dishes/DishMeta';
import NutrientList from '@/components/dishes/NutrientList';
import IngredientRow from '@/components/IngredientRow';
import { ThemedText } from '@/components/ThemedText';
import IconButton from '@/components/ui/IconButton';
import SegmentedControl from '@/components/ui/SegmentedControl';
import { colors } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { useResponsive } from '@/hooks/useResponsive';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';
import { getImageUri } from '@/utils/getImageUri';
import { pluralize } from '@/utils/pluralize';

const TABS = ['Ingredients', 'Instructions'] as const;

const splitSteps = (instruction: string) =>
  instruction
    .split(/Step\s*\d+\s*[:.]?/i)
    .map(step => step.trim())
    .filter(Boolean);

interface Props {
  item: DishWithIngredients;
  onClose: () => void;
}

export default function DishModal({ item, onClose }: Props) {
  const { isPhone } = useResponsive();
  const { top, bottom } = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>(TABS[0]);
  const { dish } = item;
  const buttonTop = { top: (isPhone ? top : 0) + 16 };

  return (
    <Modal
      visible
      transparent
      animationType={isPhone ? 'slide' : 'fade'}
      onRequestClose={onClose}
    >
      <View style={[styles.overlay, !isPhone && styles.dialogOverlay]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={isPhone ? styles.fullScreen : styles.dialog}>
          <ScrollView>
            <Image
              source={{ uri: getImageUri(dish.image) }}
              style={styles.image}
            />
            <View style={[styles.body, { paddingBottom: bottom + 24 }]}>
              <View>
                <View style={styles.row}>
                  <ThemedText type="title" style={styles.title}>
                    {dish.name}
                  </ThemedText>
                  <DishMeta dish={dish} timeOnly />
                </View>
                <Text style={styles.muted}>{dish.category}</Text>
              </View>

              <NutrientList dish={dish} />
              <SegmentedControl
                options={TABS}
                value={activeTab}
                onChange={setActiveTab}
              />
              {activeTab === 'Ingredients' ? (
                <IngredientsTab item={item} />
              ) : (
                <InstructionsTab instruction={dish.instruction} />
              )}
            </View>
          </ScrollView>
          <IconButton
            icon="close"
            label="Close dish"
            onPress={onClose}
            style={[styles.closeButton, buttonTop]}
          />
          <FavoriteButton
            item={item}
            style={[styles.favoriteButton, buttonTop]}
          />
        </View>
      </View>
    </Modal>
  );
}

function IngredientsTab({ item }: { item: DishWithIngredients }) {
  const { user } = useAuth();
  const { dish, ingredients } = item;

  return (
    <>
      <View>
        <View style={styles.row}>
          <ThemedText type="subtitle">Ingredients</ThemedText>
          {user && <AddToStatisticsButton dishId={dish.id} />}
        </View>
        <Text style={styles.muted}>
          {pluralize(ingredients.length, 'item')}
        </Text>
      </View>
      {ingredients.map(ingredient => (
        <IngredientRow key={ingredient.id} ingredient={ingredient}>
          <Text style={styles.quantity}>{ingredient.quantity}</Text>
        </IngredientRow>
      ))}
      {!user && (
        <Text style={styles.muted}>
          Log in to add ingredients to your cart and track statistics.
        </Text>
      )}
      {user && ingredients.length > 0 && (
        <AddAllToCartButton ingredients={ingredients} />
      )}
    </>
  );
}

function InstructionsTab({ instruction }: { instruction: string }) {
  const steps = splitSteps(instruction);

  return (
    <>
      <ThemedText type="subtitle">Instructions</ThemedText>
      {steps.length > 1 ? (
        steps.map((step, index) => (
          <View key={index} style={styles.step}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepNumber}>{index + 1}</Text>
            </View>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))
      ) : (
        <Text style={styles.instruction}>{instruction}</Text>
      )}
    </>
  );
}

const bodyText = {
  fontSize: 16,
  lineHeight: 24,
  color: colors.textBody,
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  dialogOverlay: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(10,37,51,0.5)',
  },
  fullScreen: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  dialog: {
    width: '100%',
    maxWidth: 760,
    maxHeight: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  image: {
    width: '100%',
    height: 300,
  },
  body: {
    gap: 20,
    marginTop: -32,
    paddingTop: 28,
    paddingHorizontal: 24,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: colors.surface,
  },
  closeButton: {
    position: 'absolute',
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
  favoriteButton: {
    position: 'absolute',
    right: 16,
    width: 40,
    height: 40,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  title: {
    flex: 1,
  },
  muted: {
    marginTop: 4,
    fontSize: 16,
    color: colors.textMuted,
  },
  quantity: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
  },
  step: {
    flexDirection: 'row',
    gap: 12,
  },
  stepBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  stepNumber: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.surface,
  },
  stepText: {
    ...bodyText,
    flex: 1,
  },
  instruction: bodyText,
});
