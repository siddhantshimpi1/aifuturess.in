import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronRight,
  Twitter,
  Linkedin,
  Facebook,
  Instagram,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Internship", path: "/internship" },
    { name: "Success Stories", path: "/success-stories" },
    { name: "Partners", path: "/partners" },
  ];

  const variants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="bg-white/90 backdrop-blur-md fixed w-full z-50 shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            to="/"
            className="text-2xl font-black text-[#0055A4] flex items-center gap-3 group"
          >
            <div className="relative w-12 h-12 flex items-center justify-center">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-tr from-[#0055A4] to-[#84CFEB] rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity"
              />
              <div className="relative w-10 h-10 bg-[#0055A4] rounded-xl flex items-center justify-center text-white shadow-xl shadow-blue-500/30 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-[#002244] to-[#0055A4]">
                AI FUTURESS
              </span>
              <span className="text-[10px] font-bold text-[#84CFEB] tracking-[0.2em] uppercase">
                Intelligence Redefined
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold transition-colors duration-300 ${
                  location.pathname === link.path
                    ? "text-[#0055A4]"
                    : "text-[#4F5468] hover:text-[#0055A4]"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/register"
              className="px-6 py-2.5 bg-[#0055A4] text-white rounded-full font-bold text-sm shadow-lg hover:bg-[#004482] transition-all transform hover:-translate-y-0.5"
            >
              Register Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#4F5468]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium text-[#4F5468] hover:text-[#0055A4]"
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full text-center py-3 bg-[#0055A4] text-white rounded-lg font-bold"
                >
                  Register Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">{children}</main>

      {/* Footer */}
      <footer className="bg-[#002244] text-white pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="text-3xl font-black mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-[#84CFEB] rounded-xl flex items-center justify-center text-[#002244] shadow-lg shadow-blue-400/20">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                AI FUTURESS
              </div>
              <p className="text-gray-400 leading-relaxed mb-8">
                Empowering the next generation of AI innovators through hands-on
                experience and cutting-edge technology solutions.
              </p>
              <div className="flex gap-4">
                {[Twitter, Linkedin, Facebook, Instagram].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#0055A4] transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                <li>
                  <Link
                    to="/about"
                    className="hover:text-[#84CFEB] transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    className="hover:text-[#84CFEB] transition-colors"
                  >
                    Our Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/internship"
                    className="hover:text-[#84CFEB] transition-colors"
                  >
                    Internship Program
                  </Link>
                </li>
                <li>
                  <Link
                    to="/careers"
                    className="hover:text-[#84CFEB] transition-colors"
                  >
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Services</h4>
              <ul className="space-y-4 text-gray-400">
                <li>AI RAG Applications</li>
                <li>AI Agents & Chatbots</li>
                <li>Full Stack Development</li>
                <li>Cloud Solutions</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Contact</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start gap-3">
                  <span className="opacity-70">Email:</span>
                  <a
                    href="mailto:ceo.siddhant@aifuturess.com"
                    className="hover:text-[#84CFEB] transition-colors"
                  >
                    ceo.siddhant@aifuturess.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="opacity-70">Phone:</span>
                  <a href="tel:+918446496998" className="hover:text-[#84CFEB] transition-colors">
                    +91 8446496998
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="opacity-70">Address:</span>
                  <span className="leading-relaxed">
                    301, Near tech park near, Rd Number 7, near Vydehi Hospital, Whitefield, Bengaluru, 560066
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <p>&copy; 2026 AI FUTURESS. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link to="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/918446496998"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-[#128C7E] transition-colors duration-300"
      >
        <MessageCircle size={32} />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-white"></span>
        </span>
      </motion.a>
    </div>
  );
};

export default Layout;
