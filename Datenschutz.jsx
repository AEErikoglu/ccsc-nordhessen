import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Datenschutz() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-28 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-body text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Zurück
          </Link>

          <h1 className="font-heading text-4xl font-bold text-foreground mb-8">Datenschutzerklärung</h1>

          <div className="space-y-6 font-body text-muted-foreground">
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">1. Verantwortlicher</h3>
              <p>CSC Nordhessen e.V. ist verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Webseite.</p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">2. Erhebung personenbezogener Daten</h3>
              <p className="mb-3">
                Wenn du das Mitgliedschaftsformular ausfüllst, erheben wir folgende Daten: Name, E-Mail-Adresse, 
                Telefonnummer, Geburtsdatum und Wohnort. Diese Daten werden ausschließlich zur Bearbeitung 
                deiner Mitgliedschaftsanfrage verwendet.
              </p>
              <p>Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO.</p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">3. Speicherung und Löschung</h3>
              <p>
                Deine Daten werden so lange gespeichert, wie es für die Bearbeitung deiner Anfrage erforderlich ist. 
                Du kannst jederzeit die Löschung deiner Daten verlangen, indem du uns per E-Mail kontaktierst.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">4. Deine Rechte</h3>
              <p>
                Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, 
                Datenübertragbarkeit und Widerspruch. Wende dich dazu an info@csc-nordhessen.de.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">5. Kontakt</h3>
              <p>Bei Fragen zum Datenschutz erreichst du uns unter info@csc-nordhessen.de.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
