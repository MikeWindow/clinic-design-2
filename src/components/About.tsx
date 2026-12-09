import { GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { Eyebrow } from './Icons';
import { clinic } from '../config';

const ABOUT_IMG =
  'https://images.pexels.com/photos/7108319/pexels-photo-7108319.jpeg?auto=compress&cs=tinysrgb&w=1200';
const ABOUT_IMG_ALT =
  'A physician in consultation with a patient during a clinic appointment, representing personalized homeopathic consultation';

const FACTS = [
  { icon: GraduationCap, label: 'Qualification', value: clinic.qualification },
  { icon: Sparkles, label: 'Experience', value: clinic.experience },
  { icon: MapPin, label: 'Location', value: 'Model Gram, Ludhiana' },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div
        className="pointer-events-none absolute -left-40 top-24 h-96 w-96 organic-blob bg-sage-100/60"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7.5xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-10">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-3 organic-blob bg-terracotta-100/70 sm:-inset-5" aria-hidden="true" />
          <div className="organic-blob-alt relative overflow-hidden shadow-xl ring-1 ring-forest-800/10">
            <img
              src={ABOUT_IMG}
              alt={ABOUT_IMG_ALT}
              className="h-[26rem] w-full object-cover sm:h-[32rem]"
              loading="lazy"
            />
          </div>
          <div
            className="absolute -bottom-5 -right-2 hidden h-28 w-28 items-center justify-center rounded-full bg-forest-800 text-ivory shadow-lg sm:flex"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-12 w-12" stroke="currentColor" strokeWidth="1.2">
              <path d="M12 3c3 3.5 6 5.2 6 9a6 6 0 1 1-12 0c0-3.8 3-5.5 6-9Z" strokeLinejoin="round" />
              <path d="M12 9v10M12 14c-1.8-.4-3-1.6-3.4-3.4M12 14c1.8-.4 3-1.6 3.4-3.4" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div>
          <Eyebrow>Meet Your Physician</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-semibold text-forest-900 sm:text-4xl lg:text-[2.75rem]">
            {clinic.doctor}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-[1.8] text-mutedtext sm:text-lg">
            Dr. Devinder Singh is a qualified BHMS Homeopathic Physician practising in Model Gram,
            Ludhiana. With over 21 years of experience, he offers personalized homeopathic
            consultation with attention to individual patient concerns.
          </p>

          <dl className="mt-8 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-3">
            {FACTS.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="rounded-2xl border border-forest-800/10 bg-white/80 px-4 py-4 shadow-sm"
              >
                <Icon className="h-5 w-5 text-terracotta-500" strokeWidth={1.75} aria-hidden="true" />
                <dt className="mt-3 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-mutedtext">
                  {label}
                </dt>
                <dd className="mt-1 text-sm font-bold text-forest-800">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
