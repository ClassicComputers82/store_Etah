import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Showroom', path: '/' },
    { name: 'Inventory', path: '/inventory' },
    { name: 'Services', path: '/services' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Admin Portal', path: '/admin' }
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav className="w-full absolute top-0 z-50 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 cursor-pointer relative z-50" onClick={handleLinkClick}>
            <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-white"></div>
            </div>
            <span className="text-white font-medium text-lg tracking-wide">Classic Computers</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-1 border border-gray-700 rounded-full px-2 py-1.5 bg-black/20 backdrop-blur-md">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-2 text-sm rounded-full transition-colors duration-200 ${
                  location.pathname === link.path
                    ? 'text-white bg-white/15'
                    : 'text-white/80 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="flex items-center gap-2 px-4 py-2 text-sm text-white/80 hover:text-white transition-colors duration-200 group">
              Partner Login
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>

          {/* Mobile Menu Icon */}
          <div className="lg:hidden relative z-50">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2.5 focus:outline-none bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/10 transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col justify-center px-6 lg:hidden"
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#64CEFB]/10 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="flex flex-col space-y-6 max-w-md mx-auto w-full">
              <span className="text-xs tracking-[0.3em] text-[#64CEFB] uppercase font-semibold mb-2">
                // NAVIGATION TERMINAL
              </span>
              
              <div className="flex flex-col space-y-2">
                {links.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 + 0.1 }}
                  >
                    <Link
                      to={link.path}
                      onClick={handleLinkClick}
                      className={`block py-3 text-3xl font-medium tracking-tight transition-colors ${
                        location.pathname === link.path ? 'text-[#64CEFB]' : 'text-white hover:text-[#64CEFB]'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: links.length * 0.05 + 0.1 }}
                className="pt-6 border-t border-white/10"
              >
                <Link
                  to="/contact"
                  onClick={handleLinkClick}
                  className="w-full bg-[#64CEFB] hover:bg-white text-black font-semibold rounded-xl py-4 transition-colors flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(100,206,251,0.2)]"
                >
                  PARTNER LOGIN
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
