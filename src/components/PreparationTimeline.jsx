import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';

const timelineSteps = [
  {
    id: 1,
    title: 'Bean Selection',
    description: 'We source only the highest quality Arabica beans from sustainable farms worldwide.',
    icon: '☕',
    color: '#4b2e2a'
  },
  {
    id: 2,
    title: 'Roasting',
    description: 'Small-batch roasting brings out the unique flavor characteristics of each origin.',
    icon: '🔥',
    color: '#8b4513'
  },
  {
    id: 3,
    title: 'Grinding',
    description: 'Precision grinding ensures optimal extraction for each brewing method.',
    icon: '⚙️',
    color: '#654321'
  },
  {
    id: 4,
    title: 'Brewing',
    description: 'Expert baristas use precise techniques to bring out the best in each bean.',
    icon: '💧',
    color: '#3e2723'
  },
  {
    id: 5,
    title: 'Serving',
    description: 'Each cup is presented with care, ready to be enjoyed and appreciated.',
    icon: '👌',
    color: '#d4af37'
  }
];

const PreparationTimeline = () => {
  const containerRef = useRef(null);

  // Track scroll position of the timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"]
  });

  // Smooth scroll spring for line growth
  const scaleY = useSpring(scrollYProgress, { damping: 20, stiffness: 150 });

  return (
    <section id="timeline" ref={containerRef} className="relative py-20 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">From Bean to Cup</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Discover the meticulous process that transforms exceptional beans into extraordinary coffee.
          </p>
        </div>

        <div className="relative">
          {/* Static background track */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/10 -translate-x-1/2" />

          {/* Active scroll-growing line */}
          <motion.div
            style={{ scaleY, transformOrigin: 'top' }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary -translate-x-1/2 z-0"
          />

          {/* Timeline points */}
          {timelineSteps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: "spring", damping: 25, stiffness: 120, delay: 0.05 }}
              className={`relative flex flex-col md:flex-row items-start md:items-center mb-16 last:mb-0 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline point (icon) */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-10">
                <motion.div 
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ type: "spring", damping: 10, stiffness: 100 }}
                  className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white dark:border-gray-800 cursor-pointer"
                >
                  <span className="text-sm">{step.icon}</span>
                </motion.div>
              </div>

              {/* Timeline content spacing */}
              <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl border border-white/20 shadow-glass hover:shadow-xl transition-all duration-300"
                >
                  <h3 className="text-xl font-bold text-primary mb-2">{step.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
                </motion.div>
              </div>

              {/* Empty placeholder for alignment on the other side */}
              <div className="hidden md:block w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PreparationTimeline;