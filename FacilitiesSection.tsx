import { 
  Home, 
  Utensils, 
  Car, 
  Wifi, 
  ShieldCheck, 
  MapPin, 
  Camera, 
  ShoppingBag,
  Bed,
  Coffee,
  TreePine,
  Users
} from 'lucide-react';
import { Card, CardContent, CardHeader } from './ui/card';

export function FacilitiesSection() {
  const facilities = [
    {
      category: "Akomodasi",
      items: [
        {
          icon: Home,
          title: "Homestay Tradisional",
          description: "Menginap di rumah penduduk lokal dengan arsitektur Minangkabau autentik",
          available: "15 unit"
        },
        {
          icon: Bed,
          title: "Guest House",
          description: "Penginapan modern dengan fasilitas lengkap dan pemandangan alam",
          available: "3 unit"
        }
      ]
    },
    {
      category: "Kuliner",
      items: [
        {
          icon: Utensils,
          title: "Rumah Makan Tradisional",
          description: "Hidangan khas Minangkabau dengan cita rasa autentik",
          available: "5 lokasi"
        },
        {
          icon: Coffee,
          title: "Warung Kopi Lokal",
          description: "Kopi robusta lokal dengan suasana tradisional",
          available: "8 warung"
        }
      ]
    },
    {
      category: "Transportasi",
      items: [
        {
          icon: Car,
          title: "Antar Jemput",
          description: "Layanan transportasi dari dan ke bandara/stasiun",
          available: "24 jam"
        },
        {
          icon: MapPin,
          title: "Tour Guide",
          description: "Pemandu wisata lokal berpengalaman dan berlisensi",
          available: "10 guide"
        }
      ]
    },
    {
      category: "Fasilitas Umum",
      items: [
        {
          icon: Wifi,
          title: "WiFi Gratis",
          description: "Akses internet gratis di area utama desa wisata",
          available: "Semua area"
        },
        {
          icon: ShieldCheck,
          title: "Keamanan 24 Jam",
          description: "Pos keamanan dan patroli rutin untuk keamanan wisatawan",
          available: "24/7"
        },
        {
          icon: Camera,
          title: "Area Foto",
          description: "Spot foto instagramable dengan backdrop alam dan budaya",
          available: "15+ lokasi"
        },
        {
          icon: ShoppingBag,
          title: "Toko Oleh-oleh",
          description: "Pusat penjualan kerajinan dan produk lokal",
          available: "3 toko"
        }
      ]
    },
    {
      category: "Aktivitas",
      items: [
        {
          icon: TreePine,
          title: "Area Camping",
          description: "Lokasi berkemah dengan fasilitas air bersih dan toilet",
          available: "2 area"
        },
        {
          icon: Users,
          title: "Meeting Point",
          description: "Tempat berkumpul untuk briefing dan aktivitas grup",
          available: "Hall utama"
        }
      ]
    }
  ];

  return (
    <section id="facilities" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Fasilitas & Pelayanan
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Kami menyediakan berbagai fasilitas lengkap untuk memberikan kenyamanan 
            dan pengalaman terbaik selama kunjungan Anda di Desa Wisata Silungkang Oso.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="space-y-12">
          {facilities.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h3 className="text-2xl font-bold mb-6 text-center md:text-left">
                {category.category}
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {category.items.map((facility, index) => {
                  const IconComponent = facility.icon;
                  return (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <div className="bg-primary/10 p-2 rounded-lg">
                            <IconComponent className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold">{facility.title}</h4>
                            <div className="text-sm text-muted-foreground">
                              {facility.available}
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-sm text-muted-foreground">
                          {facility.description}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16">
          <div className="bg-muted/50 rounded-lg p-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h4 className="font-semibold mb-2">Standar Keamanan</h4>
                <p className="text-sm text-muted-foreground">
                  Semua fasilitas telah memenuhi standar keamanan dan kebersihan yang ketat
                </p>
              </div>
              
              <div>
                <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8" />
                </div>
                <h4 className="font-semibold mb-2">Ramah Keluarga</h4>
                <p className="text-sm text-muted-foreground">
                  Fasilitas yang aman dan nyaman untuk wisatawan dari segala usia
                </p>
              </div>
              
              <div>
                <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8" />
                </div>
                <h4 className="font-semibold mb-2">Lokasi Strategis</h4>
                <p className="text-sm text-muted-foreground">
                  Mudah diakses dan dekat dengan berbagai atraksi wisata utama
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}