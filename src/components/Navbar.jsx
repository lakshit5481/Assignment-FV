import { useState } from 'react';
import { FiSearch, FiMenu, FiX, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <nav className="container py-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">FloraVision.</h2>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#" className="hover:text-white transition-colors">Home</a>
          <a href="#" className="hover:text-white transition-colors">Plants</a>
          <a href="#" className="hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-6">
          <FiSearch className="text-xl cursor-pointer hover:text-lime-400 transition" />

          <div className="relative cursor-pointer">
            <FiShoppingCart className="text-2xl hover:text-lime-400 transition" />

            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-lime-500 text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </div>

          <button
            className="md:hidden text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden mt-6 py-4 border-t border-white/10">
          <div className="flex flex-col gap-4 text-gray-300">
            <a href="#">Home</a>
            <a href="#">Plants</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
}