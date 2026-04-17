import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Linkedin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import BrandLogo from './BrandLogo';

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Internship', path: '/internship' },
    { name: 'Success Stories', path: '/success-stories' },
    { name: 'Partners', path: '/partners' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <nav className="bg-white/95 backdrop-blur-md fixed w-full z-50 shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center gap-2">
          <Link
            to="/"
            className="flex items-center min-w-0 max-w-[calc(100%-3rem)] sm:max-w-none group"
            onClick={() => setIsMenuOpen(false)}
          >
            <BrandLogo variant="dark" compact className="group-hover:opacity-90 transition-opacity" />
          </Link>

          <div className="hidden md:flex items-center gap-6 lg:gap-8 flex-shrink-0">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold transition-colors duration-300 whitespace-nowrap ${
                  location.pathname === link.path ? 'text-[#0055A4]' : 'text-[#4F5468] hover:text-[#0055A4]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/register"
              className="px-5 py-2.5 bg-[#0055A4] text-white rounded-full font-bold text-sm shadow-lg hover:bg-[#004482] transition-all transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              Register
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden text-[#4F5468] flex-shrink-0 p-1"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium text-[#4F5468] hover:text-[#0055A4] py-1"
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium text-[#4F5468] hover:text-[#0055A4] py-1"
                >
                  Contact
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full text-center py-3 bg-[#0055A4] text-white rounded-lg font-bold mt-2"
                >
                  Register now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow pt-[4.25rem] sm:pt-20">{children}</main>

      <footer className="bg-[#002244] text-white pt-16 md:pt-20 pb-10">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16">
            <div className="min-w-0">
              <div className="mb-6">
                <BrandLogo variant="light" />
              </div>
              <p className="text-gray-400 leading-relaxed mb-8 text-sm md:text-base">
                Empowering the next generation of AI innovators through hands-on experience and cutting-edge technology solutions.
              </p>
              <a
                href="https://www.linkedin.com/company/ai-futuress"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-10 h-10 rounded-full bg-white/10 items-center justify-center hover:bg-[#0055A4] transition-colors"
                aria-label="AI FUTURESS on LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Quick links</h4>
              <ul className="space-y-3 md:space-y-4 text-gray-400">
                <li>
                  <Link to="/about" className="hover:text-[#84CFEB] transition-colors">
                    About us
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#84CFEB] transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/internship" className="hover:text-[#84CFEB] transition-colors">
                    Internship
                  </Link>
                </li>
                <li>
                  <Link to="/careers" className="hover:text-[#84CFEB] transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#84CFEB] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Services</h4>
              <ul className="space-y-3 md:space-y-4 text-gray-400">
                <li>AI RAG applications</li>
                <li>AI agents & chatbots</li>
                <li>Full stack development</li>
                <li>Cloud solutions</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Contact</h4>
              <ul className="space-y-3 md:space-y-4 text-gray-400 text-sm md:text-base">
                <li className="flex flex-col gap-1">
                  <span className="opacity-70">Email</span>
                  <a href="mailto:ceo.siddhant@aifuturess.com" className="hover:text-[#84CFEB] transition-colors break-all">
                    ceo.siddhant@aifuturess.com
                  </a>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="opacity-70">Phone</span>
                  <a href="tel:+918446496998" className="hover:text-[#84CFEB] transition-colors">
                    +91 8446496998
                  </a>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="opacity-70">LinkedIn</span>
                  <a
                    href="https://www.linkedin.com/company/ai-futuress"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#84CFEB] transition-colors break-all"
                  >
                    linkedin.com/company/ai-futuress
                  </a>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="opacity-70">Address</span>
                  <span className="leading-relaxed">
                    301, Rd Number 7, near Vydehi Hospital, Whitefield, Bengaluru, Karnataka 560066
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm gap-4">
            <p className="text-center md:text-left">&copy; {new Date().getFullYear()} AI FUTURESS. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-white">
                Privacy policy
              </Link>
              <Link to="/terms" className="hover:text-white">
                Terms of service
              </Link>
              <Link to="/admin" className="hover:text-white opacity-60 text-xs">
                Admin
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <motion.a
        href="https://wa.me/918446496998"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-4 sm:bottom-8 sm:right-8 z-50 bg-[#25D366] text-white p-3 sm:p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-[#128C7E] transition-colors duration-300"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} className="sm:w-8 sm:h-8" />
      </motion.a>
    </div>
  );
};

export default Layout;
