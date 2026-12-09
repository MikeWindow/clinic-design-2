import { CalendarX2, Clock, Phone } from 'lucide-react';
import { Eyebrow } from './Icons';
import { clinic } from '../config';

export default function Timings() {
  return (
    <section id="timings" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Eyebrow>Visit the Clinic</Eyebrow>
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold text-forest-900 sm:text-4xl lg:text-[2.75rem]">
            Clinic Hours
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-ivory p-8 shadow-[0_20px_55px_-35px_rgba(31,64,53,0.5)] ring-1 ring-forest-800/10 sm:p-12">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 organic-blob bg-sage-100"
              aria-hidden="true"
            />
            <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-800 text-ivory">
              <Clock className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className="relative mt-6 text-sm font-bold uppercase tracking-[0.2em] text-sage-600">
              Monday – Saturday
            </h3>
            <div className="relative mt-6 space-y-5">
              <div className="flex items-center justify-between border-b border-forest-800/10 pb-5">
                <p className="text-sm font-semibold text-mutedtext">Morning Session</p>
                <p className="font-display text-lg font-semibold text-forest-900 sm:text-xl">
                  {clinic.hours.morning}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-mutedtext">Evening Session</p>
                <p className="font-display text-lg font-semibold text-forest-900 sm:text-xl">
                  {clinic.hours.evening}
                </p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-forest-800 p-8 text-ivory shadow-[0_20px_55px_-30px_rgba(31,64,53,0.7)] sm:p-12">
            <div
              className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 organic-blob-alt bg-forest-600/50"
              aria-hidden="true"
            />
            <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-sage-200">
              <CalendarX2 className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className="relative mt-6 text-sm font-bold uppercase tracking-[0.2em] text-sage-300">
              Sunday
            </h3>
            <p className="relative mt-6 font-display text-3xl font-semibold tracking-wide sm:text-4xl">
              CLOSED
            </p>
            <p className="relative mt-3 text-sm text-sage-200">
              Weekly holiday. Please plan your visit between Monday and Saturday.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href={clinic.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta-500 px-8 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-terracotta-600 hover:shadow-lg"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Before Visiting
          </a>
        </div>
      </div>
    </section>
  );
}
