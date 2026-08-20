import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Leaf, Send, Loader2, Mail, ExternalLink, ShieldAlert, ClipboardList, FileText, CreditCard, UserCheck, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import db from '@/lib/base44Client';
import Navbar from './Navbar';
import Footer from './Footer';
import AgeVerification from './AgeVerification';

import { toast } from 'sonner';

const CANNAS_URL = 'https://account.cannanas.club/register-frame/gpHIs_rBWtUWqvUWy29_9WXXQHDIaDhJ';

const STEPS = [
{
  icon: ClipboardList,
  title: '1. Anfrage stellen',
  desc: 'Fülle einfach unser Kontaktformular aus, um deine Mitgliedsanfrage zu starten.'
},
{
  icon: ShieldAlert,
  title: '2. Alters- und Datenverifizierung',
  desc: 'Direkt online durch Upload eines Ausweisdokuments oder persönlich bei einem Vor-Ort-Termin.'
},
{
  icon: FileText,
  title: '3. Unterlagen erhalten',
  desc: 'Wir senden dir: Anmeldebogen, Vereinssatzung, Beitragsordnung & Datenschutzerklärung.'
},
{
  icon: CreditCard,
  title: '4. Unterlagen zurücksenden & Beitrag zahlen',
  desc: 'Einmalige Aufnahmegebühr: 20 € · Monatlicher Mitgliedsbeitrag: 10 €'
},
{
  icon: UserCheck,
  title: '5. Offizielle Mitgliedschaft',
  desc: 'Nach Zahlungseingang bist du offiziell Mitglied und erhältst Zugang zur Vereins-App.'
}];

function calculateAge(dateStr) {
  if (!dateStr) return 0;
  const today = new Date();
  const birth = new Date(dateStr);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || m === 0 && today.getDate() < birth.getDate()) age--;
  return age;
}

