import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { parseMarkdownText } from '../utils/parseMarkdown';

const EMAIL = 'aelmehdaoui@capturedoc.com';

const linkClass =
  'underline decoration-rule decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent';

// Flat, square buttons in ink; no hover colour shift, only the fill darkens.
const buttonClass =
  'inline-block border border-rule bg-ink/[0.04] px-4 py-3 text-ink transition-colors hover:border-ink hover:bg-ink/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink';

const Hero: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  const basePath = import.meta.env.BASE_URL || '/';
  const cvFileName =
    language === 'fr' ? 'ELMEHDAOUI_Ahmed_CV_FR.pdf' : 'ELMEHDAOUI_Ahmed_CV_EN.pdf';
  const cvUrl = `${basePath}assets/${cvFileName}`;

  useEffect(() => {
    if (!showPdfPreview) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setShowPdfPreview(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showPdfPreview]);

  return (
    <>
      <section id="hero" className="bg-paper text-ink">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-32 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-12">
          {/* Portrait, large, beside the text */}
          <figure className="mx-auto w-full max-w-xs lg:col-span-4 lg:col-start-2 lg:max-w-none">
            <img
              src={`${basePath}images/profile1.jpg`}
              alt={t.hero.name}
              width={480}
              height={600}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = `${basePath}dev.png`;
              }}
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>

          <div className="lg:col-span-6">
            <p className="font-mono text-xs tracking-wide text-ink-mute sm:text-sm">
              {t.hero.role} — {t.hero.location}
            </p>

            <h1 className="mt-4 font-display font-normal not-italic uppercase leading-[0.95] tracking-[-0.01em] text-[clamp(2.25rem,6vw,4rem)]">
              <span className="block">{t.hero.firstName}</span>
              <span className="block">{t.hero.lastName}</span>
            </h1>

            <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-ink-soft sm:text-xl">
              {parseMarkdownText(t.hero.aboutText)}
            </p>

            <ul className="mt-10 flex flex-wrap gap-3 font-mono text-xs uppercase tracking-wide">
              <li>
                <button type="button" onClick={() => setShowPdfPreview(true)} className={buttonClass}>
                  {t.hero.buttons.previewCV}
                </button>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className={buttonClass}>
                  {t.hero.buttons.contactMe}
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/ELMEHDAOUIAhmed/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass}
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/ahmed-elmehdaoui-234182278/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass}
                >
                  LinkedIn ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {showPdfPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.hero.modal.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4"
          onClick={() => setShowPdfPreview(false)}
        >
          <div
            className="flex h-[90vh] w-full max-w-5xl flex-col border border-ink bg-paper"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-ink px-4 py-3 font-mono text-sm">
              <span>{t.hero.modal.title}</span>
              <div className="flex items-center gap-6">
                <a href={cvUrl} download={cvFileName} className={linkClass}>
                  {t.hero.modal.downloadButton}
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdfPreview(false)}
                  className={linkClass}
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
            </div>
            <iframe
              src={`${cvUrl}#toolbar=1&navpanes=1&scrollbar=1&page=1&view=FitH`}
              className="w-full flex-1"
              title={t.hero.modal.title}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Hero;
