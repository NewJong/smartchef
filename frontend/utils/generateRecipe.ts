import { franc } from 'franc';
import langs from 'langs';

const API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const DEFAULT_REQUEST = 'I need a recipe.';

const detectLanguage = (text: string) =>
  langs.where('3', franc(text))?.name ?? 'English';

const buildPrompt = (ingredients: string[], request: string) =>
  `You are a helpful chef assistant. Always respond in ${detectLanguage(request)}. Give a detailed recipe with exact measurements (grams, ml), and describe all preparation steps. Do NOT use bullet points, markdown, or formatting — only plain text.\n\nI have the following ingredients: ${ingredients.join(', ')}. ${request}`;

export const generateRecipe = async (
  ingredients: string[],
  request: string,
): Promise<string> => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.EXPO_PUBLIC_GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'openai/gpt-oss-120b',
      messages: [
        {
          role: 'user',
          content: buildPrompt(ingredients, request.trim() || DEFAULT_REQUEST),
        },
      ],
      temperature: 0.7,
      max_tokens: 2500,
      reasoning_effort: 'low',
    }),
  });
  if (!response.ok) {
    throw new Error(`Groq API ${response.status}: ${await response.text()}`);
  }

  const data = await response.json();
  const recipe = data.choices?.[0]?.message?.content?.trim();
  if (!recipe) throw new Error('Groq API returned an empty recipe');
  return recipe;
};
