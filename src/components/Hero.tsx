import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { parseMarkdownText } from '../utils/parseMarkdown';

const EMAIL = 'aelmehdaoui@capturedoc.com';

const linkClass =
  'underline decoration-rule decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent';

// The email link stays in ink on hover too; only the rule darkens.
const emailLinkClass =
  'text-ink underline decoration-rule decoration-1 underline-offset-[6px] transition-colors hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink';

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
        <div className="mx-auto grid max-w-7xl grid-cols-12 gap-x-4 px-5 pb-16 pt-28 sm:gap-x-6 sm:px-8 sm:pb-24 sm:pt-36 lg:gap-x-10 lg:px-12">
          {/* Meta line */}
          <p className="col-span-12 font-mono text-xs tracking-wide text-ink-mute sm:text-sm">
            {t.hero.role} — {t.hero.location}
          </p>

          {/* Name, set large and flush left */}
          <h1 className="col-span-12 mt-6 font-display font-normal not-italic uppercase leading-[0.95] tracking-[-0.01em] text-[clamp(3rem,13.5vw,10.5rem)]">
            <span className="block">{t.hero.firstName}</span>
            <span className="block">{t.hero.lastName}</span>
          </h1>

          {/* Lead and links, offset into the grid */}
          <div className="col-span-12 mt-10 border-t border-ink pt-6 sm:col-span-8 sm:col-start-1 lg:col-span-6 lg:col-start-4 lg:mt-14">
            <p className="max-w-[46ch] text-xl leading-snug text-ink-soft sm:text-2xl">
              {parseMarkdownText(t.hero.aboutText)}
            </p>

            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm">
              <li>
                <button type="button" onClick={() => setShowPdfPreview(true)} className={linkClass}>
                  {t.hero.buttons.previewCV}
                </button>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className={emailLinkClass}>
                  {t.hero.buttons.contactMe}
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/ELMEHDAOUIAhmed/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/ahmed-elmehdaoui-234182278/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  LinkedIn ↗
                </a>
              </li>
            </ul>
          </div>
          {/* Portrait, small, in the margin beside the lead */}
          <figure className="col-span-6 col-start-7 mt-10 sm:col-span-3 sm:col-start-10 sm:border-t sm:border-ink sm:pt-6 lg:col-span-2 lg:col-start-11 lg:mt-14">
            <img
              src={`${basePath}images/profile1.jpg`}
              alt={t.hero.name}
              width={320}
              height={400}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = `${basePath}dev.png`;
              }}
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>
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
