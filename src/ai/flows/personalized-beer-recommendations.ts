'use server';

/**
 * @fileOverview A personalized beer recommendation AI agent.
 *
 * - getPersonalizedBeerRecommendations - A function that takes user flavor preferences and recommends Mineiro Cerveja beers.
 * - PersonalizedBeerRecommendationsInput - The input type for the getPersonalizedBeerRecommendations function.
 * - PersonalizedBeerRecommendationsOutput - The return type for the getPersonalizedBeerRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedBeerRecommendationsInputSchema = z.object({
  flavorPreferences: z
    .string()
    .describe(
      'A description of the users beer flavor preferences, including likes, dislikes, and desired characteristics.'
    ),
});
export type PersonalizedBeerRecommendationsInput = z.infer<
  typeof PersonalizedBeerRecommendationsInputSchema
>;

const PersonalizedBeerRecommendationsOutputSchema = z.object({
  recommendation: z
    .string()
    .describe(
      'A recommendation of Mineiro Cerveja beers based on the provided flavor preferences.'
    ),
});
export type PersonalizedBeerRecommendationsOutput = z.infer<
  typeof PersonalizedBeerRecommendationsOutputSchema
>;

export async function getPersonalizedBeerRecommendations(
  input: PersonalizedBeerRecommendationsInput
): Promise<PersonalizedBeerRecommendationsOutput> {
  return personalizedBeerRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedBeerRecommendationsPrompt',
  input: {schema: PersonalizedBeerRecommendationsInputSchema},
  output: {schema: PersonalizedBeerRecommendationsOutputSchema},
  prompt: `You are an expert beer sommelier specializing in Mineiro Cerveja beers. Based on the user's stated flavor preferences, you will recommend one or more Mineiro Cerveja beers that they might enjoy. Provide a brief explanation of why you are recommending each beer.

Flavor Preferences: {{{flavorPreferences}}}`,
});

const personalizedBeerRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedBeerRecommendationsFlow',
    inputSchema: PersonalizedBeerRecommendationsInputSchema,
    outputSchema: PersonalizedBeerRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
