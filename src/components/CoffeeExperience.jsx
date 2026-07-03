import { Canvas } from '@react-three/fiber';
import { CoffeeExperienceScene } from './CoffeeExperienceScene';

const CoffeeExperience = () => {
  return (
    <section id="experience" className="relative py-20 bg-background overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 opacity-50" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">The Coffee Experience</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Immerse yourself in the art and science of coffee making, from bean to cup.
          </p>
        </div>

        {/* 3D Coffee Experience */}
        <div className="relative h-[600px]">
          <Canvas
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
            camera={{ position: [0, 2, 5], fov: 45 }}
          >
            <ambientLight intensity={0.6} />
            <directionalLight position={[5, 10, 8]} intensity={0.8} castShadow />
            <ambientLight intensity={0.2} />
            <spotLight position={[0, 10, 5]} angle={0.3} penumbra={1} intensity={2} castShadow />
            <CoffeeExperienceScene />
          </Canvas>
        </div>

        {/* Description */}
        <div className="mt-20 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">From Seed to Cup</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Every cup tells a story - from the careful cultivation of coffee cherries
                in high-altitude farms, through the precise art of roasting, to the final
                extraction that brings out the bean's true character.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Craftsmanship in Every Detail</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Our baristas are trained artisans who understand that temperature,
                timing, and technique are as important as the quality of the beans
                themselves. Each brew is a moment of mindfulness and precision.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoffeeExperience;