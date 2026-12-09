import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LeafMark } from './Icons';
import { clinic } from '../config';

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'About Doctor', id: 'about' },
  { label: 'Treatments', id: 'treatments' },
  { label: 'Our Approach', id: 'approach' },
  { label: 'Book Appointment', id: 'appointment' },
  { label: 'Timings', id: 'timings' },
  { label: 'Contact', id: 'contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      window.setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ivory/95 shadow-[0_1px_0_0_rgba(31,64,53,0.08),0_8px_30px_-12px_rgba(31,64,53,0.25)] backdrop-blur' : 'bg-ivory/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7.5xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => go('home')}
          className="flex items-center gap-3 text-left"
          aria-label="Go to home section"
        >
          <LeafMark className="h-10 w-10 shrink-0" />
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-wide text-forest-800">SINGH</span>
            <span className="block text-[0.6rem] font-bold uppercase tracking-[0.28em] text-mutedtext">
              Homeopathic Clinic
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className="text-[0.82rem] font-semibold text-ink/80 transition-colors hover:text-forest-800"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => go('appointment')}
            className="rounded-full bg-forest-800 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-forest-700 hover:shadow-md"
          >
            Book a Visit
          </button>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest-800/15 text-forest-800 xl:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-forest-800/10 bg-ivory px-4 pb-6 pt-2 shadow-lg xl:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="rounded-xl px-3 py-3 text-left text-[0.95rem] font-semibold text-ink transition-colors hover:bg-sage-100 hover:text-forest-800"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => go('appointment')}
              className="mt-3 rounded-full bg-forest-800 px-6 py-3.5 text-sm font-bold text-white"
            >
              Book a Visit
            </button>
            <a
              href={clinic.phoneHref}
              className="mt-2 rounded-full border border-forest-800/20 px-6 py-3.5 text-center text-sm font-bold text-forest-800"
              onClick={() => setOpen(false)}
            >
              Call {clinic.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
