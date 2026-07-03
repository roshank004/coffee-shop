import { useEffect, useState } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';

const ThemeToggle = ({ theme, onClick }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // If theme prop is provided, sync with it
    if (theme !== undefined) {
      setIsDark(theme === 'dark');
      return;
    }

    // Otherwise, check document.documentElement classList
    const checkDark = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    checkDark();

    // Create a MutationObserver to listen to class changes
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => observer.disconnect();
  }, [theme]);

  const handleToggle = () => {
    if (onClick) {
      onClick();
    } else {
      // Fallback toggle directly on documentElement if no onClick provided
      if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
      } else {
        document.documentElement.classList.add('dark');
      }
    }
  };

  return (
    <button
      onClick={handleToggle}
      aria-label="Toggle theme"
      className="p-2 rounded-full hover:bg-primary/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
    >
      {isDark ? (
        <FaSun className="text-yellow-400 w-5 h-5" />
      ) : (
        <FaMoon className="text-gray-600 w-5 h-5" />
      )}
    </button>
  );
};

export default ThemeToggle;