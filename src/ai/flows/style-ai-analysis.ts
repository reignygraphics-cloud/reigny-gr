'use server';

/**
 * @fileOverview Style AI Analysis flow.
 *
 * - analyzeStyle - Analyzes design samples to detect stylistic consistencies and provides recommendations.
 * - StyleAiAnalysisInput - The input type for the analyzeStyle function.
 * - StyleAiAnalysisOutput - The return type for the analyzeStyle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StyleAiAnalysisInputSchema = z.object({
  designSamples: z
    .string()
    .describe(
      'Design samples as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type StyleAiAnalysisInput = z.infer<typeof StyleAiAnalysisInputSchema>;

const StyleAiAnalysisOutputSchema = z.object({
  styleConsistencyAnalysis: z
    .string()
    .describe('Analysis of stylistic consistencies in the design samples.'),
  designEvolutionRecommendations: z
    .string()
    .describe('Recommendations for the evolution of the designs.'),
});
export type StyleAiAnalysisOutput = z.infer<typeof StyleAiAnalysisOutputSchema>;

export async function analyzeStyle(input: StyleAiAnalysisInput): Promise<StyleAiAnalysisOutput> {
  return styleAiAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'styleAiAnalysisPrompt',
  input: {schema: StyleAiAnalysisInputSchema},
  output: {schema: StyleAiAnalysisOutputSchema},
  prompt: `You are an expert design consultant. Analyze the design samples provided and detect stylistic consistencies. Provide recommendations about the evolution of the designs.

Design Samples: {{media url=designSamples}}

Stylistic Consistency Analysis:
{{styleConsistencyAnalysis}}

Design Evolution Recommendations:
{{designEvolutionRecommendations}}`,
});

const styleAiAnalysisFlow = ai.defineFlow(
  {
    name: 'styleAiAnalysisFlow',
    inputSchema: StyleAiAnalysisInputSchema,
    outputSchema: StyleAiAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
