import { CalendarCheck, Phone } from 'lucide-react';
import { Eyebrow } from './Icons';
import { clinic } from '../config';

const HERO_IMG =
  'https://images.pexels.com/photos/6694181/pexels-photo-6694181.jpeg?auto=compress&cs=tinysrgb&w=1200';
const HERO_IMG_ALT =
  'Homeopathic medicine bottles with dried herbs on a white surface, representing natural homeopathic care';

export default function Hero() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative overflow-hidden bg-ivory pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      <div
        className="pointer-events-none absolute -top-32 -right-40 h-[34rem] w-[34rem] organic-blob bg-sage-100/70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-48 h-[30rem] w-[30rem] organic-blob-alt bg-cream"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7.5xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-10">
        <div>
          <Eyebrow>Welcome to Singh Homeopathic Clinic</Eyebrow>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.12] text-forest-900 sm:text-5xl lg:text-[3.6rem]">
            Thoughtful Homeopathic Care for a&nbsp;Healthier You
          </h1>
          <p className="mt-5 font-display text-xl italic text-terracotta-500 sm:text-2xl">
            Meet {clinic.doctor}
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-mutedtext sm:text-lg">
            Personalized homeopathic consultation in Ludhiana, with over 21 years of professional
            experience and a patient-focused approach.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => go('appointment')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-800 px-8 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-forest-700 hover:shadow-lg"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book an Appointment
            </button>
            <a
              href={clinic.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-forest-800/20 bg-white/60 px-8 py-4 text-sm font-bold text-forest-800 transition-all hover:border-forest-800 hover:bg-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call the Clinic
            </a>
          </div>

          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-sage-600">
            <span>BHMS (Pb)</span>
            <span className="h-1 w-1 rounded-full bg-terracotta-500" aria-hidden="true" />
            <span>21+ Years Experience</span>
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            className="absolute -inset-4 organic-blob-alt bg-sage-200/60 sm:-inset-6"
            aria-hidden="true"
          />
          <div className="organic-blob relative overflow-hidden shadow-xl ring-1 ring-forest-800/10">
            <img
              src={HERO_IMG}
              alt={HERO_IMG_ALT}
              className="h-[24rem] w-full object-cover sm:h-[30rem] lg:h-[34rem]"
              loading="eager"
            />
          </div>

          <div className="absolute -bottom-6 left-1/2 w-[17rem] -translate-x-1/2 rounded-2xl border border-forest-800/10 bg-white/95 p-4 shadow-xl backdrop-blur sm:left-auto sm:right-0 sm:translate-x-6 lg:-right-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-100 font-display text-lg font-semibold text-forest-800">
                DS
              </span>
              <div className="leading-tight">
                <p className="text-sm font-bold text-forest-900">{clinic.doctor}</p>
                <p className="text-xs font-semibold text-mutedtext">{clinic.qualification}</p>
                <p className="text-xs text-mutedtext">{clinic.title}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
