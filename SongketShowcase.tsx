import { useState } from 'react';
import { Palette, Award, Scissors, Users, Sparkles, Eye } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function SongketShowcase() {
  const [language, setLanguage] = useState('IND');

  const songketFeatures = [
    {
      icon: Palette,
      title: language === 'IND' ? 'Motif Tradisional' : 'Traditional Motifs',
      description: language === 'IND' 
        ? 'Lebih dari 20 motif khas Silungkang dengan makna filosofis yang mendalam'
        : 'More than 20 distinctive Silungkang motifs with deep philosophical meanings'
    },
    {
      icon: Sparkles,
      title: language === 'IND' ? 'Benang Emas Murni' : 'Pure Gold Thread',
      description: language === 'IND' 
        ? 'Menggunakan benang emas berkualitas tinggi untuk hasil yang berkilau'
        : 'Using high-quality gold thread for brilliant results'
    },
    {
      icon: Scissors,
      title: language === 'IND' ? 'Tenun Manual' : 'Hand-Woven',
      description: language === 'IND' 
        ? 'Proses tenun dilakukan secara manual dengan alat tradisional ATBM'
        : 'Weaving process done manually with traditional ATBM tools'
    },
    {
      icon: Award,
      title: language === 'IND' ? 'Warisan UNESCO' : 'UNESCO Heritage',
      description: language === 'IND' 
        ? 'Songket Minangkabau diakui sebagai warisan budaya dunia'
        : 'Minangkabau Songket recognized as world cultural heritage'
    }
  ];

  const productTypes = [
    {
      name: language === 'IND' ? 'Baju Bundo' : 'Bundo Dress',
      price: 'Rp 2.500.000 - 5.000.000',
      description: language === 'IND' ? 'Pakaian adat untuk acara resmi' : 'Traditional dress for formal events',
      image: "https://images.unsplash.com/photo-1709140006371-14d5b259b5de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwdHJhZGl0aW9uYWwlMjBzb25na2V0JTIwdGV4dGlsZSUyMGdvbGR8ZW58MXx8fHwxNzU2NTU3NzEzfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: language === 'IND' ? 'Selendang Songket' : 'Songket Shawl',
      price: 'Rp 800.000 - 1.500.000',
      description: language === 'IND' ? 'Selendang elegan untuk berbagai occasions' : 'Elegant shawl for various occasions',
      image: "https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGNyYWZ0cyUyMHdlYXZpbmclMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU2NTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-accent/5 to-white relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 songket-pattern opacity-5"></div>
      
      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-accent rounded-full px-4 py-2 mb-4">
            <Sparkles className="h-4 w-4 text-white" />
            <span className="text-sm font-medium text-white font-body">
              {language === 'IND' ? 'Kebanggaan Budaya' : 'Cultural Pride'}
            </span>
          </div>
          
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
            {language === 'IND' ? 'Songket Silungkang' : 'Silungkang Songket'}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-body leading-relaxed">
            {language === 'IND' 
              ? 'Warisan budaya yang telah diwariskan turun temurun selama ratusan tahun. Setiap helai benang emas menceritakan kisah keindahan dan filosofi kehidupan masyarakat Minangkabau.'
              : 'Cultural heritage passed down for hundreds of years. Every golden thread tells the story of beauty and philosophy of Minangkabau society life.'
            }
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <div>
            <div className="mb-8">
              <Badge className="bg-accent/10 text-accent border-accent/20 mb-4">
                {language === 'IND' ? 'Produk Unggulan' : 'Featured Product'}
              </Badge>
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                {language === 'IND' 
                  ? 'Keajaiban Tenun Tradisional Nusantara'
                  : 'Traditional Indonesian Weaving Marvel'
                }
              </h3>
              <p className="text-muted-foreground font-body leading-relaxed mb-6">
                {language === 'IND' 
                  ? 'Songket Silungkang adalah masterpiece seni tenun Indonesia yang memadukan keindahan motif tradisional dengan kemewahan benang emas. Setiap kain songket membutuhkan waktu berbulan-bulan untuk diselesaikan oleh pengrajin ahli.'
                  : 'Silungkang Songket is an Indonesian weaving art masterpiece that combines the beauty of traditional motifs with the luxury of gold thread. Each songket fabric takes months to complete by skilled craftsmen.'
                }
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {songketFeatures.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-white/80 backdrop-blur-sm">
                    <div className="bg-accent/10 p-2 rounded-lg flex-shrink-0">
                      <IconComponent className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-1 font-body text-sm">
                        {feature.title}
                      </h4>
                      <p className="text-xs text-muted-foreground font-body leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 rounded-lg bg-primary/5">
                <div className="text-2xl font-bold text-primary font-heading">300+</div>
                <div className="text-xs text-muted-foreground font-body">
                  {language === 'IND' ? 'Tahun Tradisi' : 'Years of Tradition'}
                </div>
              </div>
              <div className="text-center p-4 rounded-lg bg-accent/5">
                <div className="text-2xl font-bold text-accent font-heading">45</div>
                <div className="text-xs text-muted-foreground font-body">
                  {language === 'IND' ? 'Pengrajin Aktif' : 'Active Craftsmen'}
                </div>
              </div>
              <div className="text-center p-4 rounded-lg bg-primary/5">
                <div className="text-2xl font-bold text-primary font-heading">20+</div>
                <div className="text-xs text-muted-foreground font-body">
                  {language === 'IND' ? 'Motif Unik' : 'Unique Motifs'}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-accent hover:bg-accent/90 font-body">
                <Eye className="mr-2 h-4 w-4" />
                {language === 'IND' ? 'Kunjungi Workshop' : 'Visit Workshop'}
              </Button>
              <Button variant="outline" className="font-body">
                {language === 'IND' ? 'Pesan Custom Songket' : 'Order Custom Songket'}
              </Button>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="grid grid-cols-2 gap-4">
            {productTypes.map((product, index) => (
              <Card key={index} className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-0">
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-4">
                  <h4 className="font-semibold text-primary mb-1 font-body">{product.name}</h4>
                  <p className="text-xs text-muted-foreground mb-2 font-body">{product.description}</p>
                  <div className="text-sm font-bold text-accent font-body">{product.price}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Workshop Experience */}
        <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 text-white text-center">
          <div className="max-w-2xl mx-auto">
            <Users className="h-12 w-12 mx-auto mb-4 opacity-90" />
            <h3 className="font-heading text-2xl font-bold mb-4">
              {language === 'IND' ? 'Pengalaman Belajar Tenun Songket' : 'Songket Weaving Learning Experience'}
            </h3>
            <p className="mb-6 opacity-90 font-body">
              {language === 'IND' 
                ? 'Ikuti workshop eksklusif dan pelajari seni tenun songket langsung dari pengrajin ahli. Bawa pulang karya tangan Anda sendiri sebagai kenang-kenangan.'
                : 'Join exclusive workshops and learn the art of songket weaving directly from expert craftsmen. Take home your own handmade creation as a souvenir.'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="font-body">
                {language === 'IND' ? 'Daftar Workshop' : 'Register Workshop'}
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/20 font-body">
                {language === 'IND' ? 'Lihat Jadwal' : 'View Schedule'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}