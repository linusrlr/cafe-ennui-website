import Navigation from "@/components/navigation";
import Hero from "@/components/sections/hero";
import SectionDivider from "@/components/section-divider";
import About from "@/components/sections/about";
import UnsereWelt from "@/components/sections/unsere-welt";
import Atmosphaere from "@/components/sections/atmosphaere";
import Contact from "@/components/sections/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <SectionDivider quote="Wo die Zeit sich eine Pause gönnt" />
      <UnsereWelt />
      <SectionDivider variant="wave" />
      <Atmosphaere />
      <SectionDivider quote="Gehoben, aber nie steif" />
      <Contact />
      <Footer />
    </main>
  );
}
