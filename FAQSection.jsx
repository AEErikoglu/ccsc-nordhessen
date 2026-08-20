import React from 'react';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQS = [
  {
    question: 'Was ist ein Cannabis Social Club?',
    answer: 'Ein Cannabis Social Club (CSC) ist eine nicht-gewinnorientierte Vereinigung, die den gemeinschaftlichen und legalen Anbau von Cannabis für ihre Mitglieder organisiert. Der Anbau und die Abgabe erfolgen ausschließlich für Mitglieder und unter strengen gesetzlichen Auflagen.'
  },
  {
    question: 'Ab welchem Alter kann ich Mitglied werden?',
    answer: 'Die Mitgliedschaft ist ausschließlich für Personen ab 21 Jahren möglich. Dies ist eine gesetzliche Vorgabe, die wir strikt einhalten.'
  },
  {
    question: 'Gebt ihr schon Cannabis ab?',
    answer: 'Wir befinden uns aktuell im Lizenzierungsverfahren und warten auf die Erteilung unserer Anbaulizenz. Sobald diese erteilt wird, können wir mit dem aktiven Betrieb starten. Bis dahin kannst du dich bereits als Mitglied vormerken lassen.'
  },
  {
    question: 'Was kostet die Mitgliedschaft?',
    answer: 'Die genauen Mitgliedsbeiträge werden bekannt gegeben, sobald wir unsere Lizenz erhalten. Es wird einen monatlichen Beitrag geben, der die Kosten für den gemeinschaftlichen Anbau, Qualitätskontrollen und den Vereinsbetrieb deckt.'
  },
  {
    question: 'Ist das legal?',
    answer: 'Ja! Cannabis Social Clubs sind seit der Gesetzesänderung in Deutschland legal möglich. Wir halten uns strikt an alle gesetzlichen Vorgaben und durchlaufen das offizielle Lizenzierungsverfahren.'
  },
  {
    question: 'Wie kann ich Mitglied werden?',
    answer: 'Du kannst dich über Cannanas als Mitglied vormerken lassen oder fülle das Kontaktformular aus. Fülle einfach das Formular auf der "Mitglied werden"-Seite aus. Du musst mindestens 21 Jahre alt sein und deinen Wohnsitz in Deutschland haben.'
  },
  {
    question: 'Wo befindet sich der Club?',
    answer: 'Der CSC Nordhessen e.V. ist in der Region Nordhessen ansässig. Der genaue Standort für den Anbau und die Abgabe wird nach Erteilung der Lizenz bekannt gegeben.'
  },
  {
    question: 'Warum gibt es eine Warteliste?',
    answer: 'Die Anzahl der Mitglieder ist gesetzlich begrenzt. Die Vorab-Interessenliste hilft uns dabei, den geplanten Bedarf realistisch einzuschätzen und die Vereinsstruktur bereits frühzeitig zu organisieren — damit wir vom ersten Tag an reibungslos starten können.'
  },
  {
    question: 'Ist die Vorab-Registrierung verbindlich?',
    answer: 'Nein, die Vorab-Registrierung ist vollständig unverbindlich und kostenlos. Du sicherst dir lediglich deinen Platz auf der Interessenliste. Eine verbindliche Mitgliedschaft kommt erst nach Erteilung der Lizenz und deiner ausdrücklichen Bestätigung zustande.'
  }
];

export default function FAQSection() {
  return (
    <section id="faq" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-transparent to-muted/30" />
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-body text-sm font-semibold tracking-widest uppercase">
            FAQ
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Häufige Fragen
          </h2>
          <p className="font-body text-lg text-muted-foreground">
            Hier findest du Antworten auf die wichtigsten Fragen rund um unseren Club.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-xl px-6 bg-card data-[state=open]:border-primary/30 data-[state=open]:shadow-lg data-[state=open]:shadow-primary/5 transition-all duration-300"
              >
                <AccordionTrigger className="font-body font-semibold text-foreground text-left py-5 hover:no-underline hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="font-body text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}