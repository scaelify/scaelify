import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import Services from "@/components/sections/Services";
import Approach from "@/components/sections/Approach";
import FeaturedWork from "@/components/sections/FeaturedWork";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Showcase from "@/components/sections/Showcase";
import Contact from "@/components/sections/Contact";
import { work } from "@/data/work";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <Approach />
      <FeaturedWork />
      <Projects caseStudies={work.map((item) => item.id)} />
      <About />
      <Showcase />
      <Contact />
    </>
  );
}
