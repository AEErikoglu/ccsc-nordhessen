const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Instagram } from 'lucide-react';

const LOGO_URL = '/f6e5c92f4_logocannas.jpeg';

export default function Footer() {
  const navigate = useNavigate();

  const handleHashLink = (hash) => {
    if (window.location.pathname === '/') {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      sessionStorage.setItem('scrollTo', hash);
      navigate('/');
    }
  };

  return (
    <footer className="bg-card border-t border-border relative overflow-hidden">
      {/* Decorative cannabis leaves background */}
      <div className="pointer-events-none select-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Large leaf — bottom right */}
        <img
          src="/355fbd921_generated_image.png"
          alt=""
          className="absolute -bottom-20 -right-24 w-[560px] h-[560px] object-contain rotate-[20deg]"
          style={{
            opacity: 0.09,
            filter: 'invert(1) sepia(1) saturate(3) hue-rotate(90deg) brightness(0.6)',
            mixBlendMode: 'screen',
          }}
        />
        {/* Small leaf — bottom left */}
        <img
          src="/355fbd921_generated_image.png"
          alt=""
          className="absolute -bottom-8 -left-16 w-[300px] h-[300px] object-contain rotate-[-25deg]"
          style={{
            opacity: 0.07,
            filter: 'invert(1) sepia(1) saturate(2) hue-rotate(100deg) brightness(0.55)',
            mixBlendMode: 'screen',
          }}
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo / Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={LOGO_URL}
                alt="CSC Nordhessen Logo"
                className="w-11 h-11 rounded-full object-cover ring-1 ring-primary/20 shadow-md shadow-primary/10"
              />
              <div>
                <span className="block text-lg font-bold text-foreground" style={{ fontFamily: "'Inter', sans-serif", letterSpacing: '-0.02em' }}>
                  CSC Nordhessen e.V.
                </span>
              </div>
            </div>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-5">
              Dein Cannabis Social Club in Nordhessen. Legal, sicher und gemeinschaftlich.
            </p>
            <a
              href="https://www.instagram.com/cscnordhessen"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/50 border border-border text-sm font-body text-foreground hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-all"
            >
              <Instagram className="w-4 h-4" />
              @cscnordhessen
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-body font-semibold text-foreground mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">Start</Link></li>
              <li><Link to="/neuigkeiten" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">Neuigkeiten</Link></li>
              <li><button onClick={() => handleHashLink('about')} className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">Über uns</button></li>
              <li><button onClick={() => handleHashLink('faq')} className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">FAQ</button></li>
              <li><button onClick={() => handleHashLink('contact')} className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">Kontakt</button></li>
              <li><Link to="/mitglied-werden" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">Mitglied werden</Link></li>
              <li><Link to="/galerie" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">Galerie</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-body font-semibold text-foreground mb-4">Rechtliches</h3>
            <ul className="space-y-3">
              <li><Link to="/impressum" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">Impressum</Link></li>
              <li><Link to="/datenschutz" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">Datenschutz</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-muted-foreground">
            © {new Date().getFullYear()} CSC Nordhessen e.V. — Alle Rechte vorbehalten.
          </p>
          <p className="font-body text-xs text-muted-foreground">
            Cannabis nur für Mitglieder ab 21 Jahren.
          </p>
        </div>
      </div>
    </footer>
  );
}
