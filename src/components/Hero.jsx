export default function Hero() {
  return (
    <section className="container pt-8 pb-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-6xl md:text-7xl font-bold leading-[1.05] mb-6">
            Earth's Exhale
          </h1>

          <p className="text-lg text-slate-300 max-w-md mb-10 leading-relaxed">
            Premium indoor plants that bring life, calm and beauty into your home.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-white text-black font-semibold rounded-2xl">
              Shop Now
            </button>

            <button className="px-8 py-4 border border-white/30 rounded-2xl">
              Watch Video
            </button>
          </div>
        </div>

        <div className="card rounded-3xl p-6">
          <img
            src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=1200&auto=format&fit=crop"
            alt="plant"
            className="w-full h-[420px] object-cover rounded-2xl"
          />

          <div className="mt-6">
            <h3 className="text-2xl font-semibold">Aglaonema Plant</h3>
            <p className="text-lime-400 font-bold mt-1">Rs. 450</p>
          </div>

          <button className="mt-6 w-full bg-lime-500 text-black font-bold py-3.5 rounded-2xl">
            Buy Now
          </button>
        </div>
      </div>
    </section>
  );
}