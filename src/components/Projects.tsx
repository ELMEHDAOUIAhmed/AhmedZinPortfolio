import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { parseMarkdownText } from '../utils/parseMarkdown';
import SectionShell from './SectionShell';

/** Projects as an indexed list: number, name with source link, summary and stack. */
const Projects: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <SectionShell id="projects" index="04" title={t.projects.title}>
      <ol className="border-t border-rule">
        {t.projects.projects.map((project, i) => (
          <li
            key={project.id}
            className="grid grid-cols-1 gap-2 border-b border-rule py-8 sm:grid-cols-9 sm:gap-6"
          >
            <p className="font-mono text-sm text-ink-mute sm:col-span-2 sm:pt-1">
              {String(i + 1).padStart(2, '0')}
            </p>
            <div className="sm:col-span-7">
              {project.client && (
                <p className="font-mono text-xs text-ink-mute">{project.client}</p>
              )}
              <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-xl font-normal leading-tight tracking-tight sm:text-2xl">
                  {project.name}
                </h3>
                <div className="flex flex-wrap gap-x-6 gap-y-1">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {t.projects.buy} ↗
                    </a>
                  )}
                  {project.appUrl && (
                    <a
                      href={project.appUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {t.projects.openApp} ↗
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {t.projects.source} ↗
                    </a>
                  )}
                </div>
              </div>
              <p className="mt-3 max-w-[62ch] leading-relaxed text-ink-soft">
                {parseMarkdownText(project.description)}
              </p>
              {project.highlights && project.highlights.length > 0 && (
                <ul className="mt-4 max-w-[62ch] list-['–\00a0'] space-y-1 pl-4 leading-relaxed text-ink-soft">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <p className="mt-4 font-mono text-xs text-ink-mute">
                {project.technologies.join(' · ')}
              </p>
              {project.image && (
                <a
                  href={project.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block border border-rule focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <img
                    src={`${import.meta.env.BASE_URL}${project.image.src}`}
                    alt={project.image.alt}
                    width={1440}
                    height={900}
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
};

export default Projects;
