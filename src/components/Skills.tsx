import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { parseMarkdownText } from '../utils/parseMarkdown';
import SectionShell from './SectionShell';

/** The single About section: the longer story, then skills as a plain index. */
const Skills: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <SectionShell id="about" index="01" title={t.skills.aboutMe.title}>
      <p className="max-w-[62ch] text-lg leading-relaxed text-ink-soft sm:text-xl">
        {parseMarkdownText(t.skills.aboutMe.text)}
      </p>

      <h3 className="mt-14 font-mono text-xs tracking-wide text-ink-mute">{t.skills.title}</h3>
      <dl className="mt-4 border-t border-rule">
        {Object.entries(t.skills.categories).map(([key, category]) => (
          <div
            key={key}
            className="grid grid-cols-1 gap-1 border-b border-rule py-4 sm:grid-cols-9 sm:gap-6"
          >
            <dt className="text-sm font-semibold sm:col-span-3">{category.title}</dt>
            <dd className="font-mono text-sm text-ink-soft sm:col-span-6">
              {category.skills.join(' · ')}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-14 grid grid-cols-1 gap-12 sm:grid-cols-9 sm:gap-6">
        <div className="sm:col-span-6">
          <h3 className="font-mono text-xs tracking-wide text-ink-mute">{t.skills.educationTitle}</h3>
          <ol className="mt-4 border-t border-rule">
            {t.skills.education.map((e) => (
              <li key={e.degree} className="grid grid-cols-1 gap-1 border-b border-rule py-4 sm:grid-cols-6 sm:gap-6">
                <p className="font-mono text-sm text-ink-mute sm:col-span-2">{e.period}</p>
                <p className="text-sm sm:col-span-4">
                  <span className="font-semibold">{e.degree}</span>
                  {e.school && <span className="text-ink-soft">, {e.school}</span>}
                </p>
              </li>
            ))}
          </ol>

          <h3 className="mt-12 font-mono text-xs tracking-wide text-ink-mute">
            {t.skills.certificatesTitle}
          </h3>
          <p className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-y border-rule py-4 text-sm">
            <span>{t.skills.certificatesText}</span>
            <a
              href="https://www.linkedin.com/in/elmehdaoui-ahmed/details/certifications/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {t.skills.certificatesLink} ↗
            </a>
          </p>
        </div>
        <div className="sm:col-span-3">
          <h3 className="font-mono text-xs tracking-wide text-ink-mute">{t.skills.spokenTitle}</h3>
          <ul className="mt-4 border-t border-rule">
            {t.skills.spoken.map((l) => (
              <li key={l} className="border-b border-rule py-4 text-sm">{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </SectionShell>
  );
};

export default Skills;
