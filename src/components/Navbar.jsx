import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiShoppingCart, FiUser, FiMusic, FiSun, FiMoon } from 'react-icons/fi';
import { useCartStore } from '../store/useCartStore';
import logo from '../assets/logo.webp';
import { useThemeStore } from '../store/useThemeStore';

const Navbar = () => {
  const { theme, toggleTheme } = useThemeStore();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const getCartCount = useCartStore((state) => state.getCartCount);
  const toggleCart = useCartStore((state) => state.toggleCart);

  const cartCount = getCartCount();
  const isAdmin = location.pathname.startsWith('/admin');

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Music', path: '/music' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'News', path: '/news' },
    { name: 'Merchandise', path: '/merch' },
    { name: 'Donate', path: '/donate' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="sticky top-0 z-40 w-full glass-navbar transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Branding */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img src={logo} alt="MCC Logo" className="w-12 h-12 rounded-full object-cover" />
            <div>
              <span className="font-sans font-extrabold text-xl tracking-wider text-white group-hover:text-primary transition-colors duration-200">
                MCC
              </span>
              <p className="text-[10px] text-secondary tracking-widest uppercase font-semibold -mt-1 hidden sm:block">
                Midlands Catholic Chorale
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-primary bg-white/5 border-b-2 border-primary'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Action Icons */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Cart Trigger */}
            <button
              onClick={() => toggleCart(true)}
              className="relative p-2 text-slate-300 hover:text-white transition-colors duration-200"
              aria-label="Shopping Cart"
            >
              <FiShoppingCart className="text-xl" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-navy-900">
                  {cartCount}
                </span>
              )}
            </button>
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-300 hover:text-white transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <FiSun className="text-xl" /> : <FiMoon className="text-xl" />}
            </button>

            {/* Admin CTA Link */}
            <Link
              to="/admin"
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                isAdmin
                  ? 'bg-secondary text-navy-900 font-bold'
                  : 'bg-navy-800 border border-slate-700 text-slate-200 hover:border-primary hover:text-primary'
              }`}
            >
              <FiUser />
              <span>{isAdmin ? 'Dashboard' : 'Portal'}</span>
            </Link>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex lg:hidden items-center space-x-3">
            {/* Cart Icon Mobile */}
            <button
              onClick={() => toggleCart(true)}
              className="relative p-2 text-slate-300 hover:text-white"
            >
              <FiShoppingCart className="text-xl" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-navy-900">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Menu Trigger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-300 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
            </button>
            {/* Theme Toggle (mobile) */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-slate-300 hover:text-white"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <FiSun className="text-xl" /> : <FiMoon className="text-xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full glass-panel-light border-b border-white/10 z-30 transition-all duration-300">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg text-base font-semibold transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-primary bg-primary/10 border-l-4 border-primary'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between px-4">
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center space-x-2 text-sm text-secondary font-bold hover:text-primary transition-colors"
              >
                <FiUser />
                <span>Admin CMS Dashboard</span>
              </Link>
              {/* Theme toggle (mobile) */}
              <button
                onClick={toggleTheme}
                className="flex items-center space-x-2 text-sm text-secondary font-bold hover:text-primary transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <FiSun className="text-lg" /> : <FiMoon className="text-lg" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
