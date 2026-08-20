const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HERO_IMAGE = '/a74a120fa_generated_83688340.png';
const MAX_MEMBERS = 500;
const FREE_SPOTS = 350;

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Cannabis Anbau"
          className="w-full h-full object-cover object-center" />
        
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/75 to-background md:bg-gradient-to-r md:from-background md:via-background/85 md:to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-2xl">
          
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 backdrop-blur-sm border border-primary/20 mb-6 shadow-lg shadow-primary/5">
            
            <BadgeCheck className="w-4 h-4 text-primary" />
            <span className="text-sm font-body font-medium text-primary">
              Lizenzierungsverfahren läuft
            </span>
          </motion.div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-5" style={{ fontFamily: "'Inter', sans-serif", letterSpacing: '-0.02em' }}>
            Willkommen beim{' '}
            <span className="text-primary">CSC Nordhessen</span>{' '}
            e.V.
          </h1>

          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-3 max-w-xl">Dein Cannabis Social Club in Nordhessen. Höchstes Niveau, legal und gemeinschaftlich — für einen verantwortungsvollen Umgang mit Cannabis.

          </p>

          <p className="font-body text-sm md:text-base text-muted-foreground/80 leading-relaxed mb-8 max-w-xl border-l-2 border-primary/40 pl-4">
            Wir befinden uns aktuell im Lizenzierungsverfahren und warten offiziell auf die Anbaulizenz. 
            Bereits jetzt kannst du dich <span className="text-primary font-semibold">kostenfrei vormerken lassen</span> und dir frühzeitig deinen Platz auf der Interessenliste sichern.
          </p>

          {/* Availability banner */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent/10 backdrop-blur-sm border border-accent/30 mb-8 shadow-lg shadow-accent/5">
            
            <Users className="w-4 h-4 text-accent flex-shrink-0" />
            <span className="text-sm font-body font-semibold text-accent">
              Noch ca. {FREE_SPOTS} Plätze frei von {MAX_MEMBERS} Mitgliedern
            </span>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/mitglied-werden" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto h-14 px-8 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl group shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5">
                Mitglied werden
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <button
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto h-14 px-8 text-base font-semibold font-body border border-border rounded-xl text-foreground hover:bg-muted hover:border-primary/30 transition-all hover:-translate-y-0.5">
              
              Mehr erfahren
            </button>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-border/50">
            
            <div>
              <p className="font-heading text-3xl font-bold text-foreground">21+</p>
              <p className="text-sm text-muted-foreground font-body">Mindestalter</p>
            </div>
            <div>
              <p className="font-heading text-3xl font-bold text-primary">{MAX_MEMBERS}</p>
              <p className="text-sm text-muted-foreground font-body">Max. Mitglieder</p>
            </div>
            <div>
              <p className="font-heading text-3xl font-bold text-primary">✓</p>
              <p className="text-sm text-muted-foreground font-body">Gegründet</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>);

}
