
"use server";

import { z } from "zod";
import { generateMockupFromDescription } from "@/ai/flows/generate-mockup";
import type { GenerateMockupOutput } from "@/ai/flows/generate-mockup.types";

const GenerateMockupActionInputSchema = z.object({
  businessDescription: z.string().min(20, { message: "La description doit contenir au moins 20 caractères." }),
});

interface GenerateMockupActionState {
  data?: GenerateMockupOutput;
  error?: string | { businessDescription?: string[] };
}

export async function generateMockup(
  prevState: GenerateMockupActionState,
  formData: FormData
): Promise<GenerateMockupActionState> {
  const validatedFields = GenerateMockupActionInputSchema.safeParse({
    businessDescription: formData.get("businessDescription"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generateMockupFromDescription({
      businessDescription: validatedFields.data.businessDescription,
    });
    return { data: result };
  } catch (error) {
    console.error("Mockup generation failed:", error);
    return { error: "Une erreur inattendue est survenue. Veuillez réessayer." };
  }
}

const ContactFormSchema = z.object({
  name: z.string().min(2, { message: "Le nom doit contenir au moins 2 caractères." }),
  email: z.string().email({ message: "Veuillez entrer une adresse e-mail valide." }),
  message: z.string().min(10, { message: "Le message doit contenir au moins 10 caractères." }),
});

interface ContactFormState {
    success: boolean;
    message: string;
    errors?: {
        name?: string[];
        email?: string[];
        message?: string[];
    };
}

export async function handleContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = ContactFormSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Veuillez corriger les erreurs.",
    };
  }

  console.log("Contact form submitted:", validatedFields.data);

  return {
    success: true,
    message: "Merci ! Votre message a été envoyé avec succès.",
  };
}
