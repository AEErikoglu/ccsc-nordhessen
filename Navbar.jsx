const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const LOGO_URL = '/f6e5c92f4_logocannas.jpeg';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Start', path: '/' },
  { label: 'Neuigkeiten', path: '/neuigkeiten' },
  { label: 'Galerie', path: '/galerie' },
  { label: 'Über uns', path: '/#about' },
  { label: 'FAQ', path: '/#faq' },
  { label: 'Kontakt', path: '/#contact' },
  { label: 'Mitglied werden', path: '/mitglied-werden' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path) => {
    setIsOpen(false);
    if (path.includes('#')) {
      const sectionId = path.split('#')[1];
      if (location.pathname === '/') {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        // Store target section, navigate home, then scroll
        sessionStorage.setItem('scrollTo', sectionId);
        navigate('/');
      }
    } else {
      navigate(path);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-background/95 backdrop-blur-lg border-b border-border shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={LOGO_URL}
              alt="CSC Nordhessen Logo"
              className="w-11 h-11 rounded-full object-cover ring-1 ring-primary/20 shadow-md shadow-primary/10 transition-all duration-300 group-hover:scale-105 group-hover:ring-primary/40 group-hover:shadow-lg group-hover:shadow-primary/20"
            />
            <div>
              <span className="block text-lg font-bold text-foreground" style={{ fontFamily: "'Inter', sans-serif", letterSpacing: '-0.02em' }}>
                CSC Nordhessen e.V.
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavClick(link.path)}
                className={`px-4 py-2 text-sm font-body font-medium transition-colors rounded-lg ${
                  link.label === 'Mitglied werden'
                    ? 'ml-2 bg-primary hover:bg-primary/90 text-primary-foreground px-5 rounded-xl'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile: hamburger only */}
          <div className="md:hidden flex items-center gap-2">
            <button
              className="p-2 text-foreground"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/98 backdrop-blur-lg border-b border-border overflow-hidden"
          >
            <div className="px-4 py-6 space-y-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className={`block w-full text-left px-4 py-3 text-base font-body rounded-lg transition-colors ${
                    link.label === 'Mitglied werden'
                      ? 'mt-2 bg-primary text-primary-foreground font-semibold'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
