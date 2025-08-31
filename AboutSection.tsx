import { MapPin, Clock, Users, Award } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Tentang Desa Wisata Silungkang Oso
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Sebuah permata tersembunyi di Sumatera Barat yang menawarkan keindahan alam, 
            kearifan lokal, dan pengalaman autentik kehidupan masyarakat Minangkabau.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold mb-6">
              Desa dengan Kekayaan Budaya dan Alam yang Luar Biasa
            </h3>
            
            <div className="space-y-4 mb-8">
              <p className="text-muted-foreground">
                Desa Wisata Silungkang Oso terletak di kaki Gunung Sago, Kecamatan Payakumbuh, 
                Sumatera Barat. Desa ini dikenal dengan keindahan alamnya yang masih asri, 
                tradisi budaya Minangkabau yang kental, dan keramahan penduduk lokalnya.
              </p>
              
              <p className="text-muted-foreground">
                Sejak tahun 2020, desa ini telah mengembangkan sektor pariwisata berbasis 
                masyarakat dengan tetap menjaga kelestarian alam dan budaya lokal. 
                Berbagai atraksi wisata alam, budaya, dan kuliner tersedia untuk memberikan 
                pengalaman yang tak terlupakan bagi setiap pengunjung.
              </p>
              
              <p className="text-muted-foreground">
                Desa Silungkang Oso juga terkenal dengan kerajinan tenun tradisionalnya 
                yang telah diwariskan turun temurun dan menjadi salah satu daya tarik 
                utama bagi wisatawan yang ingin mempelajari budaya lokal.
              </p>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h4 className="font-semibold mb-1">Lokasi</h4>
                  <p className="text-sm text-muted-foreground">Payakumbuh, Sumbar</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h4 className="font-semibold mb-1">Buka</h4>
                  <p className="text-sm text-muted-foreground">24 Jam</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h4 className="font-semibold mb-1">Penduduk</h4>
                  <p className="text-sm text-muted-foreground">1,200 Jiwa</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h4 className="font-semibold mb-1">Penghargaan</h4>
                  <p className="text-sm text-muted-foreground">Desa Wisata Terbaik</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Images */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1720481688666-e3da0817e3ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGluZG9uZXNpYW4lMjB2aWxsYWdlJTIwaG91c2V8ZW58MXx8fHwxNzU2NTU2NTk2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Rumah Tradisional Minangkabau"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-video rounded-lg overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGNyYWZ0cyUyMHdlYXZpbmclMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU2NTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Kerajinan Tenun Tradisional"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div className="aspect-video rounded-lg overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1699102603938-b83d4f9d70c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNlJTIwZmllbGRzJTIwdGVycmFjZXMlMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU2NTk2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Sawah Terasering"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-lg overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1613653739328-e86ebd77c9c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwdHJhZGl0aW9uYWwlMjBmb29kfGVufDF8fHx8MTc1NjU1NjU5N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Kuliner Tradisional"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Vision Mission */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-4">Visi Kami</h3>
              <p className="text-muted-foreground">
                Menjadi destinasi wisata desa terdepan di Sumatera Barat yang berkelanjutan, 
                dengan tetap melestarikan budaya lokal dan memberdayakan masyarakat setempat 
                untuk kesejahteraan bersama.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-4">Misi Kami</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Mengembangkan pariwisata berbasis masyarakat</li>
                <li>• Melestarikan budaya dan tradisi Minangkabau</li>
                <li>• Memberikan pengalaman autentik kepada wisatawan</li>
                <li>• Meningkatkan kesejahteraan masyarakat lokal</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}