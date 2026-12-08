import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { parseMarkdownText } from '../utils/parseMarkdown';
import SectionShell from './SectionShell';

/** Experience as a dated list: date column, then role, company, summary and stack. */
const Experience: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <SectionShell id="experience" index="02" title={t.experience.title}>
      <ol className="border-t border-rule">
        {t.experience.experiences.map((exp) => (
          <li
            key={exp.id}
            className="grid grid-cols-1 gap-2 border-b border-rule py-8 sm:grid-cols-9 sm:gap-6"
          >
            <p className="font-mono text-sm text-ink-mute sm:col-span-2 sm:pt-1">
              {exp.timeline}
            </p>
            <div className="sm:col-span-7">
              <h3 className="font-display text-xl font-normal leading-tight tracking-tight sm:text-2xl">
                {exp.title}
              </h3>
              <p className="mt-1 text-base text-ink-soft">{parseMarkdownText(exp.company)}</p>
              <p className="mt-4 max-w-[62ch] leading-relaxed text-ink-soft">
                {parseMarkdownText(exp.description)}
              </p>
              {exp.highlights.length > 0 && (
                <ul className="mt-4 max-w-[62ch] list-['–\00a0'] space-y-1 pl-4 leading-relaxed text-ink-soft">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <p className="mt-4 font-mono text-xs text-ink-mute">
                {exp.technologies.join(' · ')}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
};

export default Experience;
