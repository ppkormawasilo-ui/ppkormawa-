import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ProfileSection } from "./components/ProfileSection";
import { DestinationsSection } from "./components/DestinationsSection";
import { SongketShowcase } from "./components/SongketShowcase";
import { PotentialSection } from "./components/PotentialSection";
import { BumdesSection } from "./components/BumdesSection";
import { TourPackagesSection } from "./components/TourPackagesSection";
import { GallerySection } from "./components/GallerySection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen font-body">
      <Header />
      <main>
        <HeroSection />
        <ProfileSection />
        <DestinationsSection />
        <SongketShowcase />
        <PotentialSection />
        <BumdesSection />
        <TourPackagesSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}