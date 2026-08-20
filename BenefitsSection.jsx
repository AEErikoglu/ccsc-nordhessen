import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, ShieldCheck, Users, FlaskConical, Scale, HeartHandshake } from 'lucide-react';

const BENEFITS = [
  {
    icon: Sprout,
    title: 'Aktive Teilnahme',
    description: 'Unsere Mitglieder nehmen aktiv an den Tätigkeiten rund um den Anbau teil und gestalten den Club mit.'
  },
  {
    icon: ShieldCheck,
    title: 'Legaler Zugang',
    description: 'Die Mitgliedschaft ermöglicht einen legalen und sicheren Zugang zu hochwertigen Cannabisprodukten.'
  },
  {
    icon: FlaskConical,
    title: 'Qualitätskontrolle',
    description: 'Alle angebotenen Produkte unterliegen kontinuierlichen und strengen Qualitätskontrollen.'
  },
  {
    icon: Users,
    title: 'Gemeinschaft',
    description: 'Ein idealer Ort, um sich zu vernetzen, gemeinsam Zeit zu verbringen und sich auszutauschen.'
  },
  {
    icon: Scale,
    title: 'Diskrete Abgabe',
    description: 'Der Club bietet die Möglichkeit zur diskreten und sicheren Abgabe der angebotenen Produkte.'
  },
  {
    icon: HeartHandshake,
    title: 'Aufklärung & Prävention',
    description: 'Wir fördern die Aufklärung über einen sicheren und verantwortungsvollen Umgang mit Cannabis.'
  }
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-24 md:py-32 bg-background relative">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-transparent to-muted/30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-primary font-body text-sm font-semibold tracking-widest uppercase">
            Vorteile
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Warum CSC Nordhessen?
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Als eingetragener Verein bieten wir dir einen sicheren und legalen Rahmen 
            für den gemeinschaftlichen Cannabis-Anbau.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}