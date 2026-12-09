import { ClipboardList, MessageCircle, RefreshCw } from 'lucide-react';
import { Eyebrow } from './Icons';

const STEPS = [
  {
    num: '01',
    icon: ClipboardList,
    title: 'Understand',
    text: 'Discuss your individual health concerns and consultation needs.',
  },
  {
    num: '02',
    icon: MessageCircle,
    title: 'Consult',
    text: 'Meet with the physician to discuss your health concerns.',
  },
  {
    num: '03',
    icon: RefreshCw,
    title: 'Follow Up',
    text: 'Discuss further consultation and follow-up requirements with the clinic.',
  },
];

export default function Approach() {
  return (
    <section id="approach" className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div
        className="pointer-events-none absolute -left-44 bottom-0 h-[26rem] w-[26rem] organic-blob bg-sage-100/70"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Eyebrow>Our Approach</Eyebrow>
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold text-forest-900 sm:text-4xl lg:text-[2.75rem]">
            A More Personal Approach to Consultation
          </h2>
        </div>

        <div className="relative mt-14">
          <div
            className="absolute left-0 right-0 top-8 hidden border-t-2 border-dashed border-sage-400/50 lg:block"
            aria-hidden="true"
          />
          <ol className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:gap-12">
            {STEPS.map(({ num, icon: Icon, title, text }) => (
              <li key={num} className="relative text-center">
                <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest-800 text-ivory shadow-lg ring-8 ring-ivory">
                  <Icon className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
                  <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-terracotta-500 text-[0.65rem] font-bold text-white ring-4 ring-ivory">
                    {num}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-forest-900">{title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-mutedtext">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
