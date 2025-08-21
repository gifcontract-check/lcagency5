import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="w-full py-20 md:py-32 lg:py-40 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6 text-center">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
              Créons ensemble votre{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                présence en ligne
              </span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              Des sites web sur mesure, performants et au design futuriste pour propulser votre activité.
            </p>
          </div>
          <div className="space-x-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <a href="#contact">Demander un devis</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#services">Nos Services</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
