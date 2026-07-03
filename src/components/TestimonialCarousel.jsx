import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TestimonialCarousel = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const currentTestimonial = testimonials[currentIndex];
  const nextIndex = (currentIndex + 1) % testimonials.length;
  const prevIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;

  return (
    <div className="relative">
      {/* Background floating beans */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%20viewBox=%220%200%20100%20100%22><circle cx=%2250%20cy=%2250%20r=%222%20fill=%22%234b2e2a%22/%3E</svg>')_repeat opacity-5" />
      </div>

      {/* Current testimonial */}
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.8 }}
        className="p-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl border border-white/20 shadow-glass"
      >
        <div className="flex items-start space-x-6">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <img
              src={currentTestimonial.avatar}
              alt={`${currentTestimonial.name}'s avatar`}
              className="w-16 h-16 rounded-full border-4 border-primary"
            />
          </div>

          {/* Content */}
          <div>
            <div className="flex items-baseline mb-2">
              <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {currentTestimonial.name}
              </span>
              <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                • {currentTestimonial.location}
              </span>
            </div>

            <div className="flex mb-4">
              {[1, 2, 3, 4, 5].map(star => (
                <span
                  key={star}
                  className={`text-yellow-400 ${star <= currentTestimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                >
                  ★
                </span>
              ))}
            </div>

            <p className="text-gray-700 dark:text-gray-200 leading-relaxed italic">
              "{currentTestimonial.comment}"
            </p>

            <div className="mt-4 text-right text-sm text-gray-500 dark:text-gray-400">
              — {currentTestimonial.date}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Navigation arrows */}
      <button
        onClick={() => setCurrentIndex(prev => (prev - 1 + testimonials.length) % testimonials.length)}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-gray-800/80 backdrop-blur rounded-full p-3 hover:bg-primary/20 transition-colors duration-300 z-10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25L9 12l6.75 6.75" />
        </svg>
      </button>
      <button
        onClick={() => setCurrentIndex((currentIndex + 1) % testimonials.length)}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-gray-800/80 backdrop-blur rounded-full p-3 hover:bg-primary/20 transition-colors duration-300 z-10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 5.25L15 12l-6.75 6.75" />
        </svg>
      </button>

      {/* Progress dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
        {testimonials.map((_, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.8 }}
            onClick={() => setCurrentIndex(index)}
            className={`
              w-3 h-3 rounded-full cursor-pointer transition-transform duration-300
              ${currentIndex === index
                ? 'bg-primary'
                : 'bg-gray-300 dark:bg-gray-600'
              }
            `}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialCarousel;