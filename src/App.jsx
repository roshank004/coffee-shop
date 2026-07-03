import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { ThemeProvider } from '@emotion/react';
import { lightTheme, darkTheme } from './theme';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedCoffee from './components/FeaturedCoffee';
import CoffeeExperience from './components/CoffeeExperience';
import PreparationTimeline from './components/PreparationTimeline';
import Menu from './components/Menu';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Statistics from './components/Statistics';
import SpecialOffers from './components/SpecialOffers';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';

function App() {
  const [theme, setTheme] = useState('light');
  const [showNav, setShowNav] = useState(false);

  // Toggle mobile menu
  const toggleNav = () => setShowNav(!showNav);

  // Close mobile menu when clicking a link
  const closeNav = () => setShowNav(false);

  // Toggle theme
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  // Toggle theme class on document element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Custom spring cursor coordinates
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 300, mass: 0.6 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const [cursorHovered, setCursorHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX - (cursorHovered ? 16 : 8));
      mouseY.set(e.clientY - (cursorHovered ? 16 : 8));
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.group') ||
        (target.classList && target.classList.contains('cursor-pointer'))
      ) {
        setCursorHovered(true);
      } else {
        setCursorHovered(false);
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorHovered, mouseX, mouseY]);

  // Page transition animation
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.5 } }
  };

  return (
    <ThemeProvider theme={theme === 'light' ? lightTheme : darkTheme}>
      <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
        {/* Premium Animated Spring Cursor */}
        <motion.div
          style={{
            x: cursorX,
            y: cursorY,
          }}
          animate={{
            width: cursorHovered ? 32 : 16,
            height: cursorHovered ? 32 : 16,
            backgroundColor: cursorHovered ? 'rgba(212, 175, 55, 0.4)' : 'rgba(75, 46, 42, 0.8)',
            border: cursorHovered ? '2px solid rgba(212, 175, 55, 0.8)' : '2px solid rgba(245, 240, 230, 0.5)',
          }}
          transition={{ type: 'tween', ease: 'backOut', duration: 0.2 }}
          className="pointer-events-none fixed top-0 left-0 z-50 rounded-full mix-blend-difference hidden md:block"
        />

        <Router>
          <div className="flex flex-col min-h-screen">
            {/* Header */}
            <header className="bg-transparent/80 backdrop-blur-sm relative z-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                  <div className="flex-shrink-0">
                    <a href="/" className="flex items-center space-x-2">
                      <span className="text-2xl font-bold gradient-text">BrewCraft</span>
                    </a>
                  </div>

                  <nav className="hidden md:flex space-x-8">
                    <a href="#about" onClick={closeNav} className="hover:text-primary transition-colors">About</a>
                    <a href="#menu" onClick={closeNav} className="hover:text-primary transition-colors">Menu</a>
                    <a href="#experience" onClick={closeNav} className="hover:text-primary transition-colors">Experience</a>
                    <a href="#gallery" onClick={closeNav} className="hover:text-primary transition-colors">Gallery</a>
                    <a href="#contact" onClick={closeNav} className="hover:text-primary transition-colors">Contact</a>
                  </nav>

                  <div className="flex items-center space-x-4">
                    <ThemeToggle theme={theme} onClick={toggleTheme} />
                    <button onClick={toggleNav} className="md:hidden p-2 rounded-full hover:bg-primary/10">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5m3.75 0H3.75m11.25 6h10.5m-10.5 0H3.75m11.25 6h10.5m-10.5 0H3.75" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Mobile menu */}
                <AnimatePresence>
                  {showNav && (
                    <motion.nav
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="md:hidden mt-6 space-y-4"
                    >
                      <a href="#about" onClick={closeNav} className="block px-4 py-2 rounded-lg hover:bg-primary/10 transition-colors">About</a>
                      <a href="#menu" onClick={closeNav} className="block px-4 py-2 rounded-lg hover:bg-primary/10 transition-colors">Menu</a>
                      <a href="#experience" onClick={closeNav} className="block px-4 py-2 rounded-lg hover:bg-primary/10 transition-colors">Experience</a>
                      <a href="#gallery" onClick={closeNav} className="block px-4 py-2 rounded-lg hover:bg-primary/10 transition-colors">Gallery</a>
                      <a href="#contact" onClick={closeNav} className="block px-4 py-2 rounded-lg hover:bg-primary/10 transition-colors">Contact</a>
                    </motion.nav>
                  )}
                </AnimatePresence>
              </div>
            </header>

            {/* Main content */}
            <main className="flex-grow">
              <AnimatePresence>
                <Routes>
                  <Route path="/" element={<Home />} />
                  {/* Other routes would go here */}
                </Routes>
              </AnimatePresence>
            </main>

            {/* Footer */}
            <Footer />
          </div>
        </Router>
      </div>
    </ThemeProvider>
  );
}

// Home page component
function Home() {
  return (
    <>
      <Hero />
      <About id="about" />
      <FeaturedCoffee id="featured" />
      <CoffeeExperience id="experience" />
      <PreparationTimeline id="timeline" />
      <Menu id="menu" />
      <Testimonials id="testimonials" />
      <Gallery id="gallery" />
      <Statistics id="stats" />
      <SpecialOffers id="offers" />
    </>
  );
}

export default App;