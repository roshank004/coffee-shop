import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-background/90 dark:bg-gray-900/90 backdrop-blur-lg border-t border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 text-center">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <span className="text-2xl font-bold gradient-text">BrewCraft</span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 max-w-md">
              Exceptional coffee, ethically sourced and expertly crafted.
            </p>
            <div className="flex justify-center space-x-4">
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M22 12h-4l-3 9L9 3h-3l6 9" />
                </svg>
              </a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0L4 16.172V14a2 2 0 012-2h6.172a2 2 0 012 2v2.172z" />
                </svg>
              </a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.247 20.248a4.886 4.886 0 00-3.472-.431.495.495 0 00-.548-.016A4.858 4.858 0 0011 20h-2a2 2 0 01-2-2V8a2 2 0 012-2h2.5A4.87 4.87 0 0015 8.5l3 3-2.003-.002a4.866 4.866 0 00-3.86-.124A2.645 2.645 0 019.31 6.637a2.65 2.65 0 011.418-.976l5.046 2.523a2.65 2.65 0 012.165.008z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h3 className="text-lg font-bold mb-2">Quick Links</h3>
            <nav className="space-y-1">
              <a href="#about" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors duration-300">
                About Us
              </a>
              <a href="#menu" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors duration-300">
                Menu
              </a>
              <a href="#experience" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors duration-300">
                Experience
              </a>
              <a href="#gallery" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors duration-300">
                Gallery
              </a>
              <a href="#contact" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors duration-300">
                Contact
              </a>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="space-y-2">
            <h3 className="text-lg font-bold mb-2">Newsletter</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Join our community for exclusive offers and coffee insights.
            </p>
            <form className="flex flex-col sm:flex-row items-center gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-border border border-gray-300 dark:border-gray-600 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button type="submit" className="btn-primary px-4 py-2">
                Subscribe
              </button>
            </form>
          </div>

          {/* Opening Hours */}
          <div className="space-y-2">
            <h3 className="text-lg font-bold mb-2">Opening Hours</h3>
            <div className="space-y-1 text-left">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Monday - Friday:</span>
                <span className="text-gray-600 dark:text-gray-400">7:00 AM - 7:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Saturday - Sunday:</span>
                <span className="text-gray-600 dark:text-gray-400">8:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Holidays:</span>
                <span className="text-gray-600 dark:text-gray-400">8:00 AM - 3:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col items-center sm:flex-row sm:justify-between">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              © 2026 BrewCraft Coffee Co. All rights reserved.
            </span>
            <div className="flex space-x-4 mt-2 sm:mt-0">
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors duration-300">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;