"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";
import { generateMockup } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Wand2 } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Génération en cours...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Générer la maquette
        </>
      )}
    </Button>
  );
}

export default function MockupGenerator() {
  const initialState = { error: undefined, data: undefined };
  const [state, formAction] = useActionState(generateMockup, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (typeof state.error === 'string' && state.error) {
      toast({
        variant: "destructive",
        title: "Erreur de génération",
        description: state.error,
      });
    }
  }, [state.error, toast]);

  const errors = typeof state.error === 'object' ? state.error : {};

  return (
    <section id="ai-generator" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container grid items-center justify-center gap-8 px-4 md:px-6">
        <div className="space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
            Visualisez votre futur site avec l'IA
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Décrivez-nous votre activité et notre intelligence artificielle générera une proposition de design sur mesure pour votre site web.
          </p>
        </div>
        <div className="mx-auto w-full max-w-4xl">
          <div className="grid lg:grid-cols-2 gap-8">
            <Card>
              <form action={formAction}>
                <CardHeader>
                  <CardTitle>Générateur de Maquette IA</CardTitle>
                  <CardDescription>
                    Entrez une description de votre entreprise et de vos objectifs.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid w-full items-center gap-4">
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="businessDescription">Description de votre entreprise</Label>
                      <Textarea
                        id="businessDescription"
                        name="businessDescription"
                        placeholder="Ex: Une boulangerie artisanale à Paris spécialisée dans le pain au levain..."
                        className="min-h-[150px]"
                        required
                      />
                      {errors?.businessDescription && (
                        <p className="text-sm text-destructive">{errors.businessDescription[0]}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <SubmitButton />
                </CardFooter>
              </form>
            </Card>
            <Card className="flex flex-col items-center justify-center">
              <CardContent className="p-6 w-full h-full">
                {state.data?.mockupImage ? (
                  <div className="relative aspect-[4/3] w-full">
                     <Image
                      src={state.data.mockupImage}
                      alt="Maquette de site web générée par IA"
                      fill
                      className="rounded-lg object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full w-full bg-secondary rounded-lg">
                    <Wand2 className="h-16 w-16 text-muted-foreground/50 mb-4" />
                    <p className="text-muted-foreground text-center">Votre maquette apparaîtra ici.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
