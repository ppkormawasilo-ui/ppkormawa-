import { 
  Building, 
  ShoppingBag, 
  Coffee, 
  Home, 
  Truck, 
  Users, 
  DollarSign, 
  Target,
  Award,
  TrendingUp
} from 'lucide-react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function BumdesSection() {
  const bumdesUnits = [
    {
      icon: Coffee,
      title: "Unit Usaha Kopi",
      description: "Pengolahan dan pemasaran kopi robusta premium dari kebun petani lokal",
      image: "https://images.unsplash.com/photo-1624935920936-f09b9803faf3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBwbGFudGF0aW9uJTIwaW5kb25lc2lhfGVufDF8fHx8MTc1NjU1Njk4NHww&ixlib=rb-4.1.0&q=80&w=1080",
      status: "Aktif",
      omzet: "Rp 50 juta/bulan"
    },
    {
      icon: Home,
      title: "Unit Homestay",
      description: "Pengelolaan homestay untuk mendukung pariwisata desa",
      image: "https://images.unsplash.com/photo-1720481688666-e3da0817e3ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGluZG9uZXNpYW4lMjB2aWxsYWdlJTIwaG91c2V8ZW58MXx8fHwxNzU2NTU2NTk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      status: "Aktif",
      omzet: "Rp 30 juta/bulan"
    },
    {
      icon: ShoppingBag,
      title: "Unit Toko Kerajinan",
      description: "Penjualan produk kerajinan tradisional dan oleh-oleh khas desa",
      image: "https://images.unsplash.com/photo-1612063737260-47849e2bcd7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMGJ1c2luZXNzJTIwaW5kb25lc2lhJTIwc2hvcHxlbnwxfHx8fDE3NTY1NTcwMjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      status: "Aktif",
      omzet: "Rp 25 juta/bulan"
    },
    {
      icon: Truck,
      title: "Unit Transportasi",
      description: "Layanan antar jemput wisatawan dan distribusi produk",
      image: "https://images.unsplash.com/photo-1606750571914-10f69f4ce7a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZhcm1pbmclMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU2OTg0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      status: "Berkembang",
      omzet: "Rp 15 juta/bulan"
    }
  ];

  const achievements = [
    {
      icon: Award,
      title: "Penghargaan Terbaik",
      value: "BUMDes Award 2023",
      description: "Kategori BUMDes Inovatif"
    },
    {
      icon: DollarSign,
      title: "Omzet Tahunan",
      value: "Rp 1.4 Miliar",
      description: "Tahun 2023"
    },
    {
      icon: Users,
      title: "Tenaga Kerja",
      value: "85 Orang",
      description: "Karyawan tetap & kontrak"
    },
    {
      icon: TrendingUp,
      title: "Pertumbuhan",
      value: "35%",
      description: "Tahun ke tahun"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Aktif':
        return 'bg-green-100 text-green-800';
      case 'Berkembang':
        return 'bg-blue-100 text-blue-800';
      case 'Perencanaan':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="bumdes" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            BUMDes Silungkang Oso
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Badan Usaha Milik Desa yang mengelola berbagai unit usaha untuk meningkatkan 
            kesejahteraan masyarakat dan mengembangkan potensi ekonomi desa.
          </p>
        </div>

        {/* BUMDes Overview */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Building className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">BUMDes Harapan Jaya</h3>
                <p className="text-muted-foreground">Didirikan tahun 2020</p>
              </div>
            </div>
            
            <div className="space-y-4 mb-8">
              <p className="text-muted-foreground">
                BUMDes Harapan Jaya adalah badan usaha yang dibentuk oleh pemerintah desa 
                untuk mengelola potensi ekonomi desa dan memberikan pelayanan kepada masyarakat. 
                Kami berkomitmen untuk meningkatkan kesejahteraan masyarakat melalui berbagai 
                unit usaha yang berkelanjutan.
              </p>
              
              <p className="text-muted-foreground">
                Dengan prinsip transparansi, akuntabilitas, dan partisipatif, BUMDes kami 
                telah berkembang menjadi penggerak utama ekonomi desa dengan melibatkan 
                seluruh lapisan masyarakat.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">4</div>
                  <p className="text-sm text-muted-foreground">Unit Usaha</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">85</div>
                  <p className="text-sm text-muted-foreground">Karyawan</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="aspect-video rounded-lg overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1612063737260-47849e2bcd7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMGJ1c2luZXNzJTIwaW5kb25lc2lhJTIwc2hvcHxlbnwxfHx8fDE3NTY1NTcwMjh8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="BUMDes Silungkang Oso"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Unit Usaha */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">Unit Usaha BUMDes</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {bumdesUnits.map((unit, index) => {
              const IconComponent = unit.icon;
              return (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video overflow-hidden">
                    <ImageWithFallback
                      src={unit.image}
                      alt={unit.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-2 rounded-lg">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-bold">{unit.title}</h4>
                          <p className="text-sm text-muted-foreground">{unit.omzet}</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(unit.status)}>
                        {unit.status}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      {unit.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">Pencapaian BUMDes</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="font-semibold mb-2">{achievement.title}</h4>
                    <div className="text-2xl font-bold text-primary mb-2">{achievement.value}</div>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Organizational Structure */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-6">Struktur Organisasi</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div>
                    <p className="font-semibold">Direktur Utama</p>
                    <p className="text-sm text-muted-foreground">H. Ahmad Syukri</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div>
                    <p className="font-semibold">Manager Operasional</p>
                    <p className="text-sm text-muted-foreground">Siti Aminah, S.E</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div>
                    <p className="font-semibold">Manager Keuangan</p>
                    <p className="text-sm text-muted-foreground">Budi Santoso, S.Ak</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-6">Program Unggulan</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Target className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Program pemberdayaan ekonomi masyarakat</span>
                </li>
                <li className="flex items-start gap-2">
                  <Target className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Pelatihan kewirausahaan untuk pemuda</span>
                </li>
                <li className="flex items-start gap-2">
                  <Target className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Pengembangan produk unggulan desa</span>
                </li>
                <li className="flex items-start gap-2">
                  <Target className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Kemitraan dengan UMKM lokal</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}