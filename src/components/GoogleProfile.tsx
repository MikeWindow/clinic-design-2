import { MapPin, Navigation, Phone } from 'lucide-react';
import { Eyebrow } from './Icons';
import { clinic } from '../config';

export default function GoogleProfile() {
  return (
    <section id="google-profile" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <Eyebrow>Google Business Profile</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-semibold text-forest-900 sm:text-4xl lg:text-[2.75rem]">
            Find Us on Google
          </h2>
          <p className="mt-4 text-base text-mutedtext sm:text-lg">
            Visit Singh Homeopathic Clinic in New Model Town, Ludhiana.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-[2rem] border border-forest-800/10 shadow-[0_30px_70px_-40px_rgba(31,64,53,0.5)] lg:grid lg:grid-cols-[1fr_1.15fr]">
          {/* Profile card */}
          <div className="relative bg-ivory p-8 sm:p-12">
            <div className="flex items-center gap-3">
              <span className="font-display text-2xl font-semibold tracking-tight">
                <span className="text-[#4285F4]">G</span>
                <span className="text-[#EA4335]">o</span>
                <span className="text-[#FBBC05]">o</span>
                <span className="text-[#4285F4]">g</span>
                <span className="text-[#34A853]">l</span>
                <span className="text-[#EA4335]">e</span>
              </span>
              <span className="rounded-full bg-sage-100 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-sage-600">
                Business Profile
              </span>
            </div>

            <div className="mt-8">
              <h3 className="font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
                {clinic.name}
              </h3>
              <p className="mt-2 text-sm font-semibold text-terracotta-500">
                {clinic.doctor} · {clinic.title}
              </p>
            </div>

            <div className="mt-8 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-forest-800" strokeWidth={1.6} aria-hidden="true" />
                <p className="leading-relaxed text-ink">
                  {clinic.address.line1}
                  <br />
                  {clinic.address.line2}
                  <br />
                  {clinic.address.line3}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-forest-800" strokeWidth={1.6} aria-hidden="true" />
                <a href={clinic.phoneHref} className="font-bold text-forest-800 hover:underline">
                  {clinic.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={clinic.maps.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-800 px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-forest-700 hover:shadow-md"
              >
                View on Google
              </a>
              <a
                href={clinic.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-forest-800/20 px-7 py-3.5 text-sm font-bold text-forest-800 transition-all hover:border-forest-800 hover:bg-white"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="min-h-[20rem] bg-sage-100 lg:min-h-0">
            <iframe
              title="Google Maps location of Singh Homeopathic Clinic, Ludhiana"
              src={clinic.maps.embedUrl}
              className="h-full min-h-[20rem] w-full border-0 lg:min-h-[34rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
