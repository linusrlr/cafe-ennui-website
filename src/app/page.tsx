import Navigation from "@/components/navigation";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import MenuHighlights from "@/components/sections/menu-highlights";
import Gallery from "@/components/sections/gallery";
import Reviews from "@/components/sections/reviews";
import Contact from "@/components/sections/contact";
import Location from "@/components/sections/location";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <MenuHighlights />
      <Gallery />
      <Reviews />
      <Contact />
      <Location />
      <Footer />
    </main>
  );
}
