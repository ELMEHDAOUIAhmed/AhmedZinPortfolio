import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import SectionHeading from './SectionHeading';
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
    <section id="showcase" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading>{t.showcase.title}</SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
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
              <h3 className="mt-1 text-lg font-semibold">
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
      </div>
    </section>
  );
};

export default Showcase;
