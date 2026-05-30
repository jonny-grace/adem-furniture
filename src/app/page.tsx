import {
  Navigation,
  Hero,
  About,
  Products,
  Benefits,
  Gallery,
  Contact,
  Footer,
} from "@/components";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Navigation />
      <Hero />
      <About />
      <Products />
      <Benefits />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
