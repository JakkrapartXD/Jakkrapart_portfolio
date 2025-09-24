import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
// Project 1 images
import project1_1 from "@/assets/project1/1.png";
import project1_2 from "@/assets/project1/2.png";
import project1_3 from "@/assets/project1/3.png";
import project1_4 from "@/assets/project1/4.png";
import project1_5 from "@/assets/project1/5.png";
import project1_6 from "@/assets/project1/6.png";
import project1_7 from "@/assets/project1/7.png";
import project1_8 from "@/assets/project1/8.png";
import project1_9 from "@/assets/project1/9.png";
import project1_10 from "@/assets/project1/10.png";
import project1_11 from "@/assets/project1/11.png";
import project1_12 from "@/assets/project1/12.png";
// Project 2 images
import project2_1 from "@/assets/project2/1.png";
import project2_2 from "@/assets/project2/2.png";
import project2_3 from "@/assets/project2/3.png";
import project2_4 from "@/assets/project2/4.png";
import project2_5 from "@/assets/project2/5.png";
// Project 3 images
import project3_1 from "@/assets/project3/1.png";
import project3_2 from "@/assets/project3/2.png";
import project3_3 from "@/assets/project3/3.png";
import { useLanguage } from "@/contexts/LanguageContext";
import ImageGallery from "@/components/ImageGallery";

const ProjectCarousel = () => {
  const { t } = useLanguage()
  
  const projects = [
    {
      id: 1,
      title: t.projects.clinicPos.title,
      description: t.projects.clinicPos.description,
      images: [project1_1, project1_2, project1_3, project1_4, project1_5, project1_6, project1_7, project1_8, project1_9, project1_10, project1_11, project1_12],
      tech: ["Next.js", "Tailwind CSS", "GraphQL", "Bun", "Elysia.js", "PostgreSQL", "Google Cloud Storage"],
      liveUrl: null, // ไม่มีเว็บไซต์
      githubUrl: "https://github.com/JakkrapartXD/POS_Clinic_Management" // มีแค่โค้ด
    },
    {
      id: 2,
      title: t.projects.electronicsSim.title,
      description: t.projects.electronicsSim.description,
      images: [project3_1, project3_2, project3_3],
      tech: ["Unity", "C#", "3D Modeling"],
      liveUrl: null, // มีวีดีโอ
      githubUrl: null // ไม่มีโค้ด
    },
    {
      id: 3,
      title: t.projects.robloxGame.title,
      description: t.projects.robloxGame.description,
      images: [project2_1, project2_2, project2_3, project2_4, project2_5],
      tech: ["Roblox Studio", "Lua", "Game Design"],
      liveUrl: "https://www.roblox.com/games/11434695893/Electronics-CMTC#!", // มีเกม
      githubUrl: null // ไม่มีโค้ด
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

        <div className="relative">
          {/* Project Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 z-10">
            <Button
              variant="outline"
              size="icon"
              onClick={prevProject}
              className="bg-surface-elevated border-border-hover hover:bg-card-hover shadow-lg"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 z-10">
            <Button
              variant="outline"
              size="icon"
              onClick={nextProject}
              className="bg-surface-elevated border-border-hover hover:bg-card-hover shadow-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          <ImageGallery
            images={project.images}
            title={project.title}
            description={project.description}
            technologies={project.tech}
            liveUrl={project.liveUrl}
            githubUrl={project.githubUrl}
            viewWebsite={t.projects.viewWebsite}
            viewCode={t.projects.viewCode}
            technologiesLabel={t.projects.technologies}
          />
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
    </section>
  );
};

export default ProjectCarousel;