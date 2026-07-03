import { motion } from 'framer-motion';

const Lightbox = ({ image, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg p-6"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 rounded-full hover:bg-primary/20 transition-colors duration-300 z-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image */}
        <div className="relative aspect-w-16 aspect-h-9 mb-6">
          <img
            src={image.image}
            alt={image.title}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Content */}
        <div className="text-center">
          <h3 className="text-xl font-bold mb-4">{image.title}</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">{image.description}</p>
          <div className="flex flex-col sm:flex-row sm:justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => window.open(image.image, '_blank')}
              className="btn-primary flex-1 px-6 py-2"
            >
              View Full Size
            </button>
            <button
              onClick={onClose}
              className="btn-secondary flex-1 px-6 py-2"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Lightbox;