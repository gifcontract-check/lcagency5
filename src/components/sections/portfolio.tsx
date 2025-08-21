import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const projects = [
  {
    title: "Projet Alpha",
    description: "Site vitrine pour une startup technologique.",
    imageUrl: "https://placehold.co/600x400.png",
    hint: "tech startup",
  },
  {
    title: "Projet Beta",
    description: "Plateforme e-commerce pour une marque de mode.",
    imageUrl: "https://placehold.co/600x400.png",
    hint: "fashion brand",
  },
  {
    title: "Projet Gamma",
    description: "Refonte du site d'un cabinet de conseil.",
    imageUrl: "https://placehold.co/600x400.png",
    hint: "consulting firm",
  },
  {
    title: "Projet Delta",
    description: "Site web pour un restaurant gastronomique.",
    imageUrl: "https://placehold.co/600x400.png",
    hint: "gourmet restaurant",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Nos Réalisations</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Un aperçu de notre travail</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Nous sommes fiers des solutions que nous créons en collaboration avec nos clients.
            </p>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:gap-8 mt-12">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden group">
              <CardContent className="p-0">
                <div className="relative">
                  <Image
                    alt={project.title}
                    className="object-cover w-full h-60 md:h-72 lg:h-80 transition-transform duration-300 group-hover:scale-105"
                    height={400}
                    src={project.imageUrl}
                    data-ai-hint={project.hint}
                    width={600}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 p-4 md:p-6">
                    <h3 className="text-xl font-bold text-primary-foreground font-headline">{project.title}</h3>
                    <p className="text-sm text-primary-foreground/80">{project.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
