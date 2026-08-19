"use server";

import { analyzeStyle, StyleAiAnalysisOutput } from "@/ai/flows/style-ai-analysis";

type ActionResult = {
  data?: StyleAiAnalysisOutput;
  error?: string;
}

export async function analyzeDesign(formData: FormData): Promise<ActionResult> {
  const file = formData.get('designSample') as File | null;
  
  if (!file) {
    return { error: 'No file uploaded.' };
  }

  // Genkit's AI flow expects a data URI (data:<mimetype>;base64,<encoded_data>)
  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const dataURI = `data:${file.type};base64,${buffer.toString('base64')}`;

    const result = await analyzeStyle({ designSamples: dataURI });

    return { data: result };

  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Failed to analyze the design. ${errorMessage}` };
  }
}
