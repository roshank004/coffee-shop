import { motion } from 'framer-motion';
import CoffeeCard from './CoffeeCard';

const featuredCoffees = [
  {
    id: 1,
    name: 'Ethiopian Yirgacheffe',
    description: 'Bright citrus notes with floral undertones and a clean finish.',
    price: 4.50,
    image: '/images/coffee1.jpg',
    origin: 'Ethiopia',
    roast: 'Light',
    notes: ['Citrus', 'Floral', 'Tea-like'],
    isFeatured: true
  },
  {
    id: 2,
    name: 'Colombian Supremo',
    description: 'Rich chocolate and caramel notes with a balanced acidity.',
    price: 4.25,
    image: '/images/coffee2.jpg',
    origin: 'Colombia',
    roast: 'Medium',
    notes: ['Chocolate', 'Caramel', 'Nut'],
    isFeatured: true
  },
  {
    id: 3,
    name: 'Sumatra Mandheling',
    description: 'Earthy and herbal with low acidity and a full body.',
    price: 4.75,
    image: '/images/coffee3.jpg',
    origin: 'Indonesia',
    roast: 'Dark',
    notes: ['Earth', 'Herbal', 'Chocolate'],
    isFeatured: true
  }
];

const FeaturedCoffee = () => {
  return (
    <section id="featured" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Featured Coffees</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Carefully selected single-origin beans, expertly roasted to highlight their unique characteristics.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCoffees.map(coffee => (
            <motion.div
              key={coffee.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ delay: (coffee.id - 1) * 0.1, duration: 0.8 }}
              className="group"
            >
              <CoffeeCard coffee={coffee} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCoffee;