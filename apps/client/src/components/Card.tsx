import type { ReactNode } from 'react';

export function Card({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="p-5 card-glass">
      <h3 className="text-xl font-extrabold mb-3 text-slate-100">{title}</h3>
      {children}
    </section>
  );
}
