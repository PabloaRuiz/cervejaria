'use server';

import { getPersonalizedBeerRecommendations } from '@/ai/flows/personalized-beer-recommendations';
import { z } from 'zod';

const formSchema = z.object({
  preferences: z.string().min(10, 'Por favor, descreva suas preferências com mais detalhes.'),
});

type State = {
  recommendation?: string;
  error?: string;
};

export async function getRecommendation(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = formSchema.safeParse({
    preferences: formData.get('preferences'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.preferences?.[0],
    };
  }

  try {
    const result = await getPersonalizedBeerRecommendations({
      flavorPreferences: validatedFields.data.preferences,
    });
    return { recommendation: result.recommendation };
  } catch (error) {
    console.error('Error getting beer recommendation:', error);
    return { error: 'Ocorreu um erro ao buscar sua recomendação. Tente novamente.' };
  }
}
