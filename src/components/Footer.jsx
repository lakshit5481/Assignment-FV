export default function Footer() {
  return (
    <footer className="container py-16">
      <div className="card rounded-3xl p-10 md:p-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">FloraVision.</h2>
            <p className="text-slate-400 max-w-xs">
              Bringing nature indoors with premium, hand-selected plants.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>

            <div className="space-y-2 text-slate-400">
              <p>Home</p>
              <p>Shop Plants</p>
              <p>About Us</p>
              <p>Contact</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Stay Updated</h4>

            <input
              type="email"
              placeholder="Your email address"
              className="w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4"
            />

            <button className="mt-4 w-full bg-lime-500 text-black font-semibold py-3.5 rounded-2xl">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}