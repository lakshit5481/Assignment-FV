import { useCart } from '../context/CartContext';

export default function PlantCard({ plant }) {
  const { addToCart } = useCart();

  return (
    <div className="card group rounded-3xl overflow-hidden hover:scale-[1.03] transition-all duration-300 hover:shadow-2xl">
      <div className="relative">
        <img
          src={plant.image}
          alt={plant.name}
          className="w-full h-72 object-cover transition-transform group-hover:scale-105 duration-500"
        />

        <div className="absolute top-3 right-3 bg-black/60 text-xs px-2.5 py-1 rounded-full">
          Indoor
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold mb-1">{plant.name}</h3>
        <p className="text-lime-400 font-bold text-lg">Rs. {plant.price}</p>

        <button
          onClick={() => addToCart(plant)}
          className="mt-5 w-full py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 hover:border-lime-400 rounded-2xl text-sm font-medium transition-all active:scale-95"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}