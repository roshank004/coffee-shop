import { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

const CoffeeCard = ({ coffee }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const cardRef = useRef(null);

  // Mouse coordinates relative to card center (-0.5 to 0.5)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for 3D rotation
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { damping: 20, stiffness: 200 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { damping: 20, stiffness: 200 });

  // Parallax translation for card highlight
  const glowX = useTransform(x, [-0.5, 0.5], [-100, 100]);
  const glowY = useTransform(y, [-0.5, 0.5], [-100, 100]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="perspective-1000">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: 1.025 }}
        whileTap={{ scale: 0.98 }}
        className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl overflow-hidden border border-white/20 shadow-glass hover:shadow-2xl transition-all duration-300 group cursor-pointer"
      >
        {/* Specular Glow Reflection Overlay */}
        <motion.div
          style={{
            x: glowX,
            y: glowY,
            background: "radial-gradient(circle 120px at center, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 80%)",
            transform: "translateZ(20px)",
          }}
          className="absolute -inset-10 pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Card content with 3D Depth */}
        <div className="p-6" style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}>
          {/* Favorite button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
            style={{ transform: "translateZ(40px)" }}
            className="absolute top-3 right-3 p-2 rounded-full hover:bg-primary/20 transition-colors duration-300 z-20"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill={isFavorite ? '#ef4444' : 'none'} viewBox="0 0 24 24" strokeWidth={1.5} stroke={isFavorite ? '#ef4444' : 'currentColor'} className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.312-2.733-2.59 0-4.688 2.015-4.688 4.5 0 1.337.568 2.436 1.437 3.222a45.043 45.043 0 002.582 4.143M12 15l3-3m0 0-3-3m3 3H9" />
            </svg>
          </button>

          {/* Image placeholder */}
          <div style={{ transform: "translateZ(20px)" }} className="aspect-w-4 aspect-h-3 mb-4 rounded-lg overflow-hidden relative">
            <img
              src={coffee.image}
              alt={coffee.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Text Content */}
          <div className="space-y-4" style={{ transform: "translateZ(25px)" }}>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{coffee.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{coffee.origin} • {coffee.roast} Roast</p>
            <p className="text-gray-600 dark:text-gray-300">{coffee.description}</p>

            {/* Flavor notes */}
            <div className="flex flex-wrap gap-2 mb-4">
              {coffee.notes.map(note => (
                <span key={note} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                  {note}
                </span>
              ))}
            </div>

            {/* Price and button */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
              <span className="text-lg font-bold text-primary">${coffee.price.toFixed(2)}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  alert(`Added ${coffee.name} to cart!`);
                }}
                className="btn-primary"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Hover background glow effect */}
        <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none" />
      </motion.div>
    </div>
  );
};

export default CoffeeCard;