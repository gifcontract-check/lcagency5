import Header from '@/components/layout/header';
import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import Portfolio from '@/components/sections/portfolio';
import About from '@/components/sections/about';
import Testimonials from '@/components/sections/testimonials';
import MockupGenerator from '@/components/sections/mockup-generator';
import Contact from '@/components/sections/contact';
import Footer from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Portfolio />
        <About />
        <Testimonials />
        <MockupGenerator />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
