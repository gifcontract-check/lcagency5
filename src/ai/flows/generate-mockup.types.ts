import {z} from 'genkit';

export const GenerateMockupInputSchema = z.object({
  businessDescription: z
    .string()
    .describe('A detailed description of the business and its goals.'),
});
export type GenerateMockupInput = z.infer<typeof GenerateMockupInputSchema>;

export const GenerateMockupOutputSchema = z.object({
  mockupImage: z
    .string()
    .describe(
      'A data URI containing a base64-encoded image of the generated website mockup.'
    ),
});
export type GenerateMockupOutput = z.infer<typeof GenerateMockupOutputSchema>;
