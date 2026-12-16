import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please enter a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.emailPlaceholder);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${portfolioData.contact.emailPlaceholder}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  return (
    <section id="contact" className="reveal-section bg-[#F4F8FF] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Email & Social Link Placeholders */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#0284C7]">Contact</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1D3A] sm:text-3xl [text-wrap:balance]">
              Connect for internships & collaboration
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Feel free to reach out using the contact form or via the email and social link placeholders below.
            </p>

            {/* Email Placeholder Card */}
            <div className="mt-8 rounded-xl border border-[#DCE6F5] bg-white p-5">
              <p className="text-xs font-medium text-[#64748B]">Email Address (Placeholder)</p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${portfolioData.contact.emailPlaceholder}`}
                  className="inline-flex items-center gap-2 font-display text-base font-semibold text-[#0B1D3A] hover:text-[#0284C7]"
                >
                  <Mail className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                  <span>{portfolioData.contact.emailPlaceholder}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#DCE6F5] bg-[#F4F8FF] px-3 py-1.5 text-xs font-semibold text-[#0B1D3A] transition-colors hover:border-[#0284C7] hover:text-[#0284C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2 text-xs text-[#64748B]">{portfolioData.contact.emailNote}</p>
            </div>

            {/* Social Media Link Placeholders */}
            <div className="mt-6 space-y-3">
              <p className="text-xs font-medium text-[#64748B]">Social Profiles (Editable Placeholders)</p>
              {portfolioData.contact.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target={social.url.startsWith('http') ? '_blank' : undefined}
                  rel={social.url.startsWith('http') ? 'noreferrer' : undefined}
                  className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#DCE6F5] bg-white px-4 py-3 text-sm transition-colors duration-150 hover:border-[#0284C7] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                >
                  <div>
                    <span className="font-display font-semibold text-[#0B1D3A]">{social.label}</span>
                    <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">·</span>
                    <span className="text-[#475569]">{social.handle}</span>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Accessible Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#DCE6F5] bg-white p-6 shadow-xs sm:p-8">
              <h3 className="font-display text-xl font-bold text-[#0B1D3A]">Send a Message</h3>
              <p className="mt-1 text-sm text-[#475569]">
                Fill out the fields below to prepare a message directly for {portfolioData.profile.name}.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#0B1D3A]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1D3A] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:outline-2 focus:outline-offset-0 focus:outline-[#0284C7]/25"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#0B1D3A]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1D3A] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:outline-2 focus:outline-offset-0 focus:outline-[#0284C7]/25"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[#0B1D3A]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share internship opportunities, project inquiries, or a quick note..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="mt-1.5 block w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1D3A] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:outline-2 focus:outline-offset-0 focus:outline-[#0284C7]/25"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0B1D3A] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#132D56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>

                  {submitted && (
                    <button
                      type="button"
                      onClick={() => {
                        setName('');
                        setEmail('');
                        setMessage('');
                        setSubmitted(false);
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#DCE6F5] px-4 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-[#F4F8FF] hover:text-[#0B1D3A]"
                    >
                      Clear Form
                    </button>
                  )}
                </div>

                {submitted && (
                  <div
                    role="status"
                    className="rounded-xl border border-[#BAE6FD] bg-[#E0F2FE]/50 p-4 text-sm text-[#0B1D3A]"
                  >
                    <p className="font-semibold">Message ready to send</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                      Because static sites do not have a built-in mail server unless connected to Netlify Forms or a backend endpoint, you can launch your email app with this drafted message right away:
                    </p>
                    <a
                      href={mailtoHref}
                      className="mt-3 inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-[#0284C7] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0369A1]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
