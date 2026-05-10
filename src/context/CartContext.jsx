import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState(null);

  const addToCart = (plant) => {
    setCart(prev => [...prev, plant]);

    setToast(`${plant.name} added to cart!`);
    setTimeout(() => setToast(null), 2200);
  };

  const cartCount = cart.length;

  return (
    <CartContext.Provider value={{ cart, addToCart, cartCount }}>
      {children}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-lime-500 text-black font-medium px-6 py-3 rounded-2xl shadow-xl z-50">
          {toast}
        </div>
      )}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);