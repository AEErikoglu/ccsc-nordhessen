const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const COMMUNITY_IMAGE = 'https://media.db.com/images/public/6a0f5a5064803a8a7f8b450d/95cb43f09_homebox-club-18-1024x700.jpg';
const QUALITY_IMAGE = 'https://media.db.com/images/public/6a0f5a5064803a8a7f8b450d/9f09fb853_generated_da8982fd.png';

const FACTS = [
'Eingetragener Verein (e.V.) in Nordhessen',
'Im Lizenzierungsverfahren — Lizenz wird erwartet',
'Mitgliedschaft ab 21 Jahren',
'Strenge Qualitätskontrollen aller Produkte',
'Verantwortungsvoller und aufklärender Umgang',
'Gemeinschaftlicher & legaler Anbau'];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}>
            
            <span className="text-primary font-body text-sm font-semibold tracking-widest uppercase">
              Über uns
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
              Dein Cannabis Social Club in Nordhessen
            </h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8">
              Der CSC Nordhessen e.V. ist ein bereits gegründeter Cannabis Social Club, der sich aktuell 
              im Lizenzierungsverfahren befindet. Unser Ziel ist es, einen legalen und sicheren Rahmen 
              für den gemeinschaftlichen Anbau und verantwortungsvollen Konsum von Cannabis zu schaffen.
            </p>

            <div className="space-y-4">
              {FACTS.map((fact) =>
              <div key={fact} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="font-body text-foreground">{fact}</span>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative">
            
            <div className="rounded-2xl overflow-hidden border border-border shadow-2xl shadow-primary/5">
              <img
                src={COMMUNITY_IMAGE}
                alt="CSC Nordhessen Gemeinschaft"
                className="w-full h-80 lg:h-96 object-cover" />
              
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl bg-primary/10 border border-primary/20 -z-10" />
          </motion.div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          

          
        </div>
      </div>
    </section>);

}