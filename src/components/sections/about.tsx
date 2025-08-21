import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const values = [
  {
    title: "Approche Personnalisée",
    description: "Nous prenons le temps de comprendre vos besoins uniques pour créer une solution qui vous ressemble.",
  },
  {
    title: "Qualité & Performance",
    description: "Nous utilisons les dernières technologies pour garantir des sites rapides, sécurisés et fiables.",
  },
  {
    title: "Design & Expérience",
    description: "Nous concevons des interfaces intuitives et esthétiques pour une expérience utilisateur inoubliable.",
  },
  {
    title: "Partenariat sur le long terme",
    description: "Nous sommes plus que des prestataires ; nous sommes votre partenaire pour la croissance numérique.",
  },
];

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Pourquoi nous choisir ?</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Votre partenaire pour une transformation digitale réussie</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Chez Zenith Sites, notre mission est de fournir des solutions web exceptionnelles qui aident nos clients à atteindre leurs objectifs.
            </p>
            <ul className="grid gap-4">
              {values.map((value, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="mr-4 h-6 w-6 flex-shrink-0 text-accent" />
                  <div>
                    <h3 className="font-semibold font-headline">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center justify-center">
            <Image
              alt="Notre équipe"
              className="rounded-xl object-cover"
              height="550"
              src="https://placehold.co/550x550.png"
              data-ai-hint="team collaboration"
              width="550"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
