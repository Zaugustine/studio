'use server';

/**
 * @fileOverview Generates a proposal outline based on the uploaded tender document.
 *
 * - generateProposalOutline - A function that handles the proposal outline generation process.
 * - GenerateProposalOutlineInput - The input type for the generateProposalOutline function.
 * - GenerateProposalOutlineOutput - The return type for the generateProposalOutline function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProposalOutlineInputSchema = z.object({
  tenderDocumentText: z
    .string()
    .describe('The extracted text content of the uploaded tender document.'),
  projectName: z.string().describe('The name of the project.'),
  projectNumber: z.string().describe('The project number or ID.'),
});
export type GenerateProposalOutlineInput = z.infer<
  typeof GenerateProposalOutlineInputSchema
>;

const GenerateProposalOutlineOutputSchema = z.object({
  outline: z
    .string()
    .describe(
      'The generated proposal outline, structured for user review and customization.'
    ),
});
export type GenerateProposalOutlineOutput = z.infer<
  typeof GenerateProposalOutlineOutputSchema
>;

export async function generateProposalOutline(
  input: GenerateProposalOutlineInput
): Promise<GenerateProposalOutlineOutput> {
  return generateProposalOutlineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProposalOutlinePrompt',
  input: {schema: GenerateProposalOutlineInputSchema},
  output: {schema: GenerateProposalOutlineOutputSchema},
  prompt: `You are an AI assistant specialized in creating proposal outlines based on tender documents. Analyze the provided tender document text, project name, and project number to generate a comprehensive and tailored proposal outline.

Tender Document Text: {{{tenderDocumentText}}}
Project Name: {{{projectName}}}
Project Number: {{{projectNumber}}}

Generate a detailed proposal outline that addresses all the requirements and scoring criteria outlined in the tender document. The outline should be well-structured and organized to facilitate easy customization and content generation.

Output the proposal outline as a string.
`,
});

const generateProposalOutlineFlow = ai.defineFlow(
  {
    name: 'generateProposalOutlineFlow',
    inputSchema: GenerateProposalOutlineInputSchema,
    outputSchema: GenerateProposalOutlineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
