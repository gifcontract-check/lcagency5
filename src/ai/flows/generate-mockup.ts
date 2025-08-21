'use server';

/**
 * @fileOverview AI-powered website mockup generator based on a business description.
 *
 * - generateMockupFromDescription - Generates a website design mockup from a business description.
 * - GenerateMockupInput - The input type for the generateMockupFromDescription function.
 * - GenerateMockupOutput - The return type for the generateMockupFromDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const GenerateMockupInputSchema = z.object({
  businessDescription: z
    .string()
    .describe('A detailed description of the business and its goals.'),
});
export type GenerateMockupInput = z.infer<typeof GenerateMockupInputSchema>;

const GenerateMockupOutputSchema = z.object({
  mockupImage: z
    .string()
    .describe(
      'A data URI containing a base64-encoded image of the generated website mockup.'
    ),
});
export type GenerateMockupOutput = z.infer<typeof GenerateMockupOutputSchema>;

export async function generateMockupFromDescription(
  input: GenerateMockupInput
): Promise<GenerateMockupOutput> {
  return generateMockupFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMockupPrompt',
  input: {schema: GenerateMockupInputSchema},
  output: {schema: GenerateMockupOutputSchema},
  prompt: `You are an AI-powered website design assistant.  A user will provide a description of their business, and you will generate a website mockup that fits the business description.

Business Description: {{{businessDescription}}}

Create a futuristic, clean, and professional website mockup that inspires confidence, simplicity, and minimalism, with modern colors (white, dark blue, light gray, neon blue/purple touches). The mockup should include a homepage with a slogan, a presentation of services (brochure websites, e-commerce, redesign, maintenance), a portfolio section, a "Why Choose Us" section, customer testimonials, a company presentation, and a contact page with a form.

{{#if mockupImage}}
  Website Mockup: {{media url=mockupImage}}
{{/if}}`,
});

const generateMockupFlow = ai.defineFlow(
  {
    name: 'generateMockupFlow',
    inputSchema: GenerateMockupInputSchema,
    outputSchema: GenerateMockupOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      // IMPORTANT: ONLY the googleai/gemini-2.0-flash-preview-image-generation model is able to generate images. You MUST use exactly this model to generate images.
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: `Generate a website mockup based on this description: ${input.businessDescription}.  The design should be futuristic, clean, and professional.  Use white, dark blue, light gray, and neon blue/purple colors.`, // simple prompt
      config: {
        responseModalities: ['TEXT', 'IMAGE'], // MUST provide both TEXT and IMAGE, IMAGE only won't work
      },
    });

    return {mockupImage: media.url!};
  }
);