export default function MitgliedWerden() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [method, setMethod] = useState(null);
  const [form, setForm] = useState({
    vorname: '', nachname: '', email: '', telefon: '', geburtsdatum: '', stadt: '', monatsbedarf: '', nachricht: ''
  });
  const [privacyConfirmed, setPrivacyConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const userAge = calculateAge(form.geburtsdatum);
  const isTooYoung = form.geburtsdatum && userAge < 21;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (userAge < 21) {
      toast.error('Du musst mindestens 21 Jahre alt sein, um eine Anfrage zu stellen.');
      return;
    }
    if (!privacyConfirmed) {
      toast.error('Bitte stimme der Datenschutzerklärung zu.');
      return;
    }
    setIsSubmitting(true);
    await db.entities.MembershipRequest.create({
      first_name: form.vorname,
      last_name: form.nachname,
      email: form.email,
      phone: form.telefon,
      date_of_birth: form.geburtsdatum,
      city: form.stadt,
      monthly_demand_grams: form.monatsbedarf ? parseFloat(form.monatsbedarf) : null,
      message: form.nachricht,
      status: 'pending'
    });
    // Send notification email
    await db.integrations.Core.SendEmail({
      to: 'info@cscnordhessen.de',
      subject: `Neue Mitgliedsanfrage: ${form.vorname} ${form.nachname}`,
      body: `Neue Mitgliedsanfrage eingegangen:\n\nName: ${form.vorname} ${form.nachname}\nE-Mail: ${form.email}\nTelefon: ${form.telefon}\nGeburtsdatum: ${form.geburtsdatum}\nWohnort: ${form.stadt}\nMonatsbedarf: ${form.monatsbedarf || '-'} g\n\nNachricht:\n${form.nachricht || '-'}`
    });
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <AgeVerification />
        <Navbar />
        <div className="min-h-screen flex items-center justify-center px-4 pt-20">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md">
            <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Anfrage erhalten!</h2>
            <p className="font-body text-muted-foreground mb-8">
              Vielen Dank für dein Interesse am CSC Nordhessen e.V. Wir melden uns zeitnah bei dir unter <span className="text-primary">{form.email}</span>.
            </p>
            <Link to="/"><Button variant="outline" className="rounded-xl"><ArrowLeft className="w-4 h-4 mr-2" />Zurück zur Startseite</Button></Link>
          </motion.div>
        </div>
        <Footer />
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <AgeVerification />
      <Navbar />

      <div className="pt-28 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-body text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />Zurück
          </Link>

          {/* Hero Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              Mitglied werden beim CSC Nordhessen
            </h1>
            <p className="font-body text-lg text-muted-foreground leading-relaxed max-w-3xl">
              Willkommen in unserer Community! Der Weg zur Mitgliedschaft ist einfach und transparent gestaltet.
            </p>
          </motion.div>

          {/* PRIMARY CTA — Cannanas App & Link ganz oben */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="mb-10 p-6 md:p-8 rounded-2xl bg-primary/10 border border-primary/30">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
                <ExternalLink className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold text-foreground mb-1">Jetzt mit Cannanas voranmelden</h2>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  Lade die <span className="text-primary font-semibold">Cannanas</span> App im iOS oder Android Store herunter und melde dich direkt über unseren persönlichen Link vor.
                </p>
              </div>
            </div>
            <a
              href={CANNAS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold font-body text-sm transition-colors">
              
              Direkt bei Cannanas vorregistrieren <ExternalLink className="w-4 h-4" />
            </a>
            <p className="font-body text-xs text-muted-foreground mt-4">
              Hast du Schwierigkeiten? Fülle einfach das Kontaktformular aus oder schreibe uns an{' '}
              <a href="mailto:info@cscnordhessen.de" className="text-primary hover:underline font-semibold break-all">
                info@cscnordhessen.de
              </a>
              {' '}— wir helfen dir gerne.
            </p>
          </motion.div>

          {/* Steps */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mb-12">
            <h2 className="font-heading text-2xl font-bold text-foreground mb-6">So funktioniert die Mitgliedschaft</h2>
            <div className="space-y-4">
              {STEPS.map((step, i) =>
              <div key={i} className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <step.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-body font-semibold text-foreground mb-0.5">{step.title}</h3>
                    <p className="font-body text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Important Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="mb-12 p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-start gap-3 mb-3">
              <Leaf className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <h3 className="font-body font-semibold text-foreground">Wichtige Informationen</h3>
            </div>
            <ul className="font-body text-sm text-muted-foreground space-y-2 ml-8">
              <li><span className="text-foreground font-medium">Mindestmitgliedschaftsdauer:</span> 3 Monate (ideal zum Kennenlernen)</li>
              <li><span className="text-foreground font-medium">Kündigung / Austritt:</span> Kündigungsfrist 4 Wochen zum Monatsende</li>
              <li><span className="text-foreground font-medium">Mitglieder-Limit:</span> Maximal 500 Mitglieder</li>
            </ul>
          </motion.div>

          {/* Method Chooser / Form */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            

            {!method ?
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Option: Cannanas */}
                

              

                {/* Option: E-Mail */}
                

              
              </div> :

            <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-8 space-y-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-heading text-xl font-bold text-foreground">Anfrage per E-Mail</h2>
                  <button type="button" onClick={() => setMethod(null)} className="text-sm text-muted-foreground hover:text-foreground font-body transition-colors">
                    ← Zurück
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="font-body text-sm">Vorname *</Label>
                    <Input required value={form.vorname} onChange={(e) => handleChange('vorname', e.target.value)} placeholder="Max" className="h-12 rounded-xl bg-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-body text-sm">Nachname *</Label>
                    <Input required value={form.nachname} onChange={(e) => handleChange('nachname', e.target.value)} placeholder="Mustermann" className="h-12 rounded-xl bg-background border-border" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="font-body text-sm">E-Mail *</Label>
                  <Input required type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} placeholder="max@beispiel.de" className="h-12 rounded-xl bg-background border-border" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="font-body text-sm">Telefon</Label>
                    <Input value={form.telefon} onChange={(e) => handleChange('telefon', e.target.value)} placeholder="+49 123 456789" className="h-12 rounded-xl bg-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-body text-sm">Geburtsdatum *</Label>
                    <Input
                    required
                    type="date"
                    value={form.geburtsdatum}
                    onChange={(e) => handleChange('geburtsdatum', e.target.value)}
                    className="h-12 rounded-xl bg-background border-border" />
                  
                    {isTooYoung &&
                  <p className="text-sm font-body text-destructive flex items-center gap-1.5 mt-1">
                        <ShieldAlert className="w-4 h-4" />
                        Du bist zu jung. Mindestalter ist 21 Jahre.
                      </p>
                  }
                    {form.geburtsdatum && !isTooYoung && userAge >= 21 &&
                  <p className="text-sm font-body text-primary flex items-center gap-1.5 mt-1">
                        <CheckCircle2 className="w-4 h-4" />
                        Alter bestätigt ({userAge} Jahre)
                      </p>
                  }
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="font-body text-sm">Wohnort / Stadt</Label>
                  <Input value={form.stadt} onChange={(e) => handleChange('stadt', e.target.value)} placeholder="Kassel" className="h-12 rounded-xl bg-background border-border" />
                </div>

                <div className="space-y-2">
                  <Label className="font-body text-sm">Voraussichtlicher Bedarf (g/Monat)</Label>
                  <div className="relative">
                    <Input type="number" min="1" max="50" value={form.monatsbedarf} onChange={(e) => handleChange('monatsbedarf', e.target.value)} placeholder="z.B. 25" className="h-12 rounded-xl bg-background border-border pr-16" />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-body pointer-events-none">g/Monat</span>
                  </div>
                  <p className="text-xs text-muted-foreground font-body">Gesetzlich max. 50g/Monat für Mitglieder</p>
                </div>

                <div className="space-y-2">
                  <Label className="font-body text-sm">Nachricht (optional)</Label>
                  <Textarea value={form.nachricht} onChange={(e) => handleChange('nachricht', e.target.value)} placeholder="Hast du Fragen oder Anmerkungen?" className="min-h-[100px] rounded-xl bg-background border-border resize-none" />
                </div>

                <div className="flex items-start gap-3">
                  <Checkbox id="privacy" checked={privacyConfirmed} onCheckedChange={setPrivacyConfirmed} className="mt-0.5" />
                  <label htmlFor="privacy" className="font-body text-sm text-muted-foreground cursor-pointer">
                    Ich stimme der Verarbeitung meiner Daten gemäß der <Link to="/datenschutz" className="text-primary hover:underline">Datenschutzerklärung</Link> zu. *
                  </label>
                </div>

                {isTooYoung &&
              <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 flex items-center gap-3">
                    <ShieldAlert className="w-5 h-5 text-destructive flex-shrink-0" />
                    <p className="font-body text-sm text-destructive">
                      Du bist leider zu jung. Eine Mitgliedschaft ist erst ab <strong>21 Jahren</strong> möglich.
                    </p>
                  </div>
              }

                <Button
                type="submit"
                disabled={isSubmitting || !privacyConfirmed || isTooYoung || !form.geburtsdatum || userAge < 21}
                className="w-full h-14 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl">
                
                  {isSubmitting ?
                <Loader2 className="w-5 h-5 animate-spin" /> :

                <><Send className="w-5 h-5 mr-2" />Mitgliedschaft beantragen</>
                }
                </Button>

                <p className="text-xs text-center text-muted-foreground font-body">
                  Deine Anfrage wird an <span className="text-primary">info@cscnordhessen.de</span> gesendet. Wir melden uns schnellstmöglich.
                </p>
              </form>
            }
          </motion.div>

          {/* Footer info */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="mt-12 p-6 rounded-2xl bg-card border border-border text-center">
            <p className="font-body text-sm text-muted-foreground">
              Bei Fragen erreichst du uns jederzeit unter{' '}
              <a href="mailto:info@cscnordhessen.de" className="text-primary hover:underline font-semibold">
                info@cscnordhessen.de
              </a>
              {' '}— Wir freuen uns darauf, dich bald in der CSC Nordhessen Community zu begrüßen!
            </p>
            <p className="font-body text-xs text-muted-foreground mt-2 font-semibold">Dein CSC Nordhessen Team</p>
          </motion.div>

        </div>
      </div>

      <Footer />
    </div>);

}
