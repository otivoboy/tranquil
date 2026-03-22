'use server';

/**
 * @fileOverview An AI agent for suggesting automated schedule changes based on class attendance history and instructor availability.
 *
 * - automatedScheduleSuggestions - A function that handles the process of suggesting schedule changes.
 * - AutomatedScheduleSuggestionsInput - The input type for the automatedScheduleSuggestions function.
 * - AutomatedScheduleSuggestionsOutput - The return type for the automatedScheduleSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomatedScheduleSuggestionsInputSchema = z.object({
  attendanceHistory: z
    .string()
    .describe('A detailed history of class attendance, including class names, times, instructors, and number of attendees.'),
  instructorAvailability: z
    .string()
    .describe('Information about instructor availability, including which instructors are available at which times.'),
});
export type AutomatedScheduleSuggestionsInput = z.infer<typeof AutomatedScheduleSuggestionsInputSchema>;

const AutomatedScheduleSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('A list of suggested schedule changes to minimize conflicts and maximize participation.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the suggested schedule changes, based on the input data.'),
});
export type AutomatedScheduleSuggestionsOutput = z.infer<typeof AutomatedScheduleSuggestionsOutputSchema>;

export async function automatedScheduleSuggestions(
  input: AutomatedScheduleSuggestionsInput
): Promise<AutomatedScheduleSuggestionsOutput> {
  return automatedScheduleSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automatedScheduleSuggestionsPrompt',
  input: {schema: AutomatedScheduleSuggestionsInputSchema},
  output: {schema: AutomatedScheduleSuggestionsOutputSchema},
  prompt: `You are an expert yoga studio schedule optimizer. Given the class attendance history and instructor availability, you will suggest schedule changes to minimize conflicts and maximize participation.

Class Attendance History:
{{attendanceHistory}}

Instructor Availability:
{{instructorAvailability}}

Respond with suggested schedule changes and the reasoning behind them.

Output:
`,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const automatedScheduleSuggestionsFlow = ai.defineFlow(
  {
    name: 'automatedScheduleSuggestionsFlow',
    inputSchema: AutomatedScheduleSuggestionsInputSchema,
    outputSchema: AutomatedScheduleSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
