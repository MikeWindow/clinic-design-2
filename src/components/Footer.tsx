import { MapPin, Phone } from 'lucide-react';
import { LeafMark } from './Icons';
import { clinic } from '../config';

const LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About Doctor', id: 'about' },
  { label: 'Treatments', id: 'treatments' },
  { label: 'Our Approach', id: 'approach' },
  { label: 'Book Appointment', id: 'appointment' },
  { label: 'Clinic Timings', id: 'timings' },
  { label: 'Contact', id: 'contact' },
];

export default function Footer() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-forest-900 pb-28 pt-16 text-sage-200 sm:pb-16">
      <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <LeafMark className="h-10 w-10" />
              <div className="leading-tight">
                <p className="font-display text-lg font-semibold tracking-wide text-ivory">SINGH</p>
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.28em] text-sage-400">
                  Homeopathic Clinic
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Personalized Homeopathic Consultation in Ludhiana.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta-400">Quick Links</h3>
            <ul className="mt-5 space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => go(l.id)}
                    className="text-sm text-sage-200 transition-colors hover:text-ivory"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta-400">Contact Details</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href={clinic.phoneHref} className="flex items-center gap-3 transition-colors hover:text-ivory">
                  <Phone className="h-4 w-4 shrink-0 text-sage-400" aria-hidden="true" />
                  {clinic.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage-400" aria-hidden="true" />
                <span className="leading-relaxed">{clinic.address.full}</span>
              </li>
              <li className="leading-relaxed">
                <p className="font-semibold text-ivory">Clinic Timings</p>
                <p>
                  {clinic.hours.weekdays}: {clinic.hours.short[0]}, {clinic.hours.short[1]}
                </p>
                <p>Sunday: Closed</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 text-center">
          <p className="text-xs leading-relaxed text-sage-400">
            Disclaimer: The information on this website is for general information only and does not
            replace professional medical advice, diagnosis, or treatment. Please consult a qualified
            physician regarding your health concerns.
          </p>
          <p className="mt-4 text-xs text-sage-400">
            © 2026 Singh Homeopathic Clinic. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
