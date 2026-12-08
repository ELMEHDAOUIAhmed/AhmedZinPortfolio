import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { ContactForm } from '../types';
import SectionHeading from './SectionHeading';

const Contact: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const triggerMailtoFallback = (name: string, message: string) => {
    const mailtoUrl = `mailto:elmehdaoui.ahmed77@gmail.com?subject=Contact%20from%20Portfolio%20(${encodeURIComponent(name)})&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setStatusMessage('Please fill in all fields');
      return;
    }

    setStatus('sending');
    setStatusMessage('');

    if (!isSupabaseConfigured) {
      triggerMailtoFallback(formData.name.trim(), formData.message.trim());
      setStatus('success');
      setStatusMessage('Opening your email client to send the message...');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => {
        setStatus('idle');
        setStatusMessage('');
      }, 5000);
      return;
    }

    try {
      // Save to Supabase
      const { data, error } = await supabase
        .from('portfolio_contact_me')
        .insert([
          {
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
          }
        ])
        .select();

      if (error) {
        console.error('Supabase error:', error);
        setStatus('error');
        setStatusMessage('Database write blocked. Opening mail client fallback...');
        triggerMailtoFallback(formData.name.trim(), formData.message.trim());
        return;
      }

      console.log('Success - Database:', data);
      setStatus('success');
      setStatusMessage('Message sent successfully! We will get back to you shortly.');
      setFormData({ name: '', email: '', message: '' });

      // Reset status after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setStatusMessage('');
      }, 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
      setStatusMessage('Network request blocked. Opening mail client fallback...');
      triggerMailtoFallback(formData.name.trim(), formData.message.trim());

      // Reset status after error to allow retry
      setTimeout(() => {
        setStatus('idle');
        setStatusMessage('');
      }, 7000);
    }
  };


  const fieldClass =
    'w-full px-0 py-2 bg-transparent border-0 border-b border-ink/40 text-ink placeholder:text-ink-mute focus:outline-none focus:ring-0 focus:border-accent transition-colors';
  const labelClass = 'block font-mono text-xs uppercase tracking-wider text-ink-mute mb-1';

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading>{t.contact.title}</SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-lg text-ink-soft leading-relaxed">{t.contact.subtitle}</p>
            <a
              href="mailto:elmehdaoui.ahmed77@gmail.com"
              className="mt-4 inline-block font-medium text-accent hover:text-accent-dark underline underline-offset-4"
            >
              elmehdaoui.ahmed77@gmail.com
            </a>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="name" className={labelClass}>
                  {t.contact.form.name}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={fieldClass}
                  placeholder={t.contact.form.placeholders.name}
                />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  {t.contact.form.email}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={fieldClass}
                  placeholder={t.contact.form.placeholders.email}
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>
                {t.contact.form.message}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className={`${fieldClass} resize-none`}
                placeholder={t.contact.form.placeholders.message}
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="bg-ink text-paper hover:bg-accent disabled:bg-ink-mute disabled:cursor-not-allowed font-medium px-6 py-3 transition-colors"
              >
                {status === 'sending' ? t.contact.form.sending : `${t.contact.form.submit} →`}
              </button>

              <p role="status" aria-live="polite" className="text-sm">
                {status === 'success' && <span>{statusMessage || t.contact.success}</span>}
                {status === 'error' && <span className="text-accent">{statusMessage || t.contact.error}</span>}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;