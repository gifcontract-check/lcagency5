import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Star, StarHalf } from "lucide-react";

const testimonials = [
  {
    name: "Sophie Dubois",
    company: "CEO de Alpha Startup",
    testimonial: "LC Agency a transformé notre vision en une réalité numérique époustouflante. Leur professionnalisme et leur créativité sont sans égal. Le résultat a dépassé toutes nos attentes !",
    rating: 5,
  },
  {
    name: "Marc Petit",
    company: "Gérant de Mode & Co",
    testimonial: "Notre nouvelle boutique en ligne est un énorme succès. L'équipe a été à l'écoute et a su nous guider à chaque étape. Je recommande vivement leurs services.",
    rating: 5,
  },
  {
    name: "Émilie Girard",
    company: "Fondatrice de Conseil Pro",
    testimonial: "La refonte de notre site a redynamisé notre image de marque. Le design est moderne et l'expérience utilisateur est parfaite. Un travail exceptionnel !",
    rating: 4.5,
  },
   {
    name: "Lucas Martin",
    company: "Artisan local",
    testimonial: "Je suis ravi du site vitrine créé par LC Agency. C'est simple, élégant et ça représente parfaitement mon activité. Le support a été très réactif.",
    rating: 5,
  },
  {
    name: "Juliette Lefebvre",
    company: "Créatrice de contenu",
    testimonial: "Une collaboration fantastique ! Le site est magnifique et très performant. Ils ont su capturer l'essence de ma marque personnelle. Je suis très satisfaite.",
    rating: 5,
  },
  {
    name: "Thomas Bernard",
    company: "Coach Sportif",
    testimonial: "Le site a grandement amélioré ma visibilité en ligne. Le design est dynamique et motive mes clients. Une très bonne expérience de A à Z.",
    rating: 4.5,
  },
];

const renderStars = (rating: number) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  for (let i = 0; i < fullStars; i++) {
    stars.push(<Star key={`full-${i}`} className="h-5 w-5 fill-accent text-accent" />);
  }
  if (hasHalfStar) {
    stars.push(<StarHalf key="half" className="h-5 w-5 fill-accent text-accent" />);
  }
  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<Star key={`empty-${i}`} className="h-5 w-5 text-accent" />);
  }
  return stars;
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Témoignages</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Ce que nos clients disent de nous</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              La satisfaction de nos clients est notre plus grande récompense.
            </p>
          </div>
        </div>
        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((item, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-1">
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center space-y-4 min-h-[250px]">
                       <div className="flex">
                        {renderStars(item.rating)}
                      </div>
                      <p className="text-muted-foreground italic">"{item.testimonial}"</p>
                      <div className="flex items-center space-x-3 pt-4">
                        <div>
                          <p className="font-semibold font-headline">{item.name}</p>
                          <p className="text-sm text-muted-foreground">{item.company}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
