import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Where is Singh Homeopathic Clinic located?',
    a: 'The clinic is located in New Model Town, near Maha Laxmi General Store, Kochar Market, Ludhiana, Punjab.',
  },
  {
    q: 'What are the clinic timings?',
    a: 'Monday to Saturday, 10 AM to 2 PM and 5 PM to 8 PM. Sunday is closed.',
  },
  {
    q: 'How can I book an appointment?',
    a: 'Call 0161-2425853 to enquire about a consultation appointment.',
  },
  {
    q: "What is Dr. Devinder Singh's qualification?",
    a: 'Dr. Devinder Singh is a BHMS (Pb) qualified Homeopathic Physician.',
  },
  {
    q: 'How can I find directions to the clinic?',
    a: 'Use the Get Directions button to open the clinic location in Google Maps.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-3xl font-semibold text-forest-900 sm:text-4xl lg:text-[2.75rem]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {FAQS.map((item, i) => {
            const open = openIndex === i;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  open ? 'border-forest-800/25 bg-white shadow-md' : 'border-forest-800/10 bg-white/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${i}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-bold text-forest-900 sm:text-base">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-terracotta-500 transition-transform duration-300 ${
                      open ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-panel-${i}`}
                  className={`grid transition-all duration-300 ease-in-out ${
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-mutedtext">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
