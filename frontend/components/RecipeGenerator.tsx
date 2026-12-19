import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import Appear from '@/components/ui/Appear';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import Skeleton from '@/components/ui/Skeleton';
import StatusMessage from '@/components/ui/StatusMessage';
import TextField from '@/components/ui/TextField';
import { colors, radius } from '@/constants/theme';
import { generateRecipe } from '@/utils/generateRecipe';

const LINE_WIDTHS = ['60%', '100%', '94%', '98%', '72%'] as const;

interface Props {
  ingredients: string[];
  hint: string;
  onGenerated: () => void;
}

export default function RecipeGenerator({
  ingredients,
  hint,
  onGenerated,
}: Props) {
  const [request, setRequest] = useState('');
  const [recipe, setRecipe] = useState('');
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setFailed(false);
    try {
      setRecipe(await generateRecipe(ingredients, request));
      setRequest('');
      onGenerated();
    } catch (error) {
      console.error('Error generating recipe:', error);
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.panel}>
      <Section title="Invent a recipe">
        <ThemedText color={colors.textMuted}>{hint}</ThemedText>
        <TextField
          value={request}
          onChangeText={setRequest}
          onSubmitEditing={handleGenerate}
          editable={!loading}
          placeholder="Any wishes? Spicy, for two…"
        />
        <Button
          title={loading ? 'Writing the recipe' : 'Write me a recipe'}
          icon="sparkles-outline"
          onPress={handleGenerate}
          disabled={loading}
        />
        {failed && (
          <StatusMessage text="Could not write the recipe. Check the connection and try again." />
        )}
        {loading &&
          LINE_WIDTHS.map(width => (
            <Skeleton key={width} style={[styles.line, { width }]} />
          ))}
        {!loading && recipe !== '' && (
          <Appear>
            <ThemedText selectable>{recipe}</ThemedText>
          </Appear>
        )}
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    padding: 20,
    borderRadius: radius.photo,
    backgroundColor: colors.tint,
  },
  line: {
    height: 16,
    backgroundColor: colors.divider,
  },
});
