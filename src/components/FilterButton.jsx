import { motion } from 'framer-motion';

const FilterButton = ({ active, onClick, label }) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        px-4 py-2 rounded-full font-medium transition-all duration-300
        ${active
          ? 'bg-primary text-white shadow-lg'
          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
        }
      `}
    >
      {label}
    </motion.button>
  );
};

export default FilterButton;