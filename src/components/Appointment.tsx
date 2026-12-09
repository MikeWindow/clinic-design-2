import { useState } from 'react';
import { CalendarCheck, Clock, Loader2, Phone, ShieldCheck } from 'lucide-react';
import { Eyebrow } from './Icons';
import { clinic } from '../config';

type Preferences = 'morning' | 'evening';

interface FormValues {
  fullName: string;
  phone: string;
  date: string;
  time: Preferences | '';
  enquiry: string;
}

type Errors = Partial<Record<keyof FormValues, string>>;

const INITIAL: FormValues = { fullName: '', phone: '', date: '', time: '', enquiry: '' };

function todayStr(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function validate(v: FormValues): Errors {
  const e: Errors = {};
  if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.';
  if (!/^[0-9+\-\s()]{7,20}$/.test(v.phone.trim()))
    e.phone = 'Please enter a valid phone number, e.g. 98765 43210.';
  if (!v.date) {
    e.date = 'Please choose a preferred date.';
  } else {
    const d = new Date(`${v.date}T00:00:00`);
    if (d.getDay() === 0) e.date = 'The clinic is closed on Sundays. Please choose another day.';
  }
  if (!v.time) e.time = 'Please choose a preferred time slot.';
  return e;
}

export default function Appointment() {
  const [values, setValues] = useState<FormValues>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  const set = (key: keyof FormValues, val: string) => {
    setValues((v) => ({ ...v, [key]: val }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setServerError(null);
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/rest/v1/appointment_requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          full_name: values.fullName.trim(),
          phone: values.phone.trim(),
          appointment_date: values.date,
          preferred_time: values.time,
          enquiry: values.enquiry.trim() || null,
        }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setSubmitted(values);
      setValues(INITIAL);
    } catch {
      setServerError(
        'We could not save your request right now. Please call the clinic directly to book your visit.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (hasError?: string) =>
    `w-full rounded-xl border bg-ivory/60 px-4 py-3 text-sm text-ink placeholder:text-mutedtext/70 outline-none transition-colors focus:border-forest-800 focus:bg-white focus:ring-2 focus:ring-forest-800/15 ${
      hasError ? 'border-red-400' : 'border-forest-800/15'
    }`;

  const fmtDate = (d: string) => {
    const dt = new Date(`${d}T00:00:00`);
    return dt.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <section id="appointment" className="bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-10">
        <div className="overflow-hidden rounded-[2.5rem] shadow-[0_40px_90px_-40px_rgba(31,64,53,0.55)] ring-1 ring-forest-800/10 lg:grid lg:grid-cols-[1fr_1.1fr]">
          {/* LEFT */}
          <div className="relative overflow-hidden bg-forest-800 p-8 text-ivory sm:p-12">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 organic-blob bg-forest-600/50"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 organic-blob-alt bg-forest-600/40"
              aria-hidden="true"
            />
            <div className="relative">
              <Eyebrow light>Book Appointment</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
                Book Your Consultation
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-sage-200 sm:text-base">
                Plan your visit to Singh Homeopathic Clinic. Share your preferred consultation
                details and contact the clinic to confirm your appointment.
              </p>

              <div className="mt-10 space-y-6">
                <div>
                  <p className="font-display text-xl font-semibold">{clinic.doctor}</p>
                  <p className="mt-1 text-sm text-sage-200">
                    {clinic.qualification} · {clinic.title}
                  </p>
                </div>

                <a href={clinic.phoneHref} className="group flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-sage-200 transition-colors group-hover:bg-terracotta-500 group-hover:text-white">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-widest text-sage-300">
                      Phone
                    </span>
                    <span className="text-lg font-bold">{clinic.phoneDisplay}</span>
                  </span>
                </a>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-sage-200">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-sage-300">
                      Clinic Timings
                    </p>
                    <p className="mt-1 text-sm font-semibold">{clinic.hours.weekdays}</p>
                    <p className="text-sm text-sage-200">{clinic.hours.short[0]}</p>
                    <p className="text-sm text-sage-200">{clinic.hours.short[1]}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="bg-white p-8 sm:p-12">
            {submitted ? (
              <div role="status" className="flex h-full flex-col justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-100 text-forest-800">
                  <CalendarCheck className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
                  Appointment Request Noted
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mutedtext">
                  Please review your preferred details below, then call the clinic to confirm your
                  visit.
                </p>

                <dl className="mt-6 space-y-3 rounded-2xl border border-forest-800/10 bg-ivory/70 p-5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="font-semibold text-mutedtext">Full Name</dt>
                    <dd className="text-right font-bold text-forest-900">{submitted.fullName}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="font-semibold text-mutedtext">Phone</dt>
                    <dd className="text-right font-bold text-forest-900">{submitted.phone}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="font-semibold text-mutedtext">Preferred Date</dt>
                    <dd className="text-right font-bold text-forest-900">{fmtDate(submitted.date)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="font-semibold text-mutedtext">Preferred Time</dt>
                    <dd className="text-right font-bold text-forest-900">
                      {submitted.time === 'morning'
                        ? 'Morning: 10 AM – 2 PM'
                        : 'Evening: 5 PM – 8 PM'}
                    </dd>
                  </div>
                  {submitted.enquiry.trim() && (
                    <div className="flex justify-between gap-4">
                      <dt className="shrink-0 font-semibold text-mutedtext">Enquiry</dt>
                      <dd className="text-right font-bold text-forest-900">{submitted.enquiry}</dd>
                    </div>
                  )}
                </dl>

                <a
                  href={clinic.phoneHref}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-terracotta-500 px-8 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-terracotta-600 hover:shadow-lg"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Clinic to Confirm
                </a>

                <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-mutedtext">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest-800" aria-hidden="true" />
                  Your appointment is confirmed only after direct confirmation from the clinic.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-5 text-xs font-bold uppercase tracking-widest text-terracotta-500 underline-offset-4 hover:underline"
                >
                  Make another request
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <h3 className="font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
                  Request an Appointment
                </h3>
                <p className="mt-2 text-sm text-mutedtext">
                  Fill in your details and the clinic will confirm your slot over the phone.
                </p>

                <div className="mt-7 space-y-5">
                  <div>
                    <label htmlFor="fullName" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-forest-800">
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={values.fullName}
                      onChange={(e) => set('fullName', e.target.value)}
                      className={inputClass(errors.fullName)}
                    />
                    {errors.fullName && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-forest-800">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="98765 43210"
                      value={values.phone}
                      onChange={(e) => set('phone', e.target.value)}
                      className={inputClass(errors.phone)}
                    />
                    {errors.phone && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.phone}</p>}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="date" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-forest-800">
                        Preferred Date
                      </label>
                      <input
                        id="date"
                        type="date"
                        min={todayStr()}
                        value={values.date}
                        onChange={(e) => set('date', e.target.value)}
                        className={inputClass(errors.date)}
                      />
                      {errors.date && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.date}</p>}
                    </div>

                    <div>
                      <label htmlFor="time" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-forest-800">
                        Preferred Time
                      </label>
                      <select
                        id="time"
                        value={values.time}
                        onChange={(e) => set('time', e.target.value)}
                        className={inputClass(errors.time)}
                      >
                        <option value="">Select a slot</option>
                        <option value="morning">Morning: 10 AM – 2 PM</option>
                        <option value="evening">Evening: 5 PM – 8 PM</option>
                      </select>
                      {errors.time && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.time}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiry" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-forest-800">
                      Consultation Enquiry <span className="font-medium normal-case text-mutedtext">(optional)</span>
                    </label>
                    <textarea
                      id="enquiry"
                      rows={3}
                      placeholder="Briefly mention what you would like to discuss"
                      value={values.enquiry}
                      onChange={(e) => set('enquiry', e.target.value)}
                      className={`${inputClass()} resize-none`}
                    />
                  </div>
                </div>

                {serverError && (
                  <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold leading-relaxed text-red-600">
                    {serverError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-800 px-8 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-forest-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending Request…
                    </>
                  ) : (
                    'Request Appointment'
                  )}
                </button>

                <p className="mt-4 text-center text-[0.7rem] leading-relaxed text-mutedtext">
                  Your appointment is confirmed only after direct confirmation from the clinic.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
