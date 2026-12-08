import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { parseMarkdownText } from '../utils/parseMarkdown';
import SectionShell from './SectionShell';

/** Talks as dated rows, same rhythm as Experience, with event photos below. */
const Speaking: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const basePath = import.meta.env.BASE_URL || '/';

  return (
    <SectionShell id="speaking" index="03" title={t.speaking.title}>
      <ol className="border-t border-rule">
        {t.speaking.talks.map((talk) => (
          <li
            key={talk.id}
            className="grid grid-cols-1 gap-2 border-b border-rule py-8 sm:grid-cols-9 sm:gap-6"
          >
            <div className="font-mono text-sm text-ink-mute sm:col-span-2 sm:pt-1">
              <p>{talk.date}</p>
              <p className="mt-1">{talk.venue}</p>
            </div>
            <div className="sm:col-span-7">
              <p className="font-mono text-xs text-ink-mute">{talk.event}</p>
              <h3 className="mt-1 font-display text-xl font-normal leading-tight tracking-tight sm:text-2xl">
                {talk.title}
              </h3>
              <p className="mt-1 text-base text-ink-soft">{talk.coSpeakers}</p>
              <p className="mt-4 max-w-[62ch] leading-relaxed text-ink-soft">
                {parseMarkdownText(talk.description)}
              </p>
              <p className="mt-4 font-mono text-xs text-ink-mute">{talk.topics.join(' · ')}</p>
            </div>

            {talk.photos.length > 0 && (
              <ul className="mt-6 grid grid-cols-2 gap-2 sm:col-span-9 sm:grid-cols-4 sm:gap-3">
                {talk.photos.map((photo, i) => (
                  <li
                    key={photo.src}
                    className={i === 0 ? 'col-span-2 row-span-2' : 'aspect-[3/2]'}
                  >
                    <img
                      src={`${basePath}images/speaking/${photo.src}`}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </SectionShell>
  );
};

export default Speaking;
