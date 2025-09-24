import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send, Github } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

const Contact = () => {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "ส่งข้อความแล้ว!",
      description: "ขอบคุณสำหรับข้อความ จะตอบกลับโดยเร็วที่สุด",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient-primary">{t.contact.title}</span>
          </h2>
          <p className="text-xl text-foreground-muted max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <Card className="p-6 bg-surface border-border hover:border-border-hover transition-colors">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-primary p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{t.contact.email}</h3>
                  <p className="text-foreground-muted">jakkrapart.x78@gmail.com</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-surface border-border hover:border-border-hover transition-colors">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-accent p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{t.contact.phone}</h3>
                  <p className="text-foreground-muted">+66-91-8561232</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-surface border-border hover:border-border-hover transition-colors">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-primary p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{t.contact.location}</h3>
                  <p className="text-foreground-muted">Chiang Mai, Thailand</p>
                </div>
              </div>
            </Card>

            <div className="bg-card rounded-xl p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">{t.contact.workingHours}</h3>
              <div className="space-y-2 text-foreground-muted">
                <div className="flex justify-between">
                  <span>{t.contact.weekdays}</span>
                  <span>{t.contact.time1}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.contact.weekends}</span>
                  <span>{t.contact.time2}</span>
                </div>
              </div>
            </div>
            
            <Button 
              variant="outline"
              className="w-full border-border-hover hover:border-primary hover:bg-primary/10"
              onClick={() => window.open('https://github.com/JakkrapartXD', '_blank')}
            >
              <Github className="w-4 h-4 mr-2" />
              {t.contact.viewGithub}
            </Button>
          </div>

          {/* Contact Form */}
          <Card className="p-8 bg-surface border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  {t.contact.name}
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="bg-card border-border focus:border-primary"
                  placeholder={t.contact.namePlaceholder}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  {t.contact.email}
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-card border-border focus:border-primary"
                  placeholder={t.contact.emailPlaceholder}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  {t.contact.message}
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="bg-card border-border focus:border-primary"
                  placeholder={t.contact.messagePlaceholder}
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary-hover text-primary-foreground py-3"
              >
                <Send className="w-4 h-4 mr-2" />
                {t.contact.sendMessage}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;