import { CalendarCheck, Phone } from 'lucide-react';
import { clinic } from '../config';

export default function MobileActionBar() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-forest-800/10 bg-ivory/95 shadow-[0_-8px_30px_-12px_rgba(31,64,53,0.3)] backdrop-blur sm:hidden">
      <a
        href={clinic.phoneHref}
        className="flex items-center justify-center gap-2 py-4 text-sm font-bold text-forest-800"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call Now
      </a>
      <button
        type="button"
        onClick={() => go('appointment')}
        className="flex items-center justify-center gap-2 bg-forest-800 py-4 text-sm font-bold text-white"
      >
        <CalendarCheck className="h-4 w-4" aria-hidden="true" />
        Book Appointment
      </button>
    </div>
  );
}
