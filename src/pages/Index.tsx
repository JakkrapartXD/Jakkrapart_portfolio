import Hero from "@/components/Hero";
import About from "@/components/About";
import ProjectCarousel from "@/components/ProjectCarousel";
import Contact from "@/components/Contact";
import Navigation from "@/components/Navigation";
import LanguageToggle from "@/components/LanguageToggle";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <LanguageToggle />
      <Hero />
      <About />
      <ProjectCarousel />
      <Contact />
    </div>
  );
};

export default Index;
