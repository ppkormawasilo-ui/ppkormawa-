import { useState } from 'react';
import { Menu, X, MapPin, Phone, Mail, Globe, Crown } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '../contexts/LanguageContext';
import { useScrollspy } from '../hooks/useScrollspy';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  
  const sectionIds = ['home', 'profile', 'destinations', 'potential', 'bumdes', 'packages', 'gallery', 'contact'];
  const activeSection = useScrollspy(sectionIds, 100);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId === 'home' ? 'home' : sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  const getNavItemClass = (sectionId: string) => {
    const baseClass = "font-body font-medium hover:text-primary transition-colors relative group";
    const activeClass = activeSection === sectionId ? "text-primary" : "";
    return `${baseClass} ${activeClass}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md shadow-sm border-b border-primary/10">
      <div className="container mx-auto px-4">
        {/* Top Contact Bar */}
        <div className="hidden lg:flex items-center justify-between py-2 text-xs text-muted-foreground border-b border-primary/10">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <MapPin className="h-3 w-3 text-primary" />
              <span>Silungkang Oso, Kota Sawahlunto, Sumatera Barat</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-3 w-3 text-primary" />
              <span>+62 813-6374-5210</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-3 w-3 text-primary" />
              <span>info@silungkangoso.id</span>
            </div>
          </div>
          <div className="text-primary font-medium">
            {t('operatingHours', {
              IND: 'Jam Operasional: 08:00 - 17:00 WIB',
              ENG: 'Operating Hours: 08:00 - 17:00 WIB'
            })}
          </div>
        </div>

        {/* Main Navigation */}
        <div className="flex items-center justify-between py-4">
          {/* Logo with Songket Ornament */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/80 rounded-lg flex items-center justify-center shadow-lg songket-pattern">
                <Crown className="h-6 w-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full border-2 border-white"></div>
            </div>
            <div>
              <h1 className="text-lg font-heading font-semibold text-primary leading-tight">
                Desa Wisata
              </h1>
              <p className="text-sm font-heading font-medium text-accent leading-tight">
                Silungkang Oso
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" role="navigation" aria-label="Main navigation">
            <button 
              onClick={() => scrollToSection('home')}
              className={getNavItemClass('home')}
              aria-current={activeSection === 'home' ? 'page' : undefined}
            >
              {t('nav.home', { IND: 'Beranda', ENG: 'Home' })}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all ${activeSection === 'home' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </button>
            <button 
              onClick={() => scrollToSection('profile')}
              className={getNavItemClass('profile')}
              aria-current={activeSection === 'profile' ? 'page' : undefined}
            >
              {t('nav.profile', { IND: 'Profil Desa', ENG: 'Village Profile' })}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all ${activeSection === 'profile' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </button>
            <button 
              onClick={() => scrollToSection('destinations')}
              className={getNavItemClass('destinations')}
              aria-current={activeSection === 'destinations' ? 'page' : undefined}
            >
              {t('nav.destinations', { IND: 'Destinasi', ENG: 'Destinations' })}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all ${activeSection === 'destinations' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </button>
            <button 
              onClick={() => scrollToSection('potential')}
              className={getNavItemClass('potential')}
              aria-current={activeSection === 'potential' ? 'page' : undefined}
            >
              {t('nav.potential', { IND: 'Potensi Desa', ENG: 'Village Potential' })}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all ${activeSection === 'potential' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </button>
            <button 
              onClick={() => scrollToSection('bumdes')}
              className={getNavItemClass('bumdes')}
              aria-current={activeSection === 'bumdes' ? 'page' : undefined}
            >
              BUMDes
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all ${activeSection === 'bumdes' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </button>
            <button 
              onClick={() => scrollToSection('packages')}
              className={getNavItemClass('packages')}
              aria-current={activeSection === 'packages' ? 'page' : undefined}
            >
              {t('nav.packages', { IND: 'Paket Wisata', ENG: 'Tour Packages' })}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all ${activeSection === 'packages' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </button>
            <button 
              onClick={() => scrollToSection('gallery')}
              className={getNavItemClass('gallery')}
              aria-current={activeSection === 'gallery' ? 'page' : undefined}
            >
              {t('nav.gallery', { IND: 'Galeri', ENG: 'Gallery' })}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all ${activeSection === 'gallery' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className={getNavItemClass('contact')}
              aria-current={activeSection === 'contact' ? 'page' : undefined}
            >
              {t('nav.contact', { IND: 'Kontak Kami', ENG: 'Contact Us' })}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all ${activeSection === 'contact' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </button>
            
            {/* Language Toggle */}
            <div className="flex items-center bg-secondary rounded-full p-1">
              <button
                onClick={() => setLanguage('IND')}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                  language === 'IND' 
                    ? 'bg-primary text-white shadow-sm' 
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                IND
              </button>
              <button
                onClick={() => setLanguage('ENG')}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                  language === 'ENG' 
                    ? 'bg-primary text-white shadow-sm' 
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                ENG
              </button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-primary/5 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6 text-primary" /> : <Menu className="h-6 w-6 text-primary" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-primary/10 bg-white/95 backdrop-blur-md">
            <nav className="flex flex-col gap-4">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-left hover:text-primary transition-colors font-body font-medium py-2"
              >
                {language === 'IND' ? 'Beranda' : 'Home'}
              </button>
              <button 
                onClick={() => scrollToSection('profile')}
                className="text-left hover:text-primary transition-colors font-body font-medium py-2"
              >
                {language === 'IND' ? 'Profil Desa' : 'Village Profile'}
              </button>
              <button 
                onClick={() => scrollToSection('potential')}
                className="text-left hover:text-primary transition-colors font-body font-medium py-2"
              >
                {language === 'IND' ? 'Potensi Desa' : 'Village Potential'}
              </button>
              <button 
                onClick={() => scrollToSection('bumdes')}
                className="text-left hover:text-primary transition-colors font-body font-medium py-2"
              >
                BUMDes
              </button>
              <button 
                onClick={() => scrollToSection('packages')}
                className="text-left hover:text-primary transition-colors font-body font-medium py-2"
              >
                {language === 'IND' ? 'Paket Wisata' : 'Tour Packages'}
              </button>
              <button 
                onClick={() => scrollToSection('gallery')}
                className="text-left hover:text-primary transition-colors font-body font-medium py-2"
              >
                {language === 'IND' ? 'Galeri' : 'Gallery'}
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-left hover:text-primary transition-colors font-body font-medium py-2"
              >
                {language === 'IND' ? 'Kontak Kami' : 'Contact Us'}
              </button>
              
              {/* Language Toggle for Mobile */}
              <div className="flex items-center bg-secondary rounded-full p-1 w-fit mt-2">
                <button
                  onClick={() => setLanguage('IND')}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                    language === 'IND' 
                      ? 'bg-primary text-white shadow-sm' 
                      : 'text-muted-foreground hover:text-primary'
                  }`}
                >
                  IND
                </button>
                <button
                  onClick={() => setLanguage('ENG')}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                    language === 'ENG' 
                      ? 'bg-primary text-white shadow-sm' 
                      : 'text-muted-foreground hover:text-primary'
                  }`}
                >
                  ENG
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}