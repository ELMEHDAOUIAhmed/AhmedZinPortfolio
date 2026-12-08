import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { acknowledgments, DEFAULT_PROFILE_IMAGE } from '../data/acknowledgments';
import SectionShell from './SectionShell';

const Acknowledgments: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <SectionShell id="acknowledgments" index="09" title={t.acknowledgments.title}>

        <p className="max-w-[65ch] text-ink-soft leading-relaxed">{t.acknowledgments.academicIntegrityText}</p>

        <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-rule">
          {acknowledgments.map((person) => (
            <li key={person.id} className="py-6 border-b border-rule flex gap-4">
              <img
                src={person.profileImage || DEFAULT_PROFILE_IMAGE}
                alt=""
                className="w-12 h-12 rounded-full object-cover grayscale flex-shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = DEFAULT_PROFILE_IMAGE;
                }}
              />
              <div>
                <a
                  href={person.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:text-accent transition-colors"
                >
                  {person.name} <span aria-hidden="true">↗</span>
                </a>
                <p className="mt-1 text-sm text-ink-soft leading-relaxed">{person.contribution[language]}</p>
              </div>
            </li>
          ))}
        </ul>
    </SectionShell>
  );
};

export default Acknowledgments;
