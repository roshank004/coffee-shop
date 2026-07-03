import { motion } from 'framer-motion';
import TestimonialCarousel from './TestimonialCarousel';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    location: 'Portland, OR',
    rating: 5,
    comment: 'The Ethiopian Yirgacheffe is absolutely transformative - bright, floral, and perfectly balanced. This is coffee as it was meant to be experienced.',
    avatar: '/images/avatar1.jpg',
    date: 'March 2023'
  },
  {
    id: 2,
    name: 'Marcus Rodriguez',
    location: 'Austin, TX',
    rating: 5,
    comment: 'As a coffee professional, I\'ve tasted beans from around the world. BrewCraft consistently delivers exceptional quality and flavor diversity.',
    avatar: '/images/avatar2.jpg',
    date: 'January 2023'
  },
  {
    id: 3,
    name: 'Elena Volkova',
    location: 'Seattle, WA',
    rating: 4,
    comment: 'Their cold brew is incredibly smooth and refreshing - perfect for hot summer days. The nitro version is like drinking velvet.',
    avatar: '/images/avatar3.jpg',
    date: 'February 2023'
  },
  {
    id: 4,
    name: 'James Wilson',
    location: 'Chicago, IL',
    rating: 5,
    comment: 'The attention to detail in every aspect - from sourcing to preparation - makes this my go-to coffee destination.',
    avatar: '/images/avatar4.jpg',
    date: 'April 2023'
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Hear from coffee lovers who have experienced the BrewCraft difference.
          </p>
        </div>

        <div className="relative">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;