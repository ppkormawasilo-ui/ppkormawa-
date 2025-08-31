import { MapPin, Phone, Mail, Heart, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-lg">SO</span>
              </div>
              <div>
                <h3 className="font-bold text-xl">Desa Wisata</h3>
                <p className="text-primary-foreground/80">Silungkang Oso</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 mb-6">
              Nikmati keindahan alam Sumatera Barat dan budaya tradisional 
              Minangkabau yang autentik di destinasi wisata terpercaya kami.
            </p>
            
            {/* Social Media */}
            <div className="flex gap-3">
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10">
                <Youtube className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-6">Menu Utama</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('home')}
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('profile')}
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Profil Desa
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('potential')}
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Potensi Desa
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('bumdes')}
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  BUMDes
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('packages')}
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Paket Wisata
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-6">Layanan Kami</h4>
            <ul className="space-y-3 text-primary-foreground/80">
              <li>Paket Wisata Harian</li>
              <li>Homestay Tradisional</li>
              <li>Wisata Budaya</li>
              <li>Adventure Tourism</li>
              <li>Workshop Kerajinan</li>
              <li>Kuliner Tradisional</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-6">Kontak</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 text-primary-foreground/60" />
                <div>
                  <p className="text-primary-foreground/80 text-sm">
                    Desa Silungkang Oso<br />
                    Kecamatan Payakumbuh<br />
                    Sumatera Barat, Indonesia
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary-foreground/60" />
                <p className="text-primary-foreground/80 text-sm">
                  +62 812-3456-7890
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary-foreground/60" />
                <p className="text-primary-foreground/80 text-sm">
                  info@silungkangoso.id
                </p>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <h5 className="font-semibold mb-3">Newsletter</h5>
              <p className="text-primary-foreground/80 text-sm mb-4">
                Dapatkan info terbaru tentang paket wisata dan promo menarik
              </p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email Anda"
                  className="flex-1 px-3 py-2 rounded bg-white/10 border border-white/20 text-white placeholder-white/60 text-sm focus:outline-none focus:border-white/40"
                />
                <Button variant="secondary" size="sm">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-white/20" />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-1 text-primary-foreground/80 text-sm">
            <span>© 2024 Desa Wisata Silungkang Oso. Dibuat dengan</span>
            <Heart className="h-4 w-4 text-red-400" />
            <span>untuk kemajuan pariwisata desa</span>
          </div>
          
          <div className="flex gap-6 text-sm text-primary-foreground/80">
            <button className="hover:text-white transition-colors">
              Kebijakan Privasi
            </button>
            <button className="hover:text-white transition-colors">
              Syarat & Ketentuan
            </button>
            <button className="hover:text-white transition-colors">
              FAQ
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}