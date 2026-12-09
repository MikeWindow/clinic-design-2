import { Activity, Droplets, HeartPulse, Leaf, ShieldPlus, Sparkles } from 'lucide-react';
import { Eyebrow } from './Icons';

const AREAS = [
  {
    num: '01',
    icon: HeartPulse,
    title: 'General Health',
    text: 'Consultation for everyday health concerns, with individual attention to your case history.',
    shape: 'organic-blob',
  },
  {
    num: '02',
    icon: Droplets,
    title: 'Digestive Health',
    text: 'Discuss digestive discomfort, acidity, and related concerns during a personal consultation.',
    shape: 'organic-blob-alt',
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'Skin Health',
    text: 'Skin-related concerns are discussed in detail, considering your overall wellbeing.',
    shape: 'organic-blob',
  },
  {
    num: '04',
    icon: ShieldPlus,
    title: 'Allergies & Immunity',
    text: 'Consultation for allergy-related complaints and immunity-focused lifestyle guidance.',
    shape: 'organic-blob-alt',
  },
  {
    num: '05',
    icon: Leaf,
    title: 'Lifestyle & Wellness',
    text: 'Guidance on daily habits, diet routines, and wellness practices that support long-term health.',
    shape: 'organic-blob',
  },
  {
    num: '06',
    icon: Activity,
    title: 'Chronic Health Concerns',
    text: 'Long-standing health concerns are reviewed patiently, with ongoing follow-up consultation.',
    shape: 'organic-blob-alt',
  },
];

export default function Treatments() {
  return (
    <section id="treatments" className="relative overflow-hidden bg-sage-200 py-20 sm:py-28">
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[28rem] w-[28rem] organic-blob-alt bg-white/40"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <Eyebrow>Consultation Areas</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-semibold text-forest-900 sm:text-4xl lg:text-[2.75rem]">
            Care for Different Health Concerns
          </h2>
          <p className="mt-4 text-base leading-relaxed text-mutedtext sm:text-lg">
            Explore consultation areas at Singh Homeopathic Clinic.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {AREAS.map(({ num, icon: Icon, title, text, shape }) => (
            <article
              key={num}
              className="group relative overflow-hidden rounded-3xl bg-ivory p-7 shadow-[0_18px_45px_-30px_rgba(31,64,53,0.45)] ring-1 ring-forest-800/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-28px_rgba(31,64,53,0.5)] sm:p-8"
            >
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 ${shape} bg-sage-100/80 transition-transform duration-500 group-hover:scale-125`}
                aria-hidden="true"
              />
              <div className="relative flex items-start justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-sage-600 shadow-sm ring-1 ring-forest-800/10 transition-colors duration-300 group-hover:bg-forest-800 group-hover:text-ivory">
                  <Icon className="h-7 w-7" strokeWidth={1.4} aria-hidden="true" />
                </span>
                <span className="font-display text-3xl font-medium italic text-terracotta-500/70">{num}</span>
              </div>
              <h3 className="relative mt-6 font-display text-xl font-semibold text-forest-900">{title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-mutedtext">{text}</p>
            </article>
          ))}
        </div>

        <p className="mt-10 max-w-3xl rounded-2xl bg-white/60 px-5 py-4 text-xs leading-relaxed text-mutedtext sm:text-sm">
          Note: Consultation areas describe the kinds of concerns patients discuss at the clinic.
          They are not promises of any particular result. Please consult the physician directly for
          advice about your specific condition.
        </p>
      </div>
    </section>
  );
}
