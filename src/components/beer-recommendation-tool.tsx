'use client';

import { useEffect, useRef } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { Bot, ThumbsUp } from 'lucide-react';

import { getRecommendation } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto">
      {pending ? 'Recomendando...' : 'Obter Recomendação'}
      <Bot className="ml-2 h-4 w-4" />
    </Button>
  );
}

export function BeerRecommendationTool() {
  const [state, formAction] = useFormState(getRecommendation, {});
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Erro',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  useEffect(() => {
    if (state.recommendation) {
      formRef.current?.reset();
    }
  }, [state.recommendation]);


  return (
    <Card className="shadow-lg bg-card border-border/60">
      <CardContent className="p-6">
        <form ref={formRef} action={formAction} className="space-y-4">
          <Textarea
            name="preferences"
            placeholder="Descreva o que você gosta em uma cerveja. Por exemplo: 'Gosto de cervejas leves e cítricas', ou 'Prefiro cervejas escuras com notas de café e chocolate'."
            rows={4}
            className="bg-background"
          />
          <div className="flex justify-center">
            <SubmitButton />
          </div>
        </form>

        {useFormStatus().pending && (
           <Card className="mt-6 bg-muted/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-primary">
                <Bot className="animate-pulse" />
                Nosso Sommelier de IA está pensando...
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </CardContent>
          </Card>
        )}

        {state.recommendation && (
          <Card className="mt-6 border-primary bg-secondary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-primary">
                <ThumbsUp />
                Recomendação para você!
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap text-foreground/90">{state.recommendation}</p>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
