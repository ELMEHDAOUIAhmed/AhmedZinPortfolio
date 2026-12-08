import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import SectionShell from './SectionShell';

/** Certificates as a dated list: date, name, issuer. */
const Certificates: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <SectionShell id="certificates" index="05" title={t.certificates.title}>
      <ol className="border-t border-rule">
        {t.certificates.items.map((c) => (
          <li
            key={c.name}
            className="grid grid-cols-1 gap-1 border-b border-rule py-4 sm:grid-cols-9 sm:gap-6"
          >
            <p className="font-mono text-sm text-ink-mute sm:col-span-2">{c.date}</p>
            <p className="sm:col-span-5">{c.name}</p>
            <p className="font-mono text-xs text-ink-mute sm:col-span-2 sm:pt-1 sm:text-right">
              {c.issuer}
            </p>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
};

export default Certificates;
