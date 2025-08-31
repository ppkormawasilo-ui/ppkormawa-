import { MapPin, Clock, Star, Navigation, QrCode, Camera, Mountain, Waves } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../contexts/LanguageContext';

export function DestinationsSection() {
  const { language, t } = useLanguage();

  const destinations = [
    {
      id: 1,
      name: "Pemandian Lubuak Lugha",
      nameEn: "Lubuak Lugha Hot Springs",
      description: "Pemandian air panas alami dengan suhu ideal untuk relaksasi, dikelilingi pemandangan alam yang indah.",
      descriptionEn: "Natural hot springs with ideal temperature for relaxation, surrounded by beautiful natural scenery.",
      image: "https://images.unsplash.com/photo-1626860060193-9d55b072d790?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWElMjBuYXR1cmFsJTIwaG90JTIwc3ByaW5nc3xlbnwxfHx8fDE3NTY1NTc1ODh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      distance: "2.5 km",
      duration: "15 menit",
      facilities: ["Tempat Parkir", "Kamar Mandi", "Warung Makan", "Gazebo"],
      facilitiesEn: ["Parking Area", "Restroom", "Food Stalls", "Gazebo"],
      rating: 4.8,
      icon: Waves,
      qrCode: "https://maps.google.com/?q=Lubuak+Lugha+Silungkang+Oso"
    },
    {
      id: 2,
      name: "Camping Ground Guak Kumbuah",
      nameEn: "Guak Kumbuah Camping Ground",
      description: "Area perkemahan dengan fasilitas lengkap di tengah hutan pinus yang sejuk dan asri.",
      descriptionEn: "Complete camping area facilities in the middle of cool and beautiful pine forest.",
      image: "https://images.unsplash.com/photo-1616484237048-37787f3302a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwZ3JvdW5kJTIwaW5kb25lc2lhJTIwZm9yZXN0fGVufDF8fHx8MTc1NjU1NzU4OXww&ixlib=rb-4.1.0&q=80&w=1080",
      distance: "3.8 km",
      duration: "25 menit",
      facilities: ["Area Berkemah", "Fire Camp", "Toilet", "Air Bersih"],
      facilitiesEn: ["Camping Area", "Fire Camp", "Toilet", "Clean Water"],
      rating: 4.9,
      icon: Mountain,
      qrCode: "https://maps.google.com/?q=Guak+Kumbuah+Camping+Silungkang+Oso"
    },
    {
      id: 3,
      name: "Goa Kelambu",
      nameEn: "Kelambu Cave",
      description: "Goa alami dengan stalaktit dan stalagmit yang menakjubkan, cocok untuk petualangan eksplorasi.",
      descriptionEn: "Natural cave with amazing stalactites and stalagmites, perfect for exploration adventures.",
      image: "https://images.unsplash.com/photo-1728531394447-0d70b9fc13e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXZlJTIwZXhwbG9yYXRpb24lMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU3NTg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      distance: "4.2 km",
      duration: "30 menit",
      facilities: ["Jalur Trekking", "Penerangan", "Guide", "Safety Equipment"],
      facilitiesEn: ["Trekking Path", "Lighting", "Guide", "Safety Equipment"],
      rating: 4.7,
      icon: Mountain,
      qrCode: "https://maps.google.com/?q=Goa+Kelambu+Silungkang+Oso"
    },
    {
      id: 4,
      name: "Ngarai Kuniang",
      nameEn: "Kuniang Canyon",
      description: "Ngarai dengan tebing tinggi dan aliran sungai jernih, menawarkan pemandangan spektakuler.",
      descriptionEn: "Canyon with high cliffs and clear river flow, offering spectacular views.",
      image: "https://images.unsplash.com/photo-1709461278133-c3725a612f84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW55b24lMjBnb3JnZSUyMGluZG9uZXNpYXxlbnwxfHx8fDE3NTY1NTc1OTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      distance: "5.1 km",
      duration: "35 menit",
      facilities: ["Viewing Deck", "Photo Spot", "Rest Area", "Trail Guide"],
      facilitiesEn: ["Viewing Deck", "Photo Spot", "Rest Area", "Trail Guide"],
      rating: 4.9,
      icon: Camera,
      qrCode: "https://maps.google.com/?q=Ngarai+Kuniang+Silungkang+Oso"
    },
    {
      id: 5,
      name: "Batu Runciang",
      nameEn: "Runciang Rock",
      description: "Formasi batu unik dengan bentuk yang menakjubkan, menjadi spot foto favorit wisatawan.",
      descriptionEn: "Unique rock formation with amazing shapes, becoming tourists' favorite photo spot.",
      image: "https://images.unsplash.com/photo-1716268741444-017d2dfd83ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdG9uZSUyMHJvY2slMjBmb3JtYXRpb24lMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzU2NTU3NTkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      distance: "6.3 km",
      duration: "40 menit",
      facilities: ["Spot Foto", "Jalan Setapak", "Area Istirahat", "Petunjuk Arah"],
      facilitiesEn: ["Photo Spot", "Footpath", "Rest Area", "Direction Signs"],
      rating: 4.6,
      icon: Camera,
      qrCode: "https://maps.google.com/?q=Batu+Runciang+Silungkang+Oso"
    },
    {
      id: 6,
      name: "Puncak Microwave Silungkang",
      nameEn: "Silungkang Microwave Peak",
      description: "Puncak tertinggi dengan pemandangan 360 derajat, sempurna untuk menikmati sunrise dan sunset.",
      descriptionEn: "Highest peak with 360-degree views, perfect for enjoying sunrise and sunset.",
      image: "https://images.unsplash.com/photo-1687958130579-d9e2ef5efb61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHBlYWslMjB0b3dlciUyMGluZG9uZXNpYXxlbnwxfHx8fDE3NTY1NTc1OTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      distance: "7.8 km",
      duration: "50 menit",
      facilities: ["Menara Pandang", "Camping Spot", "Jalur Hiking", "Sunrise Point"],
      facilitiesEn: ["Observation Tower", "Camping Spot", "Hiking Trail", "Sunrise Point"],
      rating: 4.9,
      icon: Mountain,
      qrCode: "https://maps.google.com/?q=Puncak+Microwave+Silungkang+Oso"
    }
  ];

  // Generate QR Code placeholder (in real implementation, use QR code library)
  const generateQRCode = (url: string) => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(url)}`;
  };

  return (
    <section id="destinations" className="py-20 bg-gradient-to-b from-white to-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
            <MapPin className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              {language === 'IND' ? '6 Destinasi Unggulan' : '6 Featured Destinations'}
            </span>
          </div>
          
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
            {language === 'IND' ? 'Jelajahi Keajaiban Alam' : 'Explore Natural Wonders'}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-body">
            {language === 'IND' 
              ? 'Temukan 6 destinasi wisata utama yang menawarkan keindahan alam spektakuler dan pengalaman tak terlupakan di Desa Wisata Silungkang Oso.'
              : 'Discover 6 main tourist destinations offering spectacular natural beauty and unforgettable experiences in Silungkang Oso Tourism Village.'
            }
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => {
            const IconComponent = destination.icon;
            return (
              <Card key={destination.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={destination.image}
                    alt={language === 'IND' ? destination.name : destination.nameEn}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Icon */}
                  <div className="absolute top-4 left-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  
                  {/* Rating */}
                  <div className="absolute top-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                      <Star className="h-3 w-3 text-accent fill-current" />
                      <span className="text-xs font-semibold">{destination.rating}</span>
                    </div>
                  </div>
                  
                  {/* Distance & Duration */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between text-white text-xs">
                      <div className="flex items-center gap-1">
                        <Navigation className="h-3 w-3" />
                        <span>{destination.distance}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{destination.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="font-heading text-xl font-semibold text-primary mb-2">
                    {language === 'IND' ? destination.name : destination.nameEn}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-4 font-body leading-relaxed">
                    {language === 'IND' ? destination.description : destination.descriptionEn}
                  </p>
                  
                  {/* Facilities */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-sm mb-2 font-body">
                      {language === 'IND' ? 'Fasilitas:' : 'Facilities:'}
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {(language === 'IND' ? destination.facilities : destination.facilitiesEn).map((facility, facilityIndex) => (
                        <Badge key={facilityIndex} variant="secondary" className="text-xs font-body">
                          {facility}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  {/* QR Code and Route Button */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-1">
                          <QrCode className="h-6 w-6 text-primary" />
                        </div>
                        <span className="text-xs text-muted-foreground font-body">
                          {language === 'IND' ? 'Scan Rute' : 'Scan Route'}
                        </span>
                      </div>
                      
                      <div className="text-xs text-muted-foreground">
                        <div className="font-semibold">{destination.distance}</div>
                        <div>{language === 'IND' ? 'dari pusat desa' : 'from village center'}</div>
                      </div>
                    </div>
                    
                    <Button 
                      size="sm" 
                      className="bg-primary hover:bg-primary/90 font-body"
                      onClick={() => window.open(destination.qrCode, '_blank')}
                    >
                      {language === 'IND' ? 'Lihat Rute' : 'View Route'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="font-heading text-2xl font-bold mb-4">
              {language === 'IND' ? 'Siap Memulai Petualangan?' : 'Ready to Start Your Adventure?'}
            </h3>
            <p className="mb-6 font-body opacity-90">
              {language === 'IND' 
                ? 'Bergabunglah dengan ribuan wisatawan yang telah merasakan keajaiban alam Silungkang Oso.'
                : 'Join thousands of tourists who have experienced the natural wonders of Silungkang Oso.'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="font-body font-semibold">
                {language === 'IND' ? 'Pesan Paket Wisata' : 'Book Tour Package'}
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/20 font-body font-semibold">
                {language === 'IND' ? 'Download Peta Wisata' : 'Download Tourism Map'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}