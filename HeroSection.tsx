import { useState } from 'react';
import { ArrowRight, Play, MapPin, Clock, Users, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  const [language, setLanguage] = useState('IND');

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1696176334977-b8647483b16a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZXN0JTIwc3VtYXRyYSUyMHZpbGxhZ2UlMjBsYW5kc2NhcGUlMjBtb3VudGFpbnN8ZW58MXx8fHwxNzU2NTU3NTU4fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Panorama Desa Wisata Silungkang Oso"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent"></div>
      </div>

      {/* Songket Pattern Overlay */}
      <div className="absolute inset-0 songket-pattern opacity-5 z-10"></div>

      {/* Content */}
      <div className="container mx-auto px-4 py-20 relative z-20">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <Star className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium">
              {language === 'IND' ? 'Destinasi Wisata Terpilih 2024' : 'Top Tourism Destination 2024'}
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
            Desa Wisata
            <span className="block text-accent">Silungkang Oso</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl lg:text-2xl font-body font-light mb-2 max-w-3xl mx-auto leading-relaxed">
            {language === 'IND' 
              ? 'Wisata Alam, Budaya, dan Ekonomi Kreatif Sawahlunto'
              : 'Nature, Culture, and Creative Economy Tourism in Sawahlunto'
            }
          </p>

          {/* Location */}
          <div className="flex items-center justify-center gap-2 mb-8 text-white/90">
            <MapPin className="h-4 w-4" />
            <span className="text-sm font-body">
              {language === 'IND' 
                ? 'Kota Sawahlunto, Sumatera Barat, Indonesia'
                : 'Sawahlunto City, West Sumatra, Indonesia'
              }
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
              onClick={() => scrollToSection('packages')}
            >
              {language === 'IND' ? 'Jelajahi Destinasi' : 'Explore Destinations'}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-white/30 text-white hover:bg-white/20 backdrop-blur-sm px-8 py-4 text-base font-semibold transition-all duration-300 group"
              onClick={() => scrollToSection('packages')}
            >
              <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              {language === 'IND' ? 'Pesan Paket Wisata' : 'Book Tour Package'}
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold font-heading text-accent mb-1">6+</div>
              <div className="text-xs md:text-sm font-body text-white/80">
                {language === 'IND' ? 'Destinasi Wisata' : 'Tourist Destinations'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold font-heading text-accent mb-1">15+</div>
              <div className="text-xs md:text-sm font-body text-white/80">
                {language === 'IND' ? 'Paket Wisata' : 'Tour Packages'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold font-heading text-accent mb-1">4.9</div>
              <div className="text-xs md:text-sm font-body text-white/80">
                {language === 'IND' ? 'Rating Wisatawan' : 'Tourist Rating'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold font-heading text-accent mb-1">24/7</div>
              <div className="text-xs md:text-sm font-body text-white/80">
                {language === 'IND' ? 'Layanan Wisata' : 'Tourism Service'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-20 h-20 border border-accent/30 rounded-full hidden lg:block"></div>
      <div className="absolute bottom-20 left-10 w-12 h-12 bg-accent/20 rounded-full hidden lg:block"></div>
      <div className="absolute top-1/3 left-20 w-2 h-16 bg-accent/40 rounded-full transform rotate-45 hidden lg:block"></div>
    </section>
  );
}