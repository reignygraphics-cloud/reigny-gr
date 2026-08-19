"use server";

import * as z from "zod";

const formSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  subject: z.string(),
  message: z.string(),
});

type ContactFormState = {
  success: boolean;
  error?: string;
};

export async function handleContactForm(values: z.infer<typeof formSchema>): Promise<ContactFormState> {
  const parsed = formSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, error: "Invalid form data." };
  }

  // In a real application, you would send an email, save to a database, etc.
  // For this example, we'll just log it and pretend it was successful.
  console.log("New contact form submission:", parsed.data);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return { success: true };
}
