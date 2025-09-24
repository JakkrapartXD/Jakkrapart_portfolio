import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ArrowDown, Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import heroBg from "@/assets/hero-bg-earth.jpg";
import profilePhoto from "@/assets/profile-photo.png";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState, useEffect } from "react";

const Hero = () => {
  const { t } = useLanguage()
  const [scrollY, setScrollY] = useState(0);
  const [opacity, setOpacity] = useState(1);
  
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      
      // Calculate opacity based on scroll position
      const heroHeight = window.innerHeight;
      const fadeStart = heroHeight * 0.3; // Start fading at 30% of hero height
      const fadeEnd = heroHeight * 0.8; // Completely fade at 80% of hero height
      
      if (currentScrollY <= fadeStart) {
        setOpacity(1);
      } else if (currentScrollY >= fadeEnd) {
        setOpacity(0);
      } else {
        const fadeProgress = (currentScrollY - fadeStart) / (fadeEnd - fadeStart);
        setOpacity(1 - fadeProgress);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-background/80"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="animate-fade-in">
          {/* Profile Photo */}
          <div className="mb-8 flex justify-center">
            <Avatar className="w-64 h-64 md:w-80 md:h-80 border-4 border-primary/20 shadow-lg">
              <AvatarImage src={profilePhoto} alt="Profile Photo" className="object-cover" />
              <AvatarFallback className="bg-surface text-foreground text-2xl font-semibold">
                CD
              </AvatarFallback>
            </Avatar>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient-primary">{t.hero.title}</span>
          </h1>
          
          <p className="text-lg text-foreground-muted mb-4">
            {t.hero.subtitle}
          </p>
          
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary-hover text-primary-foreground px-8 py-6 text-lg glow-primary"
              onClick={scrollToProjects}
            >
              {t.nav.projects}
              <ArrowDown className="ml-2 w-5 h-5" />
            </Button>
            
            <div className="flex gap-4">
              <Button 
                variant="outline" 
                size="lg"
                className="border-border-hover hover:border-primary hover:bg-primary/10"
                onClick={() => window.open('https://github.com/JakkrapartXD', '_blank')}
              >
                <Github className="w-5 h-5 mr-2" />
                {t.hero.github}
              </Button>
              
            </div>
          </div>
        </div>
        
        {/* Contact Info */}
        <div className="flex flex-col sm:flex-row gap-6 text-sm text-foreground-muted mt-12 justify-center">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>jakkrapart.x78@gmail.com</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span>{t.hero.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{t.hero.location}</span>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-300 ease-out"
          style={{
            opacity: opacity,
            transform: `translateX(-50%) translateY(${Math.min(scrollY * 0.3, 200)}px)`
          }}
        >
          <div className="w-6 h-10 border-2 border-primary/60 rounded-full flex justify-center bg-background/80 backdrop-blur-sm">
            <div className="w-1 h-3 bg-primary/80 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;