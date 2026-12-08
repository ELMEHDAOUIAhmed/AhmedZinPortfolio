import React from 'react';

// Plain, comma-free list of technologies set in mono, separated by a middot.
const TechList: React.FC<{ items: string[]; className?: string }> = ({ items, className = '' }) => (
  <p className={`font-mono text-xs leading-relaxed text-ink-mute ${className}`}>
    {items.join(' · ')}
  </p>
);

export default TechList;
