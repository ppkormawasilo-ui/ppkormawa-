import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1727168642354-c755b7181833?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwdmlsbGFnZSUyMGxhbmRzY2FwZSUyMG1vdW50YWluc3xlbnwxfHx8fDE3NTY1NTY1OTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Pemandangan Desa",
      category: "Alam"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1720481688666-e3da0817e3ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGluZG9uZXNpYW4lMjB2aWxsYWdlJTIwaG91c2V8ZW58MXx8fHwxNzU2NTU2NTk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Rumah Tradisional",
      category: "Budaya"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1699102603938-b83d4f9d70c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNlJTIwZmllbGRzJTIwdGVycmFjZXMlMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU2NTk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Sawah Terasering",
      category: "Alam"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGNyYWZ0cyUyMHdlYXZpbmclMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU2NTk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Kerajinan Tenun",
      category: "Budaya"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1571934421934-f418dbd72d38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWElMjB3YXRlcmZhbGwlMjBuYXR1cmV8ZW58MXx8fHwxNzU2NTU2NTk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Air Terjun Sarasah",
      category: "Alam"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1613653739328-e86ebd77c9c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwdHJhZGl0aW9uYWwlMjBmb29kfGVufDF8fHx8MTc1NjU1NjU5N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Kuliner Tradisional",
      category: "Kuliner"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1661239733924-a1fa018b0737?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWElMjBuYXR1cmUlMjBsYW5kc2NhcGUlMjB2aWxsYWdlfGVufDF8fHx8MTc1NjU1NjczOHww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Alam Pegunungan",
      category: "Alam"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1718631932394-dfedda3a212f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwdHJhZGl0aW9uYWwlMjBjZXJlbW9ueXxlbnwxfHx8fDE3NTY1NTY3Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Upacara Tradisional",
      category: "Budaya"
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1741845380905-b5183e0c170d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGhpa2luZyUyMGluZG9uZXNpYXxlbnwxfHx8fDE3NTY1NTY3Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Hiking Adventure",
      category: "Aktivitas"
    }
  ];

  const categories = ["Semua", "Alam", "Budaya", "Kuliner", "Aktivitas"];
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const filteredImages = selectedCategory === "Semua" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (imageId: number) => {
    setSelectedImage(imageId);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage) {
      const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
      const nextIndex = (currentIndex + 1) % filteredImages.length;
      setSelectedImage(filteredImages[nextIndex].id);
    }
  };

  const prevImage = () => {
    if (selectedImage) {
      const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
      const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
      setSelectedImage(filteredImages[prevIndex].id);
    }
  };

  const selectedImageData = galleryImages.find(img => img.id === selectedImage);

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Galeri Foto Desa Wisata
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Jelajahi keindahan Desa Wisata Silungkang Oso melalui koleksi foto-foto 
            memukau yang menampilkan alam, budaya, dan aktivitas wisata kami.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="mb-2"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer"
              onClick={() => openLightbox(image.id)}
            >
              <ImageWithFallback
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="text-center text-white">
                  <Camera className="h-8 w-8 mx-auto mb-2" />
                  <h3 className="font-semibold">{image.title}</h3>
                  <Badge variant="secondary" className="mt-2">
                    {image.category}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="text-center">
          <div className="bg-white rounded-lg p-8 max-w-4xl mx-auto shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <p className="text-sm text-muted-foreground">Foto Koleksi</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">15+</div>
                <p className="text-sm text-muted-foreground">Spot Foto</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <p className="text-sm text-muted-foreground">Akses Foto</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">4.9</div>
                <p className="text-sm text-muted-foreground">Rating Galeri</p>
              </div>
            </div>
          </div>
        </div>

        {/* Lightbox */}
        {selectedImage && selectedImageData && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              {/* Close button */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-10 bg-black/50 text-white hover:bg-black/70"
                onClick={closeLightbox}
              >
                <X className="h-6 w-6" />
              </Button>

              {/* Navigation buttons */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 text-white hover:bg-black/70"
                onClick={prevImage}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 text-white hover:bg-black/70"
                onClick={nextImage}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>

              {/* Image */}
              <div className="relative">
                <ImageWithFallback
                  src={selectedImageData.src}
                  alt={selectedImageData.title}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg"
                />
                
                {/* Image info */}
                <div className="absolute bottom-4 left-4 bg-black/70 text-white p-4 rounded-lg">
                  <h3 className="font-semibold mb-1">{selectedImageData.title}</h3>
                  <Badge variant="secondary">
                    {selectedImageData.category}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}