import { useState } from 'react';
import { motion } from 'framer-motion';
import Lightbox from './Lightbox';

const galleryItems = [
  {
    id: 1,
    title: 'Coffee Art',
    description: 'Latte art creation by our baristas',
    image: '/images/gallery1.jpg',
    category: 'art'
  },
  {
    id: 2,
    title: 'Bean Selection',
    description: 'Our team selecting the finest green coffee beans',
    image: '/images/gallery2.jpg',
    category: 'sourcing'
  },
  {
    id: 3,
    title: 'Roasting Process',
    description: 'Small-batch roasting in our state-of-the-art facility',
    image: '/images/gallery3.jpg',
    category: 'process'
  },
  {
    id: 4,
    title: 'Pour Over',
    description: 'Precision pour-over brewing technique',
    image: '/images/gallery4.jpg',
    category: 'brewing'
  },
  {
    id: 5,
    title: 'Espresso Shot',
    description: 'Perfect espresso extraction with beautiful crema',
    image: '/images/gallery5.jpg',
    category: 'espresso'
  },
  {
    id: 6,
    title: 'Coffee Farm',
    description: 'Direct trade partnership with Colombian coffee farmers',
    image: '/images/gallery6.jpg',
    category: 'origin'
  }
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all');

  const filteredItems = filter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Coffee Journey Gallery</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Visual stories from bean to cup - capturing the art and passion behind every brew.
          </p>
        </div>

        {/* Filter controls */}
        <div className="mb-12 flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => setFilter('all')}
            className={`
              px-3 py-1 rounded-full text-sm font-medium transition-all duration-300
              ${filter === 'all'
                ? 'bg-primary text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }
            `}
          >
            All
          </button>
          <button
            onClick={() => setFilter('sourcing')}
            className={`
              px-3 py-1 rounded-full text-sm font-medium transition-all duration-300
              ${filter === 'sourcing'
                ? 'bg-primary text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }
            `}
          >
            Sourcing
          </button>
          <button
            onClick={() => setFilter('process')}
            className={`
              px-3 py-1 rounded-full text-sm font-medium transition-all duration-300
              ${filter === 'process'
                ? 'bg-primary text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }
            `}
          >
            Process
          </button>
          <button
            onClick={() => setFilter('brewing')}
            className={`
              px-3 py-1 rounded-full text-sm font-medium transition-all duration-300
              ${filter === 'brewing'
                ? 'bg-primary text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }
            `}
          >
            Brewing
          </button>
        </div>

        {/* Gallery grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div
                onClick={() => setSelectedImage(item)}
                className="relative overflow-hidden rounded-lg border border-white/20 shadow-glass hover:shadow-2xl transition-all duration-500"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white text-center">
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm">{item.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <Lightbox
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </section>
  );
};

export default Gallery;