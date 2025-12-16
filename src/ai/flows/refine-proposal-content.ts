'use server';

/**
 * @fileOverview An AI agent that allows users to refine proposal content chapter by chapter using a conversational interface.
 *
 * - refineProposalContent - A function that handles the proposal content refinement process.
 * - RefineProposalContentInput - The input type for the refineProposalContent function.
 * - RefineProposalContentOutput - The return type for the refineProposalContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineProposalContentInputSchema = z.object({
  chapterContent: z
    .string()
    .describe('The content of the proposal chapter to be refined.'),
  userInstructions: z
    .string()
    .describe(
      'Specific instructions from the user on how to refine the chapter content.'
    ),
  proposalOutline: z
    .string()
    .describe(
      'Outline of the proposal to provide context for content refinement.'
    ),
});
export type RefineProposalContentInput = z.infer<
  typeof RefineProposalContentInputSchema
>;

const RefineProposalContentOutputSchema = z.object({
  refinedContent: z
    .string()
    .describe('The refined content of the proposal chapter.'),
});
export type RefineProposalContentOutput = z.infer<
  typeof RefineProposalContentOutputSchema
>;

export async function refineProposalContent(
  input: RefineProposalContentInput
): Promise<RefineProposalContentOutput> {
  return refineProposalContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineProposalContentPrompt',
  input: {schema: RefineProposalContentInputSchema},
  output: {schema: RefineProposalContentOutputSchema},
  prompt: `You are an AI proposal refinement assistant. Your goal is to refine the content of a specific chapter of a proposal based on user instructions.

      Proposal Outline: {{{proposalOutline}}}

      Chapter Content: {{{chapterContent}}}

      User Instructions: {{{userInstructions}}}

      Refined Content:`,
});

const refineProposalContentFlow = ai.defineFlow(
  {
    name: 'refineProposalContentFlow',
    inputSchema: RefineProposalContentInputSchema,
    outputSchema: RefineProposalContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
