"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { analyzeDesign } from '@/app/style-ai/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, Upload } from 'lucide-react';

type AnalysisResult = {
  styleConsistencyAnalysis: string;
  designEvolutionRecommendations: string;
};

export function StyleAIClient() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          variant: 'destructive',
          title: 'File too large',
          description: 'Please upload an image smaller than 4MB.',
        });
        return;
      }
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setResult(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please upload an image to analyze.',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append('designSample', file);

    const response = await analyzeDesign(formData);

    if (response.error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: response.error,
      });
    } else if (response.data) {
      setResult(response.data);
      toast({
        title: 'Analysis Complete!',
        description: 'Your design has been analyzed successfully.',
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Upload Your Design</CardTitle>
          <CardDescription>Select an image file (PNG, JPG, etc.) from your device.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="file-upload" className="sr-only">Choose file</label>
              <Input id="file-upload" type="file" accept="image/*" onChange={handleFileChange} disabled={isLoading} />
            </div>
            {preview && (
              <div className="mt-4 border rounded-lg p-4 flex justify-center bg-background">
                <Image src={preview} alt="Image preview" width={300} height={300} className="object-contain rounded-md" />
              </div>
            )}
            <Button type="submit" disabled={isLoading || !file} className="w-full md:w-auto bg-primary text-primary-foreground hover:bg-primary/90">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Analyze Design
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground font-body">AI is analyzing your design. This might take a moment...</p>
        </div>
      )}

      {result && (
        <div className="space-y-8">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Style Consistency Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-body text-muted-foreground">{result.styleConsistencyAnalysis}</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Design Evolution Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-body text-muted-foreground">{result.designEvolutionRecommendations}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
