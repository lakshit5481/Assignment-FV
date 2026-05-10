const reviews = [
  {
    name: "Amit Kumar",
    text: "Absolutely loved these plants. The quality feels premium and delivery was smooth.",
    rating: 5
  },
  {
    name: "Priya Sharma",
    text: "My monstera arrived so healthy! The packaging was impressive.",
    rating: 4
  },
  {
    name: "Rahul Verma",
    text: "Best plant store I've ordered from online. Will definitely buy again.",
    rating: 5
  }
];

export default function Reviews() {
  return (
    <section className="container py-16">
      <h2 className="text-4xl font-bold text-center mb-12">
        What Our Customers Say
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {reviews.map((review, i) => (
          <div key={i} className="card p-8 rounded-3xl">
            <div className="flex gap-1 mb-4">
              {[...Array(review.rating)].map((_, i) => (
                <span key={i} className="text-yellow-400">★</span>
              ))}
            </div>

            <p className="text-slate-300 leading-relaxed mb-6">
              "{review.text}"
            </p>

            <h4 className="font-medium text-white">— {review.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}