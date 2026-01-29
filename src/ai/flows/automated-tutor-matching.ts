'use server';

/**
 * @fileOverview An AI-powered tutor matching flow.
 *
 * - automatedTutorMatching - A function that recommends tutors based on student learning goals and subject requirements.
 * - AutomatedTutorMatchingInput - The input type for the automatedTutorMatching function.
 * - AutomatedTutorMatchingOutput - The return type for the automatedTutorMatching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomatedTutorMatchingInputSchema = z.object({
  learningGoals: z
    .string()
    .describe('The learning goals of the student.'),
  subjectRequirements: z
    .string()
    .describe('The subject requirements of the student.'),
});
export type AutomatedTutorMatchingInput = z.infer<typeof AutomatedTutorMatchingInputSchema>;

const AutomatedTutorMatchingOutputSchema = z.object({
  tutorRecommendations: z
    .array(z.string())
    .describe('A list of tutor recommendations based on the student inputs.'),
});
export type AutomatedTutorMatchingOutput = z.infer<typeof AutomatedTutorMatchingOutputSchema>;

export async function automatedTutorMatching(input: AutomatedTutorMatchingInput): Promise<AutomatedTutorMatchingOutput> {
  return automatedTutorMatchingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automatedTutorMatchingPrompt',
  input: {schema: AutomatedTutorMatchingInputSchema},
  output: {schema: AutomatedTutorMatchingOutputSchema},
  prompt: `You are an AI tutor matching assistant. Based on the student's learning goals and subject requirements, recommend a list of tutors.

Learning Goals: {{{learningGoals}}}
Subject Requirements: {{{subjectRequirements}}}

Tutor Recommendations:`, // The output schema description should automatically tell it to return it in JSON, don't need to tell it in the prompt.
});

const automatedTutorMatchingFlow = ai.defineFlow(
  {
    name: 'automatedTutorMatchingFlow',
    inputSchema: AutomatedTutorMatchingInputSchema,
    outputSchema: AutomatedTutorMatchingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
