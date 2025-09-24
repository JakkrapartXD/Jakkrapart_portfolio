import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ArrowDown, Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import heroBg from "@/assets/hero-bg-earth.jpg";
import profilePhoto from "@/assets/profile-photo.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t } = useLanguage()
  
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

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
            <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-primary/20 shadow-lg">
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
          
          <p className="text-xl md:text-2xl text-foreground-muted mb-8 max-w-2xl mx-auto">
            {t.hero.description}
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
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-border-hover hover:border-primary hover:bg-primary/10"
                onClick={() => window.open('mailto:jakkrapart.x78@gmail.com', '_blank')}
              >
                <Mail className="w-5 h-5 mr-2" />
                {t.hero.contactMe}
              </Button>
            </div>
            
            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row gap-6 text-sm text-foreground-muted mt-8">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>{t.hero.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{t.hero.location}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;