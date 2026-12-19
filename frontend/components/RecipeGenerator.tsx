import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import Button from '@/components/ui/Button';
import StatusMessage from '@/components/ui/StatusMessage';
import { colors } from '@/constants/theme';
import { generateRecipe } from '@/utils/generateRecipe';

interface Props {
  ingredients: string[];
  onGenerated: () => void;
}

export default function RecipeGenerator({ ingredients, onGenerated }: Props) {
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
    <View style={styles.container}>
      <ThemedText type="subtitle" style={styles.heading}>
        Ask the Chatbot
      </ThemedText>
      <TextInput
        style={styles.input}
        value={request}
        onChangeText={setRequest}
        onSubmitEditing={handleGenerate}
        editable={!loading}
        placeholder="For example: Prepare dinner from my ingredients"
        placeholderTextColor={colors.textMuted}
      />
      <Button
        title="Send Request"
        color={colors.text}
        onPress={handleGenerate}
        disabled={loading}
      />
      {loading && <StatusMessage loading />}
      {failed && (
        <StatusMessage text="Could not generate the recipe. Please try again." />
      )}
      {!loading && recipe !== '' && <Text style={styles.recipe}>{recipe}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    gap: 16,
    marginTop: 16,
  },
  heading: {
    textAlign: 'center',
  },
  input: {
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.text,
    color: colors.text,
  },
  recipe: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.textBody,
  },
});
