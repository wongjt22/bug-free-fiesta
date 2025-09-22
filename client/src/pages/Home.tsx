import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import ProductGallery from '@/components/ProductGallery';
import Craftsmanship from '@/components/Craftsmanship';
import BrandStory from '@/components/BrandStory';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <ProductGallery />
        <BrandStory />
        <Craftsmanship />
      </main>
      <Footer />
    </div>
  );
}