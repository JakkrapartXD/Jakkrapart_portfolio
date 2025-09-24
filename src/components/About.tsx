import { Badge } from "@/components/ui/badge";
import { Code, Palette, Smartphone, Globe, GraduationCap } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage()
  
  const skills = [
    { category: t.about.frontend, icon: Globe, skills: ["React", "TypeScript", "Tailwind CSS", "Next.js"] },
    { category: t.about.mobile, icon: Smartphone, skills: ["Flutter","iOS"] },
    { category: t.about.backend, icon: Code, skills: ["Node.js", "Bun.js", "ElysiaJS", "PostgreSQL", "GraphQL"] },
    { category: t.about.design, icon: Palette, skills: ["Figma"] }
  ];

  return (
    <section className="py-20 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient-primary">{t.about.title}</span>
          </h2>
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto leading-relaxed">
            {t.about.subtitle}
          </p>
        </div>

        {/* Education Section */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4 flex items-center justify-center gap-3">
              <GraduationCap className="w-8 h-8 text-primary" />
              {t.about.education}
            </h3>
          </div>
          
          <div className="space-y-6">
            {/* Software Engineering */}
            <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/20 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-foreground mb-2">
                    {t.about.softwareEngineering}
                  </h4>
                  <p className="text-foreground-muted mb-2">
                    {t.about.rmutl}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-primary/10 text-primary border-primary/20">
                      {t.about.bachelorDegree}
                    </Badge>
                    <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                      {t.about.currentlyStudying}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gradient-accent">2023</div>
                </div>
              </div>
            </div>

            {/* Network Computer */}
            <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/20 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-foreground mb-2">
                    {t.about.networkComputer}
                  </h4>
                  <p className="text-foreground-muted mb-2">
                    {t.about.cmtc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20">
                      {t.about.diploma}
                    </Badge>
                    <Badge className="bg-gray-500/10 text-gray-600 border-gray-500/20">
                      {t.about.graduate}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gradient-accent">2022</div>
                </div>
              </div>
            </div>

            {/* Computer Technology */}
            <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/20 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-foreground mb-2">
                    {t.about.computerTechnology}
                  </h4>
                  <p className="text-foreground-muted mb-2">
                    {t.about.cmtc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-orange-500/10 text-orange-600 border-orange-500/20">
                      {t.about.vocational}
                    </Badge>
                    <Badge className="bg-gray-500/10 text-gray-600 border-gray-500/20">
                      {t.about.graduate}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gradient-accent">2020</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              ทักษะ
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skillGroup, index) => {
              const IconComponent = skillGroup.icon;
              return (
                <div 
                  key={skillGroup.category}
                  className="bg-card rounded-xl p-6 card-hover"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center mb-4">
                    <div className="bg-gradient-primary p-3 rounded-lg mr-4">
                      <IconComponent className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">
                      {skillGroup.category}
                    </h3>
                  </div>
                  
                  <div className="space-y-2">
                    {skillGroup.skills.map((skill) => (
                      <Badge 
                        key={skill}
                        className="mr-2 mb-2 bg-surface-elevated text-foreground-muted border-border hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-all"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;