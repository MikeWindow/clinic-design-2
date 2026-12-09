import { Award, GraduationCap, MapPin, UserCheck } from 'lucide-react';

const ITEMS = [
  { icon: Award, title: '21+ Years', subtitle: 'Professional Experience' },
  { icon: GraduationCap, title: 'BHMS (Pb)', subtitle: 'Qualified Physician' },
  { icon: UserCheck, title: 'Personalized Care', subtitle: 'Individual Consultation' },
  { icon: MapPin, title: 'Ludhiana', subtitle: 'Local Clinic' },
];

export default function Credentials() {
  return (
    <section aria-label="Clinic credentials" className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-y-8 rounded-3xl border border-forest-800/10 bg-ivory px-6 py-10 shadow-[0_20px_60px_-30px_rgba(31,64,53,0.25)] sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-2 lg:py-12">
          {ITEMS.map(({ icon: Icon, title, subtitle }, i) => (
            <div
              key={title}
              className={`flex items-start gap-4 px-2 lg:justify-center ${
                i > 0 ? 'lg:border-l lg:border-forest-800/10' : ''
              }`}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-600">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-lg font-semibold text-forest-800">{title}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-mutedtext">
                  {subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
