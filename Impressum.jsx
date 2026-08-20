import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Impressum() {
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

          <h1 className="font-heading text-4xl font-bold text-foreground mb-8">Impressum</h1>

          <div className="prose prose-invert max-w-none font-body space-y-6 text-muted-foreground">
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">Angaben gemäß § 5 TMG</h3>
              <p>Cannabis Social Club Nordhessen e.V.</p>
              <p>Justus-Liebig Straße 1</p>
              <p>34582 Borken</p>
              <div className="mt-3 space-y-1">
                <p><span className="text-foreground font-medium">Vereinsregister:</span> Hessen</p>
                <p><span className="text-foreground font-medium">Registergericht:</span> Amtsgericht Fritzlar</p>
                <p><span className="text-foreground font-medium">Registernummer:</span> VR 4062</p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">Vertreten durch</h3>
              <p>Maximilian Bröer</p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">Kontakt</h3>
              <p>E-Mail: <a href="mailto:info@cscnordhessen.de" className="text-primary hover:underline">info@cscnordhessen.de</a></p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">Umsatzsteuer-ID</h3>
              <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:</p>
              <p className="mt-1 font-medium text-foreground">xxxxxxxxxxx</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
