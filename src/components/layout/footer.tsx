import { Rocket } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto py-8 px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center mb-4 md:mb-0">
            <Rocket className="h-6 w-6 mr-2 text-accent" />
            <span className="text-lg font-bold font-headline">LC Agency</span>
          </div>
          <p className="text-sm text-muted-foreground mb-4 md:mb-0">
            © {new Date().getFullYear()} LC Agency. Tous droits réservés.
          </p>
          <div className="flex space-x-4">
            {/* Social icons removed */}
          </div>
        </div>
      </div>
    </footer>
  );
}
