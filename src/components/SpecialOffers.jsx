import { motion } from 'framer-motion';

const specialOffers = [
  {
    id: 1,
    title: 'Morning Brew Bundle',
    description: 'Get a medium coffee and pastry for just $5.99',
    originalPrice: 8.50,
    salePrice: 5.99,
    badge: 'BEST VALUE',
    image: '/images/offer1.jpg'
  },
  {
    id: 2,
    title: 'Weekend Treat',
    description: 'Buy one specialty drink, get the second 50% off',
    originalPrice: 0,
    salePrice: 0,
    badge: 'WEEKEND SPECIAL',
    image: '/images/offer2.jpg'
  },
  {
    id: 3,
    title: 'Coffee Lover\'s Subscription',
    description: 'Monthly delivery of our finest beans - save 15%',
    originalPrice: 0,
    salePrice: 0,
    badge: 'SUBSCRIPTION',
    image: '/images/offer3.jpg'
  }
];

const SpecialOffers = () => {
  return (
    <section id="offers" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Special Offers</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Limited-time promotions to enhance your coffee experience.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialOffers.map(offer => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (offer.id - 1) * 0.1, duration: 0.8 }}
              className="group"
            >
              <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl overflow-hidden border border-white/20 shadow-glass hover:shadow-2xl transition-all duration-500">
                {/* Offer image */}
                <div className="aspect-w-16 aspect-h-9">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Badge */}
                {offer.badge && (
                  <div className="absolute top-3 left-3 flex items-center space-x-1 px-2 py-1 bg-primary text-white text-xs rounded-full">
                    <span className="w-2 h-2 bg-white rounded-full mr-1" />
                    <span>{offer.badge}</span>
                  </div>
                )}

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{offer.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{offer.description}</p>

                  {/* Pricing */}
                  <div className="flex items-center mb-4">
                    {offer.salePrice > 0 ? (
                      <>
                        <span className="text-2xl font-bold text-primary mr-2">
                          ${offer.salePrice.toFixed(2)}
                        </span>
                        {offer.originalPrice > 0 && (
                          <span className="text-gray-500 line-through">
                            ${offer.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="text-lg font-semibold text-primary">
                        {/* Handle special pricing cases */}
                        {offer.title === 'Weekend Treat' && (
                          <span>Buy 1, Get 2nd 50% Off</span>
                        )}
                        {offer.title === 'Coffee Lover\'s Subscription' && (
                          <span>Save 15%</span>
                        )}
                      </span>
                    )}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => alert(`Claiming offer: ${offer.title}`)}
                    className="w-full btn-primary py-2"
                  >
                    Claim Offer
                  </button>
                </div>
              </div>

              {/* Floating particles effect */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 -z-10">
                  {/* Animated background would go here */}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;