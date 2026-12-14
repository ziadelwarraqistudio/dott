import { Footer, HeroSection, ModuleTicker, FeaturesSection, CtaSection } from "./sections";
import { Navbar } from "./site";
import { Reveal } from "./reveal";

export default function Home() {
  return <div className="landing" id="home">
    <Navbar />
    <main>
      <Reveal><HeroSection /></Reveal>
      <ModuleTicker />
      <Reveal><FeaturesSection /></Reveal>
      <Reveal><CtaSection /></Reveal>
    </main>
    <Footer />
  </div>;
}
