import { MapPin, Navigation, Phone, Clock } from 'lucide-react';
import { clinic } from '../config';

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-forest-800 py-20 text-ivory sm:py-28">
      <div
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 organic-blob bg-forest-600/40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 organic-blob-alt bg-forest-600/30"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7.5xl px-4 text-center sm:px-6 lg:px-10">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl lg:text-[2.75rem]">
          Let&apos;s Connect
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-sage-200 sm:text-base">
          For consultation enquiries and clinic information, contact Singh Homeopathic Clinic.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-8">
          <a
            href={clinic.phoneHref}
            className="group rounded-3xl bg-white/5 p-8 ring-1 ring-white/10 transition-all hover:bg-white/10"
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-500/20 text-terracotta-400 transition-colors group-hover:bg-terracotta-500 group-hover:text-white">
              <Phone className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-sage-300">Phone</h3>
            <p className="mt-2 font-display text-xl font-semibold">{clinic.phoneDisplay}</p>
          </a>

          <div className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-500/20 text-terracotta-400">
              <MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-sage-300">Location</h3>
            <p className="mt-2 text-sm leading-relaxed text-ivory/90">{clinic.address.short}</p>
          </div>

          <div className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-500/20 text-terracotta-400">
              <Clock className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-sage-300">Timings</h3>
            <p className="mt-2 text-sm font-semibold">Monday – Saturday</p>
            <p className="text-sm text-sage-200">{clinic.hours.short[0]}</p>
            <p className="text-sm text-sage-200">{clinic.hours.short[1]}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={clinic.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta-500 px-8 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-terracotta-600 hover:shadow-lg"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Clinic
          </a>
          <a
            href={clinic.maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/25 px-8 py-4 text-sm font-bold text-ivory transition-all hover:border-ivory hover:bg-white/10"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
