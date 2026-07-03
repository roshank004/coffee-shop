import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-50/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200/20 dark:border-gray-800/20 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold gradient-text hover:scale-105 transition-transform duration-300">
                BrewCraft
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <nav className="flex space-x-8">
              <a href="#about" className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors duration-300">
                About
              </a>
              <a href="#featured" className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors duration-300">
                Menu
              </a>
              <a href="#experience" className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors duration-300">
                Experience
              </a>
              <a href="#gallery" className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors duration-300">
                Gallery
              </a>
              <a href="#contact" className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors duration-300">
                Contact
              </a>
            </nav>
          </div>

          {/* Theme & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <button id="mobile-menu-button" className="md:hidden p-2 rounded-full hover:bg-primary/10">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5m3.75 0H3.75m11.25 6h10.5m-10.5 0H3.75m11.25 6h10.5m-10.5 0H3.75" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;