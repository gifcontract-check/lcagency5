import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqItems = [
  {
    question: "Combien de temps faut-il pour créer un site web ?",
    answer: "Le délai de création d'un site web varie en fonction de la complexité du projet. Un site vitrine simple peut prendre de 2 à 4 semaines, tandis qu'un site e-commerce plus complexe peut nécessiter de 4 à 8 semaines ou plus. Nous établissons un calendrier précis après notre première discussion.",
  },
  {
    question: "Quel est le coût de la création d'un site web ?",
    answer: "Le coût est également variable. Il dépend des fonctionnalités, du design et du type de site. Nous proposons des devis personnalisés et transparents pour chaque projet. N'hésitez pas à nous contacter pour obtenir une estimation gratuite.",
  },
  {
    question: "Mon site sera-t-il compatible avec les mobiles ?",
    answer: "Absolument. Tous les sites que nous créons sont 'responsive', c'est-à-dire qu'ils s'adaptent parfaitement à tous les types d'écrans : ordinateurs, tablettes et smartphones. C'est essentiel pour l'expérience utilisateur et le référencement.",
  },
  {
    question: "Proposez-vous des services de maintenance après le lancement ?",
    answer: "Oui, nous proposons des forfaits de maintenance pour assurer la sécurité, les mises à jour et la performance de votre site sur le long terme. Nous pouvons également intervenir pour des modifications ou des évolutions ponctuelles.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">FAQ</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Questions fréquentes</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Voici quelques réponses aux questions que vous pourriez vous poser.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-headline">{item.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
