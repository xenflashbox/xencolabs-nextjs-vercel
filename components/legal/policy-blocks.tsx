import React from 'react';

/** Typographic building blocks shared by the Privacy Policy and the Terms and Conditions. */

export function PolicySection({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

export function PolicySub({ children }: { children: React.ReactNode }) {
  return <h3 className="text-xl font-medium mt-6 mb-2">{children}</h3>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{children}</p>;
}

export function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="text-blue-600 hover:text-blue-500 underline">
      {children}
    </a>
  );
}

export function PolicyPage({ title, effectiveDate, intro, children }: { title: string; effectiveDate: string; intro?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-center">{title}</h1>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-12">Effective Date: {effectiveDate}</p>
        {intro}
        <div className="max-w-none space-y-12">{children}</div>
      </div>
    </section>
  );
}
