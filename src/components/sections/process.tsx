import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Search, DraftingCompass, Code, Rocket } from "lucide-react";

const processSteps = [
  {
    icon: <Search className="h-8 w-8 text-accent" />,
    title: "1. Découverte & Stratégie",
    description: "Nous commençons par un échange approfondi pour cerner vos objectifs, votre cible et vos attentes. Cette phase est cruciale pour définir une stratégie digitale sur mesure.",
  },
  {
    icon: <DraftingCompass className="h-8 w-8 text-accent" />,
    title: "2. Design & Conception",
    description: "Notre équipe crée des maquettes (wireframes) et des designs visuels modernes et intuitifs. Nous collaborons avec vous pour affiner l'esthétique et l'expérience utilisateur.",
  },
  {
    icon: <Code className="h-8 w-8 text-accent" />,
    title: "3. Développement & Intégration",
    description: "C'est ici que la magie opère. Nous transformons les maquettes validées en un site web fonctionnel, performant et sécurisé en utilisant les technologies les plus récentes.",
  },
  {
    icon: <Rocket className="h-8 w-8 text-accent" />,
    title: "4. Lancement & Suivi",
    description: "Après une phase de tests rigoureux, nous déployons votre site. Mais notre mission ne s'arrête pas là : nous proposons un suivi pour garantir sa performance continue.",
  },
];

export default function Process() {
  return (
    <section id="process" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Notre Processus</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Une collaboration transparente et efficace</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Nous suivons une méthodologie éprouvée en 4 étapes pour garantir le succès de votre projet, de l'idée initiale à sa mise en ligne.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4 mt-12">
          {processSteps.map((step, index) => (
            <Card key={index} className="bg-background/50 border-0 shadow-none text-left h-full">
              <CardHeader>
                <div className="mb-4">{step.icon}</div>
                <CardTitle className="font-headline text-xl">{step.title}</CardTitle>
                <CardDescription className="pt-2">{step.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
