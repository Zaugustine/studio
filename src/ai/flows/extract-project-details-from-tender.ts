'use server';
/**
 * @fileOverview Extracts key project details from a tender document.
 *
 * - extractProjectDetails - A function that extracts project details from a tender document.
 * - ExtractProjectDetailsInput - The input type for the extractProjectDetails function.
 * - ExtractProjectDetailsOutput - The return type for the extractProjectDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractProjectDetailsInputSchema = z.object({
  tenderDocumentDataUri: z
    .string()
    .describe(
      'The tender document as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type ExtractProjectDetailsInput = z.infer<
  typeof ExtractProjectDetailsInputSchema
>;

const ExtractProjectDetailsOutputSchema = z.object({
  projectName: z.string().describe('The name of the project.'),
  clientName: z.string().describe('The name of the client.'),
  importantDates: z
    .array(z.string())
    .describe('A list of important dates related to the project.'),
});
export type ExtractProjectDetailsOutput = z.infer<
  typeof ExtractProjectDetailsOutputSchema
>;

export async function extractProjectDetails(
  input: ExtractProjectDetailsInput
): Promise<ExtractProjectDetailsOutput> {
  return extractProjectDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractProjectDetailsPrompt',
  input: {schema: ExtractProjectDetailsInputSchema},
  output: {schema: ExtractProjectDetailsOutputSchema},
  prompt: `You are an expert in analyzing tender documents. Your goal is to extract key information from the document.

  Please extract the following information from the tender document:
  - Project Name: The official name of the project.
  - Client Name: The organization or company issuing the tender.
  - Important Dates: A list of dates relevant to the tender, such as submission deadlines, contract start dates, etc.

Tender Document: {{media url=tenderDocumentDataUri}}

Ensure the extracted information is accurate and complete. Return the information in the JSON format.`,
});

const extractProjectDetailsFlow = ai.defineFlow(
  {
    name: 'extractProjectDetailsFlow',
    inputSchema: ExtractProjectDetailsInputSchema,
    outputSchema: ExtractProjectDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
