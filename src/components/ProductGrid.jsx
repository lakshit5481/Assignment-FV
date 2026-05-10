import PlantCard from './PlantCard';
import { featuredPlants } from '../data/plants';

export default function ProductGrid() {
  return (
    <section className="container py-16">
      <h2 className="text-4xl font-bold text-center mb-12">
        Our Top Selling Plants
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {featuredPlants.map(plant => (
          <PlantCard key={plant.id} plant={plant} />
        ))}
      </div>
    </section>
  );
}