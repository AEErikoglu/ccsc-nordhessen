const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import AgeVerification from './AgeVerification';

const IMAGES = [
  {
    src: '/IMG_0809.jpeg',
    alt: 'Makroaufnahme einer kristallinen Struktur',
  },
  {
    src: '/IMG_0795.jpeg',
    alt: 'Makroaufnahme violetter Trichome',
  },
  {
    src: '/WhatsApp Image 2026-06-09 at 09.47.54.jpeg',
    alt: 'Blüte mit violetten und grünen Farbtönen',
  },
];

export default function Galerie() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [selectedIndex, setSelectedIndex] = useState(null);

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((i) => (i - 1 + IMAGES.length) % IMAGES.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((i) => (i + 1) % IMAGES.length);
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (selectedIndex === null) return;
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((i) => (i - 1 + IMAGES.length) % IMAGES.length);
      }
      if (e.key === 'ArrowRight') {
        setSelectedIndex((i) => (i + 1) % IMAGES.length);
      }
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  return (
    <div className="min-h-screen bg-background">
      <AgeVerification />
      <Navbar />

      <div className="pt-28 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-14"
          >
            <span className="text-primary font-body text-sm font-semibold tracking-widest uppercase">
              Galerie
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-4 mb-4">
              Unsere Bilder
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-xl mx-auto">
              Einblicke aus dem Vereinsleben des CSC Nordhessen e.V.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {IMAGES.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl overflow-hidden border border-border shadow-lg cursor-pointer group"
                onClick={() => setSelectedIndex(i)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </div>

          <AnimatePresence>
            {selectedIndex !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
                onClick={() => setSelectedIndex(null)}
              >
                <button
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
                  onClick={() => setSelectedIndex(null)}
                >
                  <X className="w-5 h-5 text-white" />
                </button>

                <button
                  className="absolute left-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
                  onClick={handlePrev}
                >
                  <ChevronLeft className="w-7 h-7 text-white" />
                </button>

                <motion.img
                  key={selectedIndex}
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.92, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  src={IMAGES[selectedIndex].src}
                  alt={IMAGES[selectedIndex].alt}
                  className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl object-contain"
                  onClick={(e) => e.stopPropagation()}
                />

                <button
                  className="absolute right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
                  onClick={handleNext}
                >
                  <ChevronRight className="w-7 h-7 text-white" />
                </button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm font-body">
                  {selectedIndex + 1} / {IMAGES.length}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Footer />
    </div>
  );
}
