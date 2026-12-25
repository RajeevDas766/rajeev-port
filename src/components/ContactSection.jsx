import { useEffect, useRef, useState } from 'react';
import { INQUIRY_TOPICS } from '../data/portfolioData';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import { submitInquiry } from '../lib/api';
import Button from './ui/Button';
import Card from './ui/Card';
import Icon from './ui/Icon';

const INITIAL_FORM = {
  name: '',
  email: '',
  topic: 'Freelance project',
  message: '',
};

export default function ContactSection({ profile }) {
  const { ref, visible } = useRevealOnScroll();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const temp = document.createElement('textarea');
        temp.value = profile.email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
    } catch {
      // Clipboard may be restricted in some browser contexts.
    }

    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2200);
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle', message: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitState({ status: 'submitting', message: '' });
    setFieldErrors({});

    try {
      const response = await submitInquiry(form);
      setForm(INITIAL_FORM);
      setSubmitState({
        status: 'success',
        message: response?.data?.message || 'Message received.',
      });
    } catch (error) {
      if (error?.details) {
        setFieldErrors(error.details);
      }
      setSubmitState({
        status: 'error',
        message: error?.message || 'Could not send your message. Please try again.',
      });
    }
  };

  const isSubmitting = submitState.status === 'submitting';

  return (
    <div ref={ref} className={`reveal-section ${visible ? 'is-visible' : ''}`}>
      <Card
        as="section"
        id="contact"
        variant="accentFramed"
        padding="lg"
        className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
      >
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
            Contact
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Let&apos;s build your next MERN or React.js product.
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Available for full-stack developer roles and freelance React.js / Next.js work. Based in {profile.fullLocation}.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <Button
              id="copy-email-btn"
              variant="primary"
              size="lg"
              iconLeft={copied ? 'check' : 'content_copy'}
              onClick={handleCopyEmail}
            >
              {copied ? `Copied: ${profile.email}` : profile.email}
            </Button>
            <span className="sr-only" aria-live="polite">
              {copied ? `Email address ${profile.email} copied to clipboard.` : ''}
            </span>

            <Button
              href={profile.phoneHref}
              variant="chipLow"
              size="lg"
              iconLeft="call"
              className="hover:border-light-on-surface"
            >
              {profile.phone}
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm">
            {profile.quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-gutter-md py-3 rounded bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="font-body text-label-lg text-light-on-surface">
                  {link.label}
                </span>
                <Icon name="arrow_outward" tone="primary" />
              </a>
            ))}
          </div>
        </div>

        {/* Persisted Inquiry Form (POST /api/inquiries) */}
        <Card
          as="form"
          noValidate
          onSubmit={handleSubmit}
          variant="low"
          padding="md"
          className="lg:col-span-6 flex flex-col gap-gutter-md"
        >
          <div>
            <h3 className="font-title text-title-lg text-light-on-surface">Send a Message</h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Validated by the Express API. Stores in MongoDB when configured, or locally in dev mode.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            <div className="flex flex-col gap-1">
              <label htmlFor="inquiry-name" className="font-label text-label-sm text-light-on-surface">
                Name
              </label>
              <input
                id="inquiry-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleFieldChange}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? 'inquiry-name-error' : undefined}
                placeholder="Your name"
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0"
              />
              {fieldErrors.name && (
                <span id="inquiry-name-error" className="font-label text-label-sm text-light-error">
                  {fieldErrors.name}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="inquiry-email" className="font-label text-label-sm text-light-on-surface">
                Email
              </label>
              <input
                id="inquiry-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleFieldChange}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'inquiry-email-error' : undefined}
                placeholder="you@example.com"
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0"
              />
              {fieldErrors.email && (
                <span id="inquiry-email-error" className="font-label text-label-sm text-light-error">
                  {fieldErrors.email}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="inquiry-topic" className="font-label text-label-sm text-light-on-surface">
              Topic
            </label>
            <select
              id="inquiry-topic"
              name="topic"
              value={form.topic}
              onChange={handleFieldChange}
              aria-invalid={Boolean(fieldErrors.topic)}
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0"
            >
              {INQUIRY_TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
            {fieldErrors.topic && (
              <span className="font-label text-label-sm text-light-error">{fieldErrors.topic}</span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="inquiry-message" className="font-label text-label-sm text-light-on-surface">
              Message
            </label>
            <textarea
              id="inquiry-message"
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={handleFieldChange}
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={fieldErrors.message ? 'inquiry-message-error' : undefined}
              placeholder="Share project scope, timeline, or role details..."
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0 resize-y"
            />
            {fieldErrors.message && (
              <span id="inquiry-message-error" className="font-label text-label-sm text-light-error">
                {fieldErrors.message}
              </span>
            )}
          </div>

          {submitState.status === 'success' && (
            <div
              role="status"
              aria-live="polite"
              className="rounded bg-light-surface-variant border border-light-primary text-light-primary px-3 py-2 font-label text-label-sm flex items-center gap-gutter-xs"
            >
              <Icon name="check_circle" size="sm" />
              <span>{submitState.message}</span>
            </div>
          )}

          {submitState.status === 'error' && (
            <div
              role="alert"
              className="rounded bg-light-error-container border border-light-error text-light-on-error-container px-3 py-2 font-label text-label-sm flex items-center gap-gutter-xs"
            >
              <Icon name="error" size="sm" />
              <span>{submitState.message}</span>
            </div>
          )}

          <div className="flex justify-end">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={isSubmitting}
              iconLeft={isSubmitting ? undefined : 'send'}
              className="w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {isSubmitting ? 'Sending…' : 'Send Message'}
            </Button>
          </div>
        </Card>
      </Card>
    </div>
  );
}
