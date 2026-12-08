import React from 'react';

interface SectionShellProps {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}

/**
 * Asymmetric editorial section: a narrow left column holds the index and
 * title, the wide right column holds the content. Hairline rule on top.
 */
const SectionShell: React.FC<SectionShellProps> = ({ id, index, title, children }) => (
  <section id={id} className="scroll-mt-20 bg-paper text-ink">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 gap-y-8 border-t border-ink py-14 sm:py-20 xl:grid-cols-12 xl:gap-x-10">
        <header className="xl:col-span-3">
          <p className="font-mono text-xs tracking-wide text-ink-mute">{index}</p>
          <h2 className="mt-2 font-display text-3xl font-normal leading-none tracking-tight sm:text-4xl xl:text-3xl hyphens-manual">
            {title}
          </h2>
        </header>
        <div className="xl:col-span-9">{children}</div>
      </div>
    </div>
  </section>
);

export default SectionShell;
