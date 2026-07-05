import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import { Showcase, Workshop, Gear, Band, Footer } from "@/components/Sections";
import { ScrollReveal } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Categories />
        <Showcase />
        <Workshop />
        <Gear />
        <Band />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
