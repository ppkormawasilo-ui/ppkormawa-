import { useState } from 'react';
import { Mountain, Waves, Camera, Utensils, Palette, TreePine, Clock, Users, Star } from 'lucide-react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function TourPackagesSection() {
  const tourPackages = [
    {
      id: 1,
      title: "Paket Adventure Gunung Sago",
      description: "Nikmati pendakian ringan dengan pemandangan spektakuler di kaki Gunung Sago. Cocok untuk pemula dan keluarga.",
      image: "https://images.unsplash.com/photo-1727168642354-c755b7181833?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwdmlsbGFnZSUyMGxhbmRzY2FwZSUyMG1vdW50YWluc3xlbnwxfHx8fDE3NTY1NTY1OTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Mountain,
      duration: "1 Hari",
      participants: "5-15 orang",
      price: "Rp 150.000",
      originalPrice: "Rp 200.000",
      rating: 4.8,
      includes: ["Guide profesional", "Makan siang", "Snack & air mineral", "Dokumentasi"],
      category: "Adventure"
    },
    {
      id: 2,
      title: "Paket Wisata Air Terjun",
      description: "Jelajahi keindahan air terjun tersembunyi dengan air jernih dan suasana yang menenangkan.",
      image: "https://images.unsplash.com/photo-1571934421934-f418dbd72d38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWElMjB3YXRlcmZhbGwlMjBuYXR1cmV8ZW58MXx8fHwxNzU2NTU2NTk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Waves,
      duration: "Half Day",
      participants: "2-20 orang",
      price: "Rp 100.000",
      originalPrice: "Rp 125.000",
      rating: 4.9,
      includes: ["Transportasi lokal", "Guide", "Tiket masuk", "Perlengkapan safety"],
      category: "Nature"
    },
    {
      id: 3,
      title: "Paket Fotografi Heritage",
      description: "Spot foto instagramable dengan latar belakang pemandangan alam dan bangunan tradisional Minangkabau.",
      image: "https://images.unsplash.com/photo-1720481688666-e3da0817e3ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGluZG9uZXNpYW4lMjB2aWxsYWdlJTIwaG91c2V8ZW58MXx8fHwxNzU2NTU2NTk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Camera,
      duration: "3 Jam",
      participants: "1-10 orang",
      price: "Rp 75.000",
      originalPrice: "Rp 100.000",
      rating: 4.7,
      includes: ["Professional photographer", "Props tradisional", "Editing foto", "Print 5 foto"],
      category: "Photography"
    },
    {
      id: 4,
      title: "Paket Kuliner Tradisional",
      description: "Cicipi berbagai makanan tradisional Minangkabau yang autentik langsung dari dapur penduduk lokal.",
      image: "https://images.unsplash.com/photo-1613653739328-e86ebd77c9c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwdHJhZGl0aW9uYWwlMjBmb29kfGVufDF8fHx8MTc1NjU1NjU5N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Utensils,
      duration: "4 Jam",
      participants: "4-12 orang",
      price: "Rp 125.000",
      originalPrice: "Rp 150.000",
      rating: 4.9,
      includes: ["Cooking class", "Makan bersama", "Resep makanan", "Goodie bag"],
      category: "Culinary"
    },
    {
      id: 5,
      title: "Paket Workshop Tenun",
      description: "Belajar seni tenun tradisional Minangkabau bersama pengrajin lokal dan bawa pulang hasil karya Anda.",
      image: "https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGNyYWZ0cyUyMHdlYXZpbmclMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU2NTk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Palette,
      duration: "6 Jam",
      participants: "3-8 orang",
      price: "Rp 200.000",
      originalPrice: "Rp 250.000",
      rating: 4.8,
      includes: ["Pelatihan tenun", "Bahan-bahan", "Hasil karya", "Sertifikat"],
      category: "Cultural"
    },
    {
      id: 6,
      title: "Paket Agrowisata Sawah",
      description: "Jelajahi keindahan sawah terasering dengan pengalaman bertani langsung bersama petani lokal.",
      image: "https://images.unsplash.com/photo-1699102603938-b83d4f9d70c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNlJTIwZmllbGRzJTIwdGVycmFjZXMlMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU2NTk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: TreePine,
      duration: "5 Jam",
      participants: "6-15 orang",
      price: "Rp 110.000",
      originalPrice: "Rp 140.000",
      rating: 4.6,
      includes: ["Pengalaman bertani", "Makan siang petani", "Edukasi pertanian", "Buah tangan"],
      category: "Agrotourism"
    }
  ];

  const categories = ["Semua", "Adventure", "Nature", "Photography", "Culinary", "Cultural", "Agrotourism"];
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const filteredPackages = selectedCategory === "Semua" 
    ? tourPackages 
    : tourPackages.filter(pkg => pkg.category === selectedCategory);

  return (
    <section id="packages" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Paket Wisata Unggulan
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Pilih paket wisata yang sesuai dengan minat Anda. Setiap paket dirancang khusus 
            untuk memberikan pengalaman terbaik dengan harga yang terjangkau.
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

        {/* Tour Packages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredPackages.map((pkg) => {
            const IconComponent = pkg.icon;
            return (
              <Card key={pkg.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <div className="aspect-video overflow-hidden">
                    <ImageWithFallback
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="absolute top-4 left-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-red-500 text-white">
                      Diskon 25%
                    </Badge>
                  </div>
                </div>

                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <h3 className="font-bold text-lg line-clamp-2">{pkg.title}</h3>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{pkg.participants}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span>{pkg.rating}</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground mb-4 text-sm line-clamp-2">
                    {pkg.description}
                  </p>
                  
                  <div className="space-y-3 mb-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Termasuk:</h4>
                      <div className="space-y-1">
                        {pkg.includes.slice(0, 2).map((item, index) => (
                          <div key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                            <span>{item}</span>
                          </div>
                        ))}
                        {pkg.includes.length > 2 && (
                          <div className="text-xs text-muted-foreground">
                            +{pkg.includes.length - 2} lainnya
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-primary">{pkg.price}</span>
                        <span className="text-sm text-muted-foreground line-through">{pkg.originalPrice}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">per orang</div>
                    </div>
                  </div>

                  <Button className="w-full">
                    Pesan Sekarang
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Special Offers */}
        <div className="text-center mb-12">
          <div className="bg-primary text-primary-foreground rounded-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Penawaran Spesial Bulan Ini!
            </h3>
            <p className="mb-6 opacity-90">
              Dapatkan diskon hingga 25% untuk pemesanan paket wisata. 
              Promo terbatas hanya untuk 50 pemesanan pertama!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Lihat Semua Promo
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                Hubungi Kami
              </Button>
            </div>
          </div>
        </div>

        {/* Booking Information */}
        <div className="grid md:grid-cols-3 gap-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Reservasi Mudah</h4>
              <p className="text-sm text-muted-foreground">
                Pesan paket wisata hanya dengan 1 klik. Konfirmasi langsung via WhatsApp.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Guide Berpengalaman</h4>
              <p className="text-sm text-muted-foreground">
                Dipandu oleh guide lokal yang berpengalaman dan berlisensi resmi.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Kepuasan Terjamin</h4>
              <p className="text-sm text-muted-foreground">
                Jaminan uang kembali 100% jika tidak puas dengan layanan kami.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}