import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Send,
  Smartphone,
} from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SocialIcon } from './SocialIcons';

const initialForm = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | sent | fallback | error
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const buildMailtoLink = () => {
    const recipient = siteConfig.contact.emailPlaceholder;
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject.trim()}`);
    const body = encodeURIComponent(
      `From: ${formData.fullName.trim()} (${formData.email.trim()})\n\n${formData.message.trim()}`
    );
    return `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  const handleCopyMessage = async () => {
    const formatted = `Name: ${formData.fullName}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\n${formData.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const endpoint =
      siteConfig.contact.formEndpoint?.trim() ||
      `https://formsubmit.co/ajax/${siteConfig.contact.emailPlaceholder}`;

    setStatus('submitting');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          _subject: `[Portfolio Inquiry] ${formData.subject.trim()}`,
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          _captcha: 'false',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Submission failed');
      }

      setStatus('sent');
      setStatusMessage(
        'Thank you! Your message has been sent successfully to Krisha. You will receive a reply via email soon.'
      );
      setFormData(initialForm);
    } catch {
      setStatus('error');
      setStatusMessage(
        'We could not send your message directly right now. Please click below to send it through your email app or copy your message.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="section-midnight py-24 lg:py-28 relative border-t border-[#1C3048]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 md:mb-14 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[2px] w-7 bg-[#8FA8C3]" aria-hidden="true" />
              <span className="font-ui text-xs uppercase tracking-[0.2em] text-[#8FA8C3] font-semibold">
                09 · Contact Me
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F6F8] leading-tight">
              Let’s Connect &amp; Collaborate
            </h2>
            <p className="text-description mt-3.5 text-base sm:text-[17px] text-[#C7D0DA]">
              Open to academic collaborations, software development inquiries, research partnerships,
              and technology speaking engagements.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Contact Information & Social Placeholders */}
          <Reveal className="lg:col-span-5" delay={60}>
            <div className="rounded-3xl bg-[#1C3048] border border-[#C7D0DA]/15 p-5 sm:p-8 space-y-6 shadow-xl">
              <div>
                <h3 className="font-display text-xl font-bold text-[#F4F6F8]">Direct Channels</h3>
                <p className="text-description mt-1.5 text-sm text-[#C7D0DA]">
                  Reach out directly via email or connect through any of my social profiles below.
                </p>
              </div>

              {/* Direct Contact Details */}
              <div className="space-y-3">
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#101C2C]/65 border border-[#C7D0DA]/15">
                  <div className="w-10 h-10 rounded-xl bg-[#8FA8C3]/15 border border-[#8FA8C3]/30 flex items-center justify-center text-[#8FA8C3] shrink-0">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-ui text-[11px] uppercase tracking-wider text-[#8FA8C3]">
                      Mobile Number
                    </p>
                    <a
                      href={`tel:${siteConfig.personalInfo.contactNumber}`}
                      className="text-sm font-semibold text-[#F4F6F8] hover:text-[#8FA8C3] transition-colors"
                    >
                      {siteConfig.personalInfo.contactNumber}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#101C2C]/65 border border-[#C7D0DA]/15">
                  <div className="w-10 h-10 rounded-xl bg-[#8FA8C3]/15 border border-[#8FA8C3]/30 flex items-center justify-center text-[#8FA8C3] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-ui text-[11px] uppercase tracking-wider text-[#8FA8C3]">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.emailPlaceholder}`}
                      className="text-sm font-semibold text-[#F4F6F8] hover:text-[#8FA8C3] transition-colors break-all"
                    >
                      {siteConfig.contact.emailPlaceholder}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#101C2C]/65 border border-[#C7D0DA]/15">
                  <div className="w-10 h-10 rounded-xl bg-[#8FA8C3]/15 border border-[#8FA8C3]/30 flex items-center justify-center text-[#8FA8C3] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-ui text-[11px] uppercase tracking-wider text-[#8FA8C3]">
                      Academic Affiliation
                    </p>
                    <p className="text-sm font-semibold text-[#F4F6F8]">
                      {siteConfig.brand.affiliation}
                    </p>
                    <p className="text-xs text-[#C7D0DA]">{siteConfig.brand.location}</p>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="pt-2">
                <p className="font-ui text-[11px] uppercase tracking-wider text-[#8FA8C3] mb-3">
                  Social Profiles
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  {siteConfig.contact.socials
                    .filter((s) => s.id !== 'email')
                    .map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#101C2C]/55 border border-[#C7D0DA]/15 hover:border-[#8FA8C3] hover:bg-[#101C2C] transition-all"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-[#8FA8C3]">
                            <SocialIcon id={social.id} className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#F4F6F8]">{social.label}</p>
                            <p className="text-xs font-ui text-[#C7D0DA]/80 truncate">
                              {social.handle}
                            </p>
                          </div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-[#8FA8C3] group-hover:text-[#F4F6F8] shrink-0 transition-colors" />
                      </a>
                    ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Contact Form */}
          <Reveal className="lg:col-span-7" delay={120}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl bg-[#1C3048] border border-[#C7D0DA]/15 p-7 sm:p-8 space-y-5 shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                <h3 className="font-display text-xl font-bold text-[#F4F6F8]">Send a Message</h3>
                <span className="font-ui text-[11px] text-[#8FA8C3]">All fields required</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-ui uppercase tracking-wider text-[#C7D0DA] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g., Juan Dela Cruz"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full px-4 py-3 rounded-xl bg-[#101C2C] border border-[#C7D0DA]/25 text-sm text-[#F4F6F8] placeholder:text-[#8FA8C3]/65 focus:outline-none focus:border-[#8FA8C3] focus:ring-2 focus:ring-[#8FA8C3]/25 transition-all"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#C7D0DA] underline decoration-[#8FA8C3]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-ui uppercase tracking-wider text-[#C7D0DA] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g., name@institution.edu"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-4 py-3 rounded-xl bg-[#101C2C] border border-[#C7D0DA]/25 text-sm text-[#F4F6F8] placeholder:text-[#8FA8C3]/65 focus:outline-none focus:border-[#8FA8C3] focus:ring-2 focus:ring-[#8FA8C3]/25 transition-all"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#C7D0DA] underline decoration-[#8FA8C3]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-ui uppercase tracking-wider text-[#C7D0DA] mb-2"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration, academic inquiry, or speaking request"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full px-4 py-3 rounded-xl bg-[#101C2C] border border-[#C7D0DA]/25 text-sm text-[#F4F6F8] placeholder:text-[#8FA8C3]/65 focus:outline-none focus:border-[#8FA8C3] focus:ring-2 focus:ring-[#8FA8C3]/25 transition-all"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-[#C7D0DA] underline decoration-[#8FA8C3]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-ui uppercase tracking-wider text-[#C7D0DA] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share details about your project, research topic, or inquiry..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-4 py-3 rounded-xl bg-[#101C2C] border border-[#C7D0DA]/25 text-sm text-[#F4F6F8] placeholder:text-[#8FA8C3]/65 focus:outline-none focus:border-[#8FA8C3] focus:ring-2 focus:ring-[#8FA8C3]/25 transition-all resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#C7D0DA] underline decoration-[#8FA8C3]">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Feedback Banner */}
              {status !== 'idle' && status !== 'submitting' && (
                <div
                  role="status"
                  className="p-4 rounded-2xl border text-sm space-y-3 bg-[#101C2C] border-[#8FA8C3]/55 text-[#F4F6F8]"
                >
                  <div className="flex items-start gap-2.5">
                    {status === 'error' ? (
                      <AlertCircle className="w-4 h-4 text-[#8FA8C3] shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-[#8FA8C3] shrink-0 mt-0.5" />
                    )}
                    <p className="leading-relaxed text-[#C7D0DA]">{statusMessage}</p>
                  </div>

                  {(status === 'fallback' || status === 'error') && (
                    <div className="flex flex-wrap items-center gap-2.5 pl-6">
                      <a
                        href={buildMailtoLink()}
                        className="btn-steel btn-steel-dark inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Open in Email App
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#C7D0DA]/25 bg-[#1C3048] text-xs font-semibold text-[#F4F6F8] hover:border-[#8FA8C3] transition-colors cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5 text-[#8FA8C3]" />
                        {copied ? 'Copied!' : 'Copy Message'}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#C7D0DA]/80">
                  Messages are delivered directly to{' '}
                  <span className="font-ui text-[#8FA8C3]">{siteConfig.contact.emailPlaceholder}</span>
                </p>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-steel btn-steel-dark inline-flex items-center gap-2 px-7 py-3.5 rounded-xl disabled:opacity-60 text-sm font-semibold cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
