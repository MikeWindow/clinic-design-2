import { Award, GraduationCap, MapPin, UserCheck } from 'lucide-react';
import { Eyebrow } from './Icons';

const FEATURES = [
  {
    icon: Award,
    title: 'Experienced Physician',
    text: 'Consult Dr. Devinder Singh, with over 21 years of experience.',
    solid: true,
  },
  {
    icon: GraduationCap,
    title: 'Qualified Physician',
    text: 'BHMS (Pb) qualified Homeopathic Physician.',
    solid: false,
  },
  {
    icon: UserCheck,
    title: 'Personalized Consultation',
    text: 'Attention to individual patient concerns.',
    solid: false,
  },
  {
    icon: MapPin,
    title: 'Convenient Location',
    text: 'Located in New Model Town, near Kochar Market, Ludhiana.',
    solid: true,
  },
];

export default function WhyChoose() {
  return (
    <section aria-label="Why visit Singh Homeopathic Clinic" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <Eyebrow>Why Choose Us</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-semibold text-forest-900 sm:text-4xl lg:text-[2.75rem]">
            Why Visit Singh Homeopathic Clinic?
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {FEATURES.map(({ icon: Icon, title, text, solid }) => (
            <article
              key={title}
              className={`relative overflow-hidden rounded-[2rem] p-8 transition-transform duration-300 hover:-translate-y-1 sm:p-10 ${
                solid
                  ? 'bg-forest-800 text-ivory shadow-[0_24px_55px_-30px_rgba(31,64,53,0.7)]'
                  : 'bg-white text-ink shadow-[0_18px_45px_-30px_rgba(31,64,53,0.35)] ring-1 ring-forest-800/10'
              }`}
            >
              <div
                className={`pointer-events-none absolute -bottom-14 -right-14 h-40 w-40 organic-blob ${
                  solid ? 'bg-forest-600/40' : 'bg-sage-100'
                }`}
                aria-hidden="true"
              />
              <span
                className={`relative flex h-12 w-12 items-center justify-center rounded-2xl ${
                  solid ? 'bg-white/10 text-sage-200' : 'bg-sage-100 text-sage-600'
                }`}
              >
                <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3
                className={`relative mt-5 font-display text-xl font-semibold sm:text-2xl ${
                  solid ? 'text-ivory' : 'text-forest-900'
                }`}
              >
                {title}
              </h3>
              <p className={`relative mt-3 text-sm leading-relaxed sm:text-base ${solid ? 'text-sage-200/90' : 'text-mutedtext'}`}>
                {text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
