import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import Hero from '@/components/home/Hero';
import FeaturedDishes from '@/components/home/FeaturedDishes';
import AboutSection from '@/components/home/AboutSection';
import Testimonials from '@/components/home/Testimonials';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main>
        <Hero />
        <FeaturedDishes />
        <AboutSection />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
