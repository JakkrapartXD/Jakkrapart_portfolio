import { Badge } from "@/components/ui/badge";
import { Code, Palette, Smartphone, Globe } from "lucide-react";

const skills = [
  { category: "Frontend", icon: Globe, skills: ["React", "Vue.js", "TypeScript", "Tailwind CSS", "Next.js"] },
  { category: "Mobile", icon: Smartphone, skills: ["React Native", "Flutter", "Expo", "iOS", "Android"] },
  { category: "Backend", icon: Code, skills: ["Node.js", "Python", "Firebase", "PostgreSQL", "GraphQL"] },
  { category: "Design", icon: Palette, skills: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "UI/UX"] }
];

const About = () => {
  return (
    <section className="py-20 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient-primary">เกี่ยวกับฉัน</span>
          </h2>
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto leading-relaxed">
            ฉันเป็นนักพัฒนาเว็บไซต์และแอปพลิเคชันที่มีประสบการณ์มากกว่า 5 ปี 
            ชื่นชอบในการสร้างสรรค์ผลงานที่มีความสวยงาม ใช้งานง่าย และตอบโจทย์ผู้ใช้งาน
          </p>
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

        <div className="mt-16 bg-card rounded-2xl p-8">
          <div className="grid lg:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gradient-accent">50+</div>
              <div className="text-foreground-muted">โปรเจค</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gradient-accent">5+</div>
              <div className="text-foreground-muted">ปีประสบการณ์</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gradient-accent">100%</div>
              <div className="text-foreground-muted">ความพึงพอใจ</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;