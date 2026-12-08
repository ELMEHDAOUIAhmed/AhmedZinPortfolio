import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import SectionShell from './SectionShell';
import TechList from './TechList';

const Showcase: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const getImageUrl = (imagePath: string) => {
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    }
    const basePath = import.meta.env.BASE_URL || '/';
    return `${basePath}${imagePath.replace(/^\//, '')}`;
  };

  return (
    <SectionShell id="showcase" index="05" title={t.showcase.title}>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {t.showcase.portfolios.map((portfolio) => (
            <article key={portfolio.id} className="group">
              <a
                href={portfolio.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block border border-rule overflow-hidden"
              >
                <img
                  src={getImageUrl(portfolio.image)}
                  alt={`Screenshot of ${portfolio.name}`}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = getImageUrl('dev.png');
                  }}
                  className="w-full aspect-[16/10] object-cover"
                />
              </a>

              <p className="mt-4 font-mono text-xs uppercase tracking-wider text-ink-mute">
                {portfolio.category}
              </p>
              <h3 className="mt-1 text-lg">
                <a
                  href={portfolio.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group-hover:text-accent transition-colors"
                >
                  {portfolio.name} <span aria-hidden="true">↗</span>
                </a>
              </h3>
              <p className="mt-2 text-sm text-ink-soft leading-relaxed">{portfolio.description}</p>
              <TechList items={portfolio.technologies} className="mt-3" />
            </article>
          ))}
        </div>
    </SectionShell>
  );
};

export default Showcase;
