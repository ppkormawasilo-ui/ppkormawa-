import { Leaf, Coffee, Palette, Mountain, Factory, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function PotentialSection() {
  const potentials = [
    {
      icon: Leaf,
      title: "Pertanian Organik",
      description: "Lahan pertanian yang subur dengan sistem irigasi yang baik, menghasilkan berbagai komoditas pangan organik.",
      image: "https://images.unsplash.com/photo-1606750571914-10f69f4ce7a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZhcm1pbmclMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU2OTg0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      products: ["Padi Organik", "Sayuran Segar", "Jagung", "Cabai"],
      potential: "Tinggi"
    },
    {
      icon: Coffee,
      title: "Perkebunan Kopi",
      description: "Kopi robusta berkualitas tinggi yang tumbuh di lereng pegunungan dengan cita rasa yang khas.",
      image: "https://images.unsplash.com/photo-1624935920936-f09b9803faf3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBwbGFudGF0aW9uJTIwaW5kb25lc2lhfGVufDF8fHx8MTc1NjU1Njk4NHww&ixlib=rb-4.1.0&q=80&w=1080",
      products: ["Kopi Robusta", "Kopi Arabika", "Green Bean", "Roasted Bean"],
      potential: "Sangat Tinggi"
    },
    {
      icon: Palette,
      title: "Kerajinan Tradisional",
      description: "Tenun songket dan kerajinan bambu yang telah diwariskan turun temurun dengan kualitas ekspor.",
      image: "https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGNyYWZ0cyUyMHdlYXZpbmclMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU2NTk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      products: ["Songket", "Kerajinan Bambu", "Tas Tenun", "Aksesoris"],
      potential: "Tinggi"
    },
    {
      icon: Mountain,
      title: "Ekowisata",
      description: "Potensi wisata alam yang luar biasa dengan pemandangan pegunungan dan air terjun yang menawan.",
      image: "https://images.unsplash.com/photo-1727168642354-c755b7181833?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwdmlsbGFnZSUyMGxhbmRzY2FwZSUyMG1vdW50YWluc3xlbnwxfHx8fDE3NTY1NTY1OTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      products: ["Homestay", "Tour Guide", "Adventure Tours", "Cultural Tours"],
      potential: "Sangat Tinggi"
    }
  ];

  const getPotentialColor = (potential: string) => {
    switch (potential) {
      case 'Sangat Tinggi':
        return 'bg-green-100 text-green-800';
      case 'Tinggi':
        return 'bg-blue-100 text-blue-800';
      case 'Sedang':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="potential" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Potensi Desa Silungkang Oso
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Desa kami memiliki beragam potensi ekonomi dan sumber daya alam yang dapat 
            dikembangkan untuk meningkatkan kesejahteraan masyarakat dan kemajuan desa.
          </p>
        </div>

        {/* Potentials Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {potentials.map((potential, index) => {
            const IconComponent = potential.icon;
            return (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <ImageWithFallback
                    src={potential.image}
                    alt={potential.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-bold text-lg">{potential.title}</h3>
                    </div>
                    <Badge className={getPotentialColor(potential.potential)}>
                      {potential.potential}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    {potential.description}
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Produk Unggulan:</h4>
                    <div className="flex flex-wrap gap-2">
                      {potential.products.map((product, productIndex) => (
                        <Badge key={productIndex} variant="secondary" className="text-xs">
                          {product}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Economic Statistics */}
        <div className="bg-white rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-center mb-8">Statistik Ekonomi Desa</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary mb-1">25%</div>
              <p className="text-sm text-muted-foreground">Pertumbuhan Ekonomi</p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <Factory className="h-8 w-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary mb-1">15</div>
              <p className="text-sm text-muted-foreground">Unit Usaha</p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary mb-1">200</div>
              <p className="text-sm text-muted-foreground">Hektar Lahan Produktif</p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <Coffee className="h-8 w-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary mb-1">50</div>
              <p className="text-sm text-muted-foreground">Petani Kopi</p>
            </div>
          </div>
        </div>

        {/* Development Plans */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-4">Rencana Pengembangan</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="bg-primary w-2 h-2 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Pembangunan pusat pengolahan kopi modern</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-primary w-2 h-2 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Pengembangan sentra kerajinan tradisional</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-primary w-2 h-2 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Peningkatan infrastruktur wisata</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-primary w-2 h-2 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Program pelatihan kewirausahaan</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-4">Target 2025</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="bg-green-500 w-2 h-2 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Meningkatkan produksi kopi 40%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-green-500 w-2 h-2 rounded-full mt-2 flex-shrink-0"></span>
                  <span>20 homestay bersertifikat</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-green-500 w-2 h-2 rounded-full mt-2 flex-shrink-0"></span>
                  <span>1000 wisatawan per bulan</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-green-500 w-2 h-2 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Ekspor kerajinan ke 5 negara</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}