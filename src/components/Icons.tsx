import { Leaf } from 'lucide-react';

export function LeafMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-forest-800 text-ivory ${className}`}
      aria-hidden="true"
    >
      <Leaf className="h-1/2 w-1/2" strokeWidth={1.75} />
    </span>
  );
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] ${
        light ? 'text-sage-300' : 'text-terracotta-500'
      }`}
    >
      <span className={`h-px w-6 ${light ? 'bg-sage-300' : 'bg-terracotta-500'}`} aria-hidden="true" />
      {children}
    </p>
  );
}
