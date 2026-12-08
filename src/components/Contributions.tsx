import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import SectionHeading from './SectionHeading';
import TechList from './TechList';

const Contributions: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [expanded, setExpanded] = useState<{ [id: string]: boolean }>({});

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="contributions" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading>{t.contributions.title}</SectionHeading>

        <div className="divide-y divide-rule border-b border-rule">
          {t.contributions.projects.map((project) => (
            <article key={project.id} className="py-8 first:pt-0">
              <div className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-4">
                <div className="flex-1 max-w-2xl">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                    {project.name}{' '}
                    <span className="font-mono text-sm font-normal text-ink-mute">v{project.pubVersion}</span>
                  </h3>
                  <p className="mt-2 text-ink-soft leading-relaxed">{project.description}</p>
                  <p className="mt-2 text-sm font-medium">{project.impact}</p>
                </div>
                <div className="flex gap-5 text-sm font-medium">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:text-accent-dark underline underline-offset-4"
                  >
                    pub.dev ↗
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink hover:text-accent underline underline-offset-4 decoration-rule"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-3 max-w-md border-y border-rule divide-x divide-rule">
                {[
                  { label: 'Downloads', value: project.stats.downloads },
                  { label: 'Stars', value: project.stats.stars },
                  { label: 'Forks', value: project.stats.forks },
                ].map((stat) => (
                  <div key={stat.label} className="py-3 px-3 first:pl-0">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-mute">{stat.label}</dt>
                    <dd className="text-xl font-bold tabular-nums">{stat.value}</dd>
                  </div>
                ))}
              </dl>

              <button
                className="mt-5 text-sm font-medium text-ink-soft hover:text-accent"
                onClick={() => toggleExpand(project.id)}
                aria-expanded={!!expanded[project.id]}
              >
                {expanded[project.id] ? `− ${t.contributions.hideDetails}` : `+ ${t.contributions.viewDetails}`}
              </button>

              {expanded[project.id] && (
                <div className="mt-4 max-w-2xl">
                  <TechList items={project.technologies} />
                  <ul className="mt-4 space-y-2 list-disc pl-5 marker:text-accent">
                    {project.enhancements.map((enhancement, index) => (
                      <li key={index} className="text-sm text-ink-soft leading-relaxed">
                        {enhancement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contributions;
