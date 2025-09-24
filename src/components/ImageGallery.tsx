import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, X, Eye } from "lucide-react";

interface ImageGalleryProps {
  images: string[];
  title: string;
  description: string;
  technologies: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  viewWebsite: string;
  viewCode: string;
  technologiesLabel: string;
}

export default function ImageGallery({
  images,
  title,
  description,
  technologies,
  liveUrl,
  githubUrl,
  viewWebsite,
  viewCode,
  technologiesLabel,
}: ImageGalleryProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const openGallery = () => {
    setIsGalleryOpen(true);
  };

  const closeGallery = () => {
    setIsGalleryOpen(false);
  };

  return (
    <>
      <div className="bg-card rounded-2xl p-8 card-hover">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Project Image */}
          <div className="relative group">
            <div className="relative overflow-hidden rounded-xl cursor-pointer" onClick={openGallery}>
              <img 
                src={images[currentImageIndex]} 
                alt={title}
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Gallery button */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    openGallery();
                  }}
                  className="bg-background/80 backdrop-blur-sm border-border-hover hover:bg-card-hover"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  {images.length} รูป
                </Button>
              </div>
              
              {/* Click to view full size indicator */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-background/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                  คลิกเพื่อดูรูปเต็ม
                </div>
              </div>
            </div>
            
            {/* Image Navigation */}
            <div className="flex justify-center gap-4 mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={prevImage}
                className="bg-surface-elevated border-border-hover hover:bg-card-hover"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={nextImage}
                className="bg-surface-elevated border-border-hover hover:bg-card-hover"
              >
                
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>

          {/* Project Details */}
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-3">
                {title}
              </h3>
              <p className="text-foreground-muted text-lg leading-relaxed">
                {description}
              </p>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">
                {technologiesLabel}:
              </h4>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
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
              {liveUrl && (
                <Button 
                  className="bg-primary hover:bg-primary-hover text-primary-foreground"
                  asChild
                >
                  <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                    {viewWebsite}
                  </a>
                </Button>
              )}
              
              {githubUrl && (
                <Button 
                  variant="outline"
                  className="border-border-hover hover:border-primary hover:bg-primary/10"
                  asChild
                >
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                    {viewCode}
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Project Indicators */}
        <div className="flex justify-center mt-8 gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex 
                  ? 'bg-primary scale-125' 
                  : 'bg-border hover:bg-border-hover'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Full Gallery Modal */}
      {isGalleryOpen && (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <Button
              variant="outline"
              size="icon"
              onClick={closeGallery}
              className="absolute top-4 right-4 z-10 bg-background/80 backdrop-blur-sm border-red-500 hover:bg-red-500 hover:text-white"
            >
              <X className="w-5 h-5 text-red-500" />
            </Button>
            
            <img 
              src={images[currentImageIndex]} 
              alt={title}
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg cursor-zoom-in"
              onClick={() => {
                // Open image in new tab for full size view
                window.open(images[currentImageIndex], '_blank');
              }}
            />
            
            {/* Gallery Navigation */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-4">
              <Button
                variant="outline"
                size="icon"
                onClick={prevImage}
                className="bg-background/80 backdrop-blur-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-4">
              <Button
                variant="outline"
                size="icon"
                onClick={nextImage}
                className="bg-background/80 backdrop-blur-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
            
            {/* Image Counter and Instructions */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
              <div className="bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                {currentImageIndex + 1} / {images.length}
              </div>
              <div className="bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-foreground-muted">
                คลิกรูปเพื่อดูขนาดเต็ม
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
