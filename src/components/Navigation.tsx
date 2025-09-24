import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/LanguageContext"

export default function Navigation() {
  const { t } = useLanguage()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold text-primary">
            Jakkrapart
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => scrollToSection('projects')}
              className="text-sm"
            >
              {t.nav.projects}
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection('contact')}
              className="text-sm"
            >
              {t.nav.contact}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}