import { StyleAIClient } from '@/components/pages/StyleAIClient';
import { Palette } from 'lucide-react';

export const metadata = {
  title: "Style AI | Reigny Graphics",
  description: "Analyze your design samples with AI to get feedback on style consistency and evolution.",
};

export default function StyleAIPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <div className="inline-block rounded-lg bg-primary/10 p-3">
            <Palette className="h-8 w-8 text-primary" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl font-headline">Style AI Analysis</h1>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
            Upload a design sample to get AI-powered feedback. Our tool analyzes stylistic consistencies and provides recommendations for your design's evolution.
          </p>
        </div>
      </div>
      
      <StyleAIClient />
    </div>
  );
}
