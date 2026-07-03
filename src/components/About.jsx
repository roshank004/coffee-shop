import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { CoffeeMachine } from './CoffeeMachine';

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-center text-2xl lg:text-3xl">
              Our Story
            </h2>

            <motion.p
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-gray-600 dark:text-gray-300 leading-relaxed"
            >
              Founded in 2005, BrewCraft began as a passion project between two college friends who shared a love for exceptional coffee. What started in a small garage roaster has grown into a beloved community destination, yet we remain true to our roots - sourcing only the finest ethically-grown beans and roasting them in small batches to perfection.
            </motion.p>

            <motion.p
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-gray-600 dark:text-gray-300 leading-relaxed"
            >
              Our master roasters travel the world to build direct relationships with coffee farmers, ensuring fair wages and sustainable practices. Each batch is carefully monitored and adjusted to bring out the unique flavor notes of its origin - from the bright citrus notes of Ethiopian Yirgacheffe to the rich chocolate undertones of Colombian Supremo.
            </motion.p>

            <motion.div
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex items-center space-x-4"
            >
              <span className="w-3 h-3 bg-primary rounded-full" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                Ethically Sourced • Small Batch Roasted • Community Focused
              </span>
            </motion.div>
          </motion.div>

          {/* Right side: 3D Coffee Machine */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="w-full h-[400px]">
              <Canvas style={{ height: '100%', width: '100%' }} camera={{ position: [0, 1.1, 2.0], fov: 45 }}>
                <ambientLight intensity={0.6} />
                <directionalLight position={[5, 10, 7]} intensity={0.9} />
                <CoffeeMachine />
                <OrbitControls enableZoom={false} />
              </Canvas>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;