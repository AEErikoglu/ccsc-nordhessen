import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AgeVerification() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const verified = sessionStorage.getItem('age_verified');
    if (!verified) setShow(true);
  }, []);

  const handleConfirm = () => {
    sessionStorage.setItem('age_verified', 'true');
    setShow(false);
  };

  const handleDeny = () => {
    window.location.href = 'https://www.google.com';
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 25 }}
            className="bg-card border border-border rounded-2xl p-8 md:p-10 max-w-md w-full text-center shadow-2xl"
          >
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                <ShieldCheck className="w-8 h-8 text-primary" />
              </div>
            </div>

            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">
              Altersverifikation
            </h2>
            <p className="text-muted-foreground font-body mb-8">
              Bist du mindestens <span className="text-primary font-semibold">21 Jahre</span> alt?
            </p>

            <div className="flex gap-4">
              <Button
                onClick={handleConfirm}
                className="flex-1 h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
              >
                Ja, ich bin 21+
              </Button>
              <Button
                onClick={handleDeny}
                variant="outline"
                className="flex-1 h-12 text-base font-semibold rounded-xl border-border hover:bg-muted"
              >
                Nein
              </Button>
            </div>

            <p className="text-xs text-muted-foreground mt-6">
              Der Zugang zu dieser Seite ist nur für Personen ab 21 Jahren gestattet.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}