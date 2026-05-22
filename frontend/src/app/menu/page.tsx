import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import MenuContent from '@/components/menu/MenuContent';

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="pt-20 min-h-screen">
        <MenuContent />
      </main>
      <Footer />
    </>
  );
}
