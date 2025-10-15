import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import ContactMap from "@/components/ContactMap";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Pricing />
      <Testimonials />
      <ContactMap />
      <div className="h-20" />
    </main>
  );
}
