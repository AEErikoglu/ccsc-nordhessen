import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Clock } from 'lucide-react';

export default function LocationSection() {
  return (
    <section id="standort" className="py-24 md:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary font-body text-sm font-semibold tracking-widest uppercase">
            Wo wir sind
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mt-4 mb-4">
            Unser Standort
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-xl mx-auto">
            Unsere Abgabestelle in Nordhessen.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-1">Abgabestelle</h3>
                <p className="font-body text-muted-foreground text-sm leading-relaxed">
                  Justus-Liebig Straße 1<br />
                  34582 Borken
                </p>
                <p className="font-body text-muted-foreground text-sm mt-2 leading-relaxed border-t border-border/50 pt-2">
                  Weitere Abgabestellen werden folgen — dort, wo sich viele Mitglieder konzentrieren, werden wir zusätzliche Standorte einrichten.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-1">Abgabezeiten</h3>
                <p className="font-body text-muted-foreground text-sm leading-relaxed">
                  Werden nach Lizenzerteilung bekannt gegeben.<br />
                  <span className="text-primary font-semibold mt-1 inline-block">Nur für eingetragene Mitglieder ab 21 Jahren.</span>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                <Navigation className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-1">Region</h3>
                <p className="font-body text-muted-foreground text-sm leading-relaxed">
                  Nordhessen — Schwalm-Eder-Kreis<br />
                  Gut erreichbar aus Kassel, Melsungen und Umgebung.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Map embed — größer */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-border shadow-xl shadow-primary/5"
          >
            <iframe
              title="CSC Nordhessen Standort"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2507.0!2d9.2645!3d51.0497!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47bc3e3a3a3a3a3b%3A0x0!2sJustus-Liebig-Stra%C3%9Fe%201%2C%2034582%20Borken!5e0!3m2!1sde!2sde!4v1700000000000&markers=51.0497,9.2645"
              width="100%"
              height="520"
              style={{ border: 0, display: 'block', pointerEvents: 'none' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}