import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import project1 from "@/assets/project1.jpg";
import project2 from "@/assets/project2.jpg"; 
import project3 from "@/assets/project3.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const ProjectCarousel = () => {
  const { t } = useLanguage()
  
  const projects = [
    {
      id: 1,
      title: t.projects.clinicPos.title,
      description: t.projects.clinicPos.description,
      image: project1,
      tech: ["JavaScript", "Node.js", "MySQL", "HTML5", "CSS3"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 2,
      title: t.projects.electronicsSim.title,
      description: t.projects.electronicsSim.description,
      image: project2,
      tech: ["Unity", "C#", "3D Modeling"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 3,
      title: t.projects.robloxGame.title,
      description: t.projects.robloxGame.description,
      image: project3,
      tech: ["Roblox Studio", "Lua", "Game Design"],
      liveUrl: "#",
      githubUrl: "#"
    }
  ];

  const [currentProject, setCurrentProject] = useState(0);

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const project = projects[currentProject];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient-accent">{t.projects.title}</span>
          </h2>
          <p className="text-xl text-foreground-muted max-w-2xl mx-auto">
            {t.projects.subtitle}
          </p>
        </div>

        <div className="bg-surface rounded-2xl p-8 card-hover">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Project Image */}
            <div className="relative group">
              <div className="relative overflow-hidden rounded-xl">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              {/* Navigation */}
              <div className="absolute top-1/2 -translate-y-1/2 -left-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevProject}
                  className="bg-surface-elevated border-border-hover hover:bg-card-hover"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
              </div>
              <div className="absolute top-1/2 -translate-y-1/2 -right-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextProject}
                  className="bg-surface-elevated border-border-hover hover:bg-card-hover"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Project Details */}
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl font-bold text-foreground mb-3">
                  {project.title}
                </h3>
                <p className="text-foreground-muted text-lg leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-3">
                  {t.projects.technologies}:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, index) => (
                    <Badge 
                      key={index}
                      className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button 
                  className="bg-primary hover:bg-primary-hover text-primary-foreground"
                  asChild
                >
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    {t.projects.viewWebsite}
                  </a>
                </Button>
                
                <Button 
                  variant="outline"
                  className="border-border-hover hover:border-primary hover:bg-primary/10"
                  asChild
                >
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    {t.projects.viewCode}
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Project Indicators */}
          <div className="flex justify-center mt-8 gap-2">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentProject(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentProject 
                    ? 'bg-primary scale-125' 
                    : 'bg-border hover:bg-border-hover'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectCarousel;