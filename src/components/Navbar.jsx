import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Zap, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'glass shadow-lg shadow-black/5 dark:shadow-black/20'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center shadow-lg shadow-brand-500/30 group-hover:scale-110 transition-transform duration-200">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg text-gray-900 dark:text-white">
              Event<span className="text-gradient">Hub</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <NavLink to="/" current={location.pathname === '/'}>Home</NavLink>
            <NavLink to="/events" current={location.pathname.startsWith('/event')}>Events</NavLink>
            <a
              href="#about"
              className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-brand-500 dark:hover:text-brand-400 transition-colors duration-200"
            >
              About
            </a>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:scale-105 transition-all duration-200 text-gray-600 dark:text-gray-300 hover:text-brand-500 dark:hover:text-brand-400"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <Link to="/events" className="hidden md:block btn-primary">
              Browse Events
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden w-9 h-9 rounded-xl glass flex items-center justify-center text-gray-600 dark:text-gray-300"
              onClick={() => setMenuOpen(v => !v)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass border-t border-white/20 dark:border-white/10 px-4 py-4 space-y-3 animate-fade-in">
          <Link to="/" className="block text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-brand-500 py-2">Home</Link>
          <Link to="/events" className="block text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-brand-500 py-2">Events</Link>
          <Link to="/events" className="block btn-primary text-center mt-2">Browse Events</Link>
        </div>
      )}
    </nav>
  );
}

function NavLink({ to, current, children }) {
  return (
    <Link
      to={to}
      className={`text-sm font-medium transition-colors duration-200 relative ${
        current
          ? 'text-brand-500'
          : 'text-gray-600 dark:text-gray-400 hover:text-brand-500 dark:hover:text-brand-400'
      }`}
    >
      {children}
      {current && (
        <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-500 to-accent-500 rounded-full" />
      )}
    </Link>
  );
}
