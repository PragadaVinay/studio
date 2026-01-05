'use server';
/**
 * @fileOverview A travel recommendation AI agent that filters travel options based on a user's budget.
 *
 * - budgetTravelRecommendation - A function that provides travel recommendations based on budget.
 * - BudgetTravelRecommendationInput - The input type for the budgetTravelRecommendation function.
 * - BudgetTravelRecommendationOutput - The return type for the budgetTravelRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BudgetTravelRecommendationInputSchema = z.object({
  budget: z.number().describe('The user specified budget for the trip.'),
  source: z.string().describe('The source location for the trip.'),
  destination: z.string().describe('The destination location for the trip.'),
});
export type BudgetTravelRecommendationInput = z.infer<typeof BudgetTravelRecommendationInputSchema>;

const TravelOptionSchema = z.object({
  transportation: z.string().describe('The mode of transportation.'),
  accommodation: z.string().describe('Type of accomodation'),
  activities: z.string().describe('The activities that can be done'),
  cost: z.number().describe('The estimated cost of the travel option.'),
  summary: z.string().describe('A summary of why this travel option is recommended.'),
});

const BudgetTravelRecommendationOutputSchema = z.object({
  recommendations: z.array(TravelOptionSchema).describe('A prioritized list of travel options that fit within the budget. If no options are found, return an empty array.'),
});
export type BudgetTravelRecommendationOutput = z.infer<typeof BudgetTravelRecommendationOutputSchema>;

export async function budgetTravelRecommendation(input: BudgetTravelRecommendationInput): Promise<BudgetTravelRecommendationOutput> {
  return budgetTravelRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'budgetTravelRecommendationPrompt',
  input: {schema: BudgetTravelRecommendationInputSchema},
  output: {schema: BudgetTravelRecommendationOutputSchema},
  prompt: `You are a travel expert specializing in budget travel.

  Based on the user's budget of {{{budget}}}, source location of {{{source}}}, and destination of {{{destination}}}, provide a prioritized list of travel options (combinations of transportation, accommodation, and activities) that fit within their budget.

  Each travel option should include a summary of why it is recommended, considering factors like cost-effectiveness, convenience, and unique experiences.

  Ensure that the recommendations are realistic and take into account the typical costs associated with travel. If you cannot find any recommendations that fit the budget, return an empty "recommendations" array.

  Return the results in the following JSON format:
  {{#json recommendations}}
    {
      "transportation": "",
      "accommodation": "",
      "activities": "",
      "cost": 0,
      "summary": ""
    }
  {{/json}}
  `,
});

const budgetTravelRecommendationFlow = ai.defineFlow(
  {
    name: 'budgetTravelRecommendationFlow',
    inputSchema: BudgetTravelRecommendationInputSchema,
    outputSchema: BudgetTravelRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
