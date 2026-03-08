import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import MenuSection from '@/components/MenuSection';
import GallerySection from '@/components/GallerySection';
import ExperienceSection from '@/components/ExperienceSection';
import LocationSection from '@/components/LocationSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <SmoothScroll>
      <main>
        <Navbar />
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <ExperienceSection />
        <LocationSection />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
