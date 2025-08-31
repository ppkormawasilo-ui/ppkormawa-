import { Mountain, Waves, Camera, Utensils, Palette, TreePine } from 'lucide-react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AttractionsSection() {
  const attractions = [
    {
      id: 1,
      title: "Hiking Gunung Sago",
      description: "Nikmati pendakian ringan dengan pemandangan spektakuler di kaki Gunung Sago. Cocok untuk pemula dan keluarga.",
      image: "https://images.unsplash.com/photo-1727168642354-c755b7181833?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwdmlsbGFnZSUyMGxhbmRzY2FwZSUyMG1vdW50YWluc3xlbnwxfHx8fDE3NTY1NTY1OTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Mountain,
      duration: "3-4 jam",
      difficulty: "Mudah",
      price: "Rp 50.000",
      tags: ["Alam", "Petualangan"]
    },
    {
      id: 2,
      title: "Air Terjun Sarasah",
      description: "Air terjun tersembunyi dengan air jernih dan suasana yang menenangkan. Perfect untuk berenang dan relaksasi.",
      image: "https://images.unsplash.com/photo-1571934421934-f418dbd72d38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWElMjB3YXRlcmZhbGwlMjBuYXR1cmV8ZW58MXx8fHwxNzU2NTU2NTk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Waves,
      duration: "2-3 jam",
      difficulty: "Mudah",
      price: "Rp 25.000",
      tags: ["Alam", "Fotografi"]
    },
    {
      id: 3,
      title: "Spot Foto Instagramable",
      description: "Berbagai lokasi foto menarik dengan latar belakang pemandangan alam dan bangunan tradisional Minangkabau.",
      image: "https://images.unsplash.com/photo-1720481688666-e3da0817e3ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGluZG9uZXNpYW4lMjB2aWxsYWdlJTIwaG91c2V8ZW58MXx8fHwxNzU2NTU2NTk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Camera,
      duration: "1-2 jam",
      difficulty: "Mudah",
      price: "Gratis",
      tags: ["Fotografi", "Budaya"]
    },
    {
      id: 4,
      title: "Wisata Kuliner Khas",
      description: "Cicipi berbagai makanan tradisional Minangkabau yang autentik langsung dari dapur penduduk lokal.",
      image: "https://images.unsplash.com/photo-1613653739328-e86ebd77c9c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwdHJhZGl0aW9uYWwlMjBmb29kfGVufDF8fHx8MTc1NjU1NjU5N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Utensils,
      duration: "2-3 jam",
      difficulty: "Mudah",
      price: "Rp 75.000",
      tags: ["Kuliner", "Budaya"]
    },
    {
      id: 5,
      title: "Workshop Tenun Tradisional",
      description: "Belajar seni tenun tradisional Minangkabau bersama pengrajin lokal dan bawa pulang hasil karya Anda.",
      image: "https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGNyYWZ0cyUyMHdlYXZpbmclMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU2NTk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Palette,
      duration: "3-4 jam",
      difficulty: "Sedang",
      price: "Rp 100.000",
      tags: ["Budaya", "Workshop"]
    },
    {
      id: 6,
      title: "Trekking Sawah Terasering",
      description: "Jelajahi keindahan sawah terasering dengan pemandangan yang memukau dan udara segar pegunungan.",
      image: "https://images.unsplash.com/photo-1699102603938-b83d4f9d70c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNlJTIwZmllbGRzJTIwdGVycmFjZXMlMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU2NTk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: TreePine,
      duration: "2-3 jam",
      difficulty: "Mudah",
      price: "Rp 35.000",
      tags: ["Alam", "Pertanian"]
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Mudah':
        return 'bg-green-100 text-green-800';
      case 'Sedang':
        return 'bg-yellow-100 text-yellow-800';
      case 'Sulit':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="attractions" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Atraksi & Aktivitas Wisata
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Jelajahi berbagai aktivitas menarik yang dapat Anda nikmati di Desa Wisata Silungkang Oso. 
            Dari petualangan alam hingga pengalaman budaya yang autentik.
          </p>
        </div>

        {/* Attractions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {attractions.map((attraction) => {
            const IconComponent = attraction.icon;
            return (
              <Card key={attraction.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <div className="aspect-video overflow-hidden">
                    <ImageWithFallback
                      src={attraction.image}
                      alt={attraction.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="absolute top-4 left-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className={getDifficultyColor(attraction.difficulty)}>
                      {attraction.difficulty}
                    </Badge>
                  </div>
                </div>

                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <h3 className="font-bold text-lg">{attraction.title}</h3>
                    <div className="text-right">
                      <div className="font-bold text-primary">{attraction.price}</div>
                      <div className="text-sm text-muted-foreground">{attraction.duration}</div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground mb-4 text-sm">
                    {attraction.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {attraction.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Button className="w-full">
                    Pesan Sekarang
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-primary text-primary-foreground rounded-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Ingin Paket Wisata Khusus?
            </h3>
            <p className="mb-6 opacity-90">
              Kami dapat menyesuaikan paket wisata sesuai dengan kebutuhan dan durasi kunjungan Anda. 
              Hubungi tim kami untuk konsultasi gratis!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Konsultasi Gratis
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                Lihat Semua Paket
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}