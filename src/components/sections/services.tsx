import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { CodeXml, ShoppingCart, Paintbrush, Wrench } from "lucide-react";

const services = [
  {
    icon: <CodeXml className="h-10 w-10 text-accent" />,
    title: "Sites Vitrine",
    description: "Des sites web élégants et modernes pour présenter votre activité, vos services et votre savoir-faire.",
  },
  {
    icon: <ShoppingCart className="h-10 w-10 text-accent" />,
    title: "E-commerce",
    description: "Des boutiques en ligne complètes, sécurisées et optimisées pour la conversion pour vendre vos produits.",
  },
  {
    icon: <Paintbrush className="h-10 w-10 text-accent" />,
    title: "Refonte de site",
    description: "Modernisez votre site existant avec un design actuel, une meilleure expérience utilisateur et des performances accrues.",
  },
  {
    icon: <Wrench className="h-10 w-10 text-accent" />,
    title: "Maintenance & Support",
    description: "Assurez la pérennité de votre site avec nos forfaits de maintenance, mises à jour et support technique.",
  },
];

export default function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Nos Services</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Ce que nous proposons</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Des solutions web complètes pour répondre à tous vos besoins numériques.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4 mt-12">
          {services.map((service, index) => (
            <Card key={index} className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="items-center">
                {service.icon}
              </CardHeader>
              <CardContent className="text-center">
                <CardTitle className="mb-2 font-headline">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
