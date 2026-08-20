const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Sprout, ShieldCheck, Users, FlaskConical, Scale, HeartHandshake } from 'lucide-react';

const COMMUNITY_IMAGE = 'https://media.db.com/images/public/6a0f5a5064803a8a7f8b450d/95cb43f09_homebox-club-18-1024x700.jpg';

const FACTS = [
'Eingetragener Verein (e.V.) in Nordhessen',
'Im Lizenzierungsverfahren — Lizenz wird erwartet',
'Mitgliedschaft ab 21 Jahren',
'Strenge Qualitätskontrollen aller Produkte',
'Verantwortungsvoller und aufklärender Umgang',
'Gemeinschaftlicher & legaler Anbau'];

const BENEFITS = [
{ icon: FlaskConical, title: 'Qualitätskontrolle', description: 'Unsere Produkte werden regelmäßig nach labortechnischen Standards auf Reinheit und Wirkstoffgehalt getestet.' },
{ icon: Sprout, title: 'Professioneller Anbau', description: 'In Kooperation mit unseren Partnern bieten wir euch modernste Technik und hochwertige Genetiken für einen qualitativ hochwertigen und gleichzeitig kosteneffizienten Anbau.' },
{ icon: Users, title: 'Aktive Teilnahme', description: 'Unsere Mitglieder nehmen aktiv an den Tätigkeiten rund um den Anbau teil und gestalten den Club mit.' },
{ icon: ShieldCheck, title: 'Legaler Bezug', description: 'Die Mitgliedschaft ermöglicht einen sicheren und diskreten Zugang zu hochwertigen Cannabisprodukten.' },
{ icon: HeartHandshake, title: 'Gemeinschaft', description: 'Ein Ort zu gemeinsamen Anbau und Austausch rund um das Thema Cannabis. Wir setzen uns für einen verantwortungsvollen und zeitgemäßen Umgang mit Cannabis ein.' },
{ icon: Scale, title: 'Aufklärung & Prävention', description: 'Wir fördern die Aufklärung über einen sicheren und verantwortungsvollen Umgang mit Cannabis.' }];

export default function AboutBenefitsSection() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Vorteile */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12">
          
          <span className="text-primary font-body text-sm font-semibold tracking-widest uppercase">
            Über uns
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-4">
            Dein Cannabis Social Club in Nordhessen
          </h2>

          <p className="font-heading text-lg text-muted-foreground max-w-2xl mx-auto mt-4">Das bieten wir unseren Mitgliedern

          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit, index) =>
          <motion.div
            key={benefit.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1">
            
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">{benefit.title}</h3>
              <p className="font-body text-muted-foreground leading-relaxed">{benefit.description}</p>
            </motion.div>
          )}
        </div>

      </div>
    </section>);

}