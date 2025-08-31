import { Suspense, lazy } from "react";
import { LanguageProvider } from "./contexts/LanguageContext";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ScrollToTop } from "./components/ScrollToTop";
import { LoadingSpinner } from "./components/LoadingSpinner";

// Lazy load non-critical sections for better performance
const ProfileSection = lazy(() => import("./components/ProfileSection").then(m => ({ default: m.ProfileSection })));
const DestinationsSection = lazy(() => import("./components/DestinationsSection").then(m => ({ default: m.DestinationsSection })));
const SongketShowcase = lazy(() => import("./components/SongketShowcase").then(m => ({ default: m.SongketShowcase })));
const PotentialSection = lazy(() => import("./components/PotentialSection").then(m => ({ default: m.PotentialSection })));
const BumdesSection = lazy(() => import("./components/BumdesSection").then(m => ({ default: m.BumdesSection })));
const TourPackagesSection = lazy(() => import("./components/TourPackagesSection").then(m => ({ default: m.TourPackagesSection })));
const GallerySection = lazy(() => import("./components/GallerySection").then(m => ({ default: m.GallerySection })));
const ContactSection = lazy(() => import("./components/ContactSection").then(m => ({ default: m.ContactSection })));
const Footer = lazy(() => import("./components/Footer").then(m => ({ default: m.Footer })));

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen font-body overflow-x-hidden">
        {/* Skip to main content for accessibility */}
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-white px-4 py-2 rounded-lg z-50"
        >
          Skip to main content
        </a>

        <Header />
        
        <main id="main-content" className="relative">
          <HeroSection />
          
          <Suspense fallback={<LoadingSpinner size="lg" text="Loading content..." />}>
            <ProfileSection />
          </Suspense>
          
          <Suspense fallback={<LoadingSpinner size="lg" text="Loading destinations..." />}>
            <DestinationsSection />
          </Suspense>
          
          <Suspense fallback={<LoadingSpinner size="lg" text="Loading showcase..." />}>
            <SongketShowcase />
          </Suspense>
          
          <Suspense fallback={<LoadingSpinner size="lg" text="Loading content..." />}>
            <PotentialSection />
          </Suspense>
          
          <Suspense fallback={<LoadingSpinner size="lg" text="Loading content..." />}>
            <BumdesSection />
          </Suspense>
          
          <Suspense fallback={<LoadingSpinner size="lg" text="Loading packages..." />}>
            <TourPackagesSection />
          </Suspense>
          
          <Suspense fallback={<LoadingSpinner size="lg" text="Loading gallery..." />}>
            <GallerySection />
          </Suspense>
          
          <Suspense fallback={<LoadingSpinner size="lg" text="Loading contact..." />}>
            <ContactSection />
          </Suspense>
        </main>
        
        <Suspense fallback={<div className="h-20 bg-primary"></div>}>
          <Footer />
        </Suspense>

        <ScrollToTop />
      </div>
    </LanguageProvider>
  );
}