import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sophie Dubois",
    company: "CEO de Alpha Startup",
    avatar: "SD",
    testimonial: "Zenith Sites a transformé notre vision en une réalité numérique époustouflante. Leur professionnalisme et leur créativité sont sans égal. Le résultat a dépassé toutes nos attentes !",
  },
  {
    name: "Marc Petit",
    company: "Gérant de Mode & Co",
    avatar: "MP",
    testimonial: "Notre nouvelle boutique en ligne est un énorme succès. L'équipe a été à l'écoute et a su nous guider à chaque étape. Je recommande vivement leurs services.",
  },
  {
    name: "Émilie Girard",
    company: "Fondatrice de Conseil Pro",
    avatar: "EG",
    testimonial: "La refonte de notre site a redynamisé notre image de marque. Le design est moderne et l'expérience utilisateur est parfaite. Un travail exceptionnel !",
  },
];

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
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center space-y-4">
                       <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                        ))}
                      </div>
                      <p className="text-muted-foreground italic">"{item.testimonial}"</p>
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarImage src={`https://placehold.co/40x40.png?text=${item.avatar}`} />
                          <AvatarFallback>{item.avatar}</AvatarFallback>
                        </Avatar>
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
