import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FilterButton from './FilterButton';
import CoffeeCard from './CoffeeCard';

const menuItems = [
  // Espresso
  {
    id: 1,
    name: 'Espresso Shot',
    description: 'Rich, concentrated coffee with a thick crema.',
    price: 2.50,
    image: '/images/espresso.jpg',
    category: 'espresso',
    origin: 'Colombia',
    roast: 'Dark',
    notes: ['Chocolate', 'Caramel', 'Nutty']
  },
  {
    id: 2,
    name: 'Americano',
    description: 'Espresso diluted with hot water for a smoother taste.',
    price: 3.00,
    image: '/images/americano.jpg',
    category: 'espresso',
    origin: 'Brazil',
    roast: 'Medium',
    notes: ['Chocolate', 'Nutty', 'Mild Acidity']
  },
  // Cappuccino
  {
    id: 3,
    name: 'Cappuccino',
    description: 'Equal parts espresso, steamed milk, and foam.',
    price: 4.25,
    image: '/images/cappuccino.jpg',
    category: 'cappuccino',
    origin: 'Ethiopia',
    roast: 'Medium',
    notes: ['Floral', 'Citrus', 'Chocolate']
  },
  {
    id: 4,
    name: 'Latte',
    description: 'Espresso with steamed milk and a light layer of foam.',
    price: 4.50,
    image: '/images/latte.jpg',
    category: 'latte',
    origin: 'Guatemala',
    roast: 'Medium',
    notes: ['Caramel', 'Nutty', 'Sweet']
  },
  // Cold Brew
  {
    id: 5,
    name: 'Cold Brew',
    description: 'Slow-steeped coffee served over ice for a smooth, less acidic taste.',
    price: 4.75,
    image: '/images/coldbrew.jpg',
    category: 'coldbrew',
    origin: 'Kenya',
    roast: 'Light',
    notes: ['Berry', 'Wine-like', 'Bright Acidity']
  },
  {
    id: 6,
    name: 'Nitro Cold Brew',
    description: 'Cold brew infused with nitrogen for a creamy, stout-like texture.',
    price: 5.25,
    image: '/images/nitrocoldbrew.jpg',
    category: 'coldbrew',
    origin: 'Ethiopia',
    roast: 'Light',
    notes: ['Chocolate', 'Berry', 'Silky']
  }
];

const Menu = () => {
  const [filter, setFilter] = React.useState('all');

  const filteredItems = filter === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === filter);

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Our Coffee Selection</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Carefully curated beverages that showcase the unique characteristics of our beans.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="mb-12 flex flex-wrap gap-4 justify-center">
          <FilterButton
            active={filter === 'all'}
            onClick={() => setFilter('all')}
            label="All"
          />
          <FilterButton
            active={filter === 'espresso'}
            onClick={() => setFilter('espresso')}
            label="Espresso"
          />
          <FilterButton
            active={filter === 'cappuccino'}
            onClick={() => setFilter('cappuccino')}
            label="Cappuccino"
          />
          <FilterButton
            active={filter === 'latte'}
            onClick={() => setFilter('latte')}
            label="Latte"
          />
          <FilterButton
            active={filter === 'coldbrew'}
            onClick={() => setFilter('coldbrew')}
            label="Cold Brew"
          />
        </div>

        {/* Menu items grid */}
        <div className="grid gap-8">
          {/* Desktop: 3 columns */}
          <motion.div layout className="hidden sm:grid grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: "spring", damping: 25, stiffness: 155 }}
                  className="group"
                >
                  <CoffeeCard coffee={item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Mobile: Single column */}
          <motion.div layout className="block sm:hidden space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ type: "spring", damping: 25, stiffness: 155 }}
                  className="group"
                >
                  <CoffeeCard coffee={item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Menu;