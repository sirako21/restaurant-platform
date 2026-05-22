import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import AboutSection from '@/components/home/AboutSection';
import Testimonials from '@/components/home/Testimonials';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="pt-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold">
            About <span className="gradient-text">Us</span>
          </h1>
          <p className="text-muted mt-4 max-w-2xl mx-auto">
            Discover the story behind Addis Fine Dining and our commitment to culinary excellence.
          </p>
        </div>
        <AboutSection />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
