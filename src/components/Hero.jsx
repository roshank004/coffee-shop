import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, ContactShadows } from '@react-three/drei';
import CoffeeCup from './CoffeeCup';

const Hero = () => {
  return (
    <section className="relative h-[100vh] w-full overflow-hidden">
      {/* Background particles */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[rgba(0,0,0,0.3)]" />
        <div className="absolute inset-0 -z-10">
          {/* Coffee bean particles would go here */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%20width=%2240%20height=%2240%20viewBox=%220%200%2040%2040%22><rect width=%2240%20height=%2240%20fill=%22%234b2e2a%22 /><path d=%22M10 10h20v20H10z%22 fill=%22%23fff%22 opacity=%220.05%22/%3E</svg>')_repeat opacity-20 animate-[moveBackground_30s_linear_infinite]" />
        </div>
      </div>

      {/* Content */}
      <div className="relative flex flex-col items-center justify-center h-full text-center px-4 pt-20 sm:pt-24">
        <motion.h1
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-5xl font-bold text-center mb-8 bg-gradient-to-r from-coffee-brown to-gold bg-clip-text text-transparent"
        >
          Crafted With Passion, Brewed To Perfection.
        </motion.h1>

        <motion.p
          whileHover={{ y: -2 }}
          whileTap={{ y: 0 }}
          className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mb-12"
        >
          Experience the artistry of specialty coffee, where every bean tells a story and every cup is a masterpiece.
        </motion.p>

        <div className="flex space-x-6">
          <a href="#menu" className="btn-primary hover:scale-105 transition-transform duration-300">
            Order Now
          </a>
          <a href="#menu" className="btn-secondary hover:scale-105 transition-transform duration-300">
            Explore Menu
          </a>
        </div>

        {/* Scroll down indicator */}
        <motion.div
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 1 }}
          className="absolute bottom-10 flex items-center space-x-2"
        >
          <span className="text-gray-500 dark:text-gray-400">Scroll Down</span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 animate-bounce">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-6.75a2.25 2.25 0 00-2.25-2.25h-6.3a2.25 2.25 0 00-2.25 2.25v6.75M21 12a9 9 0 11-18 0 9 9 0 0018 0z" />
          </svg>
        </motion.div>
      </div>

      {/* 3D Coffee Cup */}
      <div className="absolute inset-0 pointer-events-none">
        <Canvas
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
          camera={{ position: [0, 1.2, 2.5], fov: 45 }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 10, 7]} intensity={0.9} />
          <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.8}>
            <CoffeeCup />
          </Float>
          <ContactShadows position={[0, -0.7, 0]} opacity={0.5} scale={4} blur={2} far={1.5} />
        </Canvas>
      </div>
    </section>
  );
};

export default Hero;