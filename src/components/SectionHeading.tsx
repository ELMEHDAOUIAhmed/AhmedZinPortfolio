import React from 'react';

// Left-aligned heading with a hairline rule above it.
const SectionHeading: React.FC<{ children: React.ReactNode; aside?: React.ReactNode }> = ({ children, aside }) => (
  <div className="border-t border-ink pt-4 mb-10 sm:mb-14 flex items-baseline justify-between gap-6">
    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{children}</h2>
    {aside}
  </div>
);

export default SectionHeading;
