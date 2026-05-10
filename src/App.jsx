import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen pb-12">
        <Navbar />
        <Hero />
        <ProductGrid />
        <Reviews />
        <Footer />
      </div>
    </CartProvider>
  );
}