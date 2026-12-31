import { useState } from 'react';
import { Mail, Github, Linkedin, Download, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { profile } from '../data/profile';
import { contact } from '../data/navigation';
import { isValidEmail } from '../utils/helpers';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.email.trim()) e.email = 'Please enter your email address.';
    else if (!isValidEmail(form.email)) e.email = 'Please enter a valid email address.';
    if (!form.subject.trim()) e.subject = 'Please enter a subject.';
    if (!form.message.trim()) e.message = 'Please enter a message.';
    return e;
  };

  const handleChange = (field) => (ev) => {
    setForm({ ...form, [field]: ev.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }

    setStatus('loading');

    // No backend configured yet — the form validates and confirms intent
    // without pretending a message was sent. Wire `contact.endpoint` to a
    // free form service (Formspree, Getform, etc.) to enable real delivery.
    if (!contact.endpoint) {
      setStatus('idle');
      setErrors({ form: 'Form delivery is not configured yet. Please reach out directly by email — your details are validated and ready to send.' });
      return;
    }

    try {
      const res = await fetch(contact.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Submission failed');
      setStatus('success');
      setForm(initialForm);
      setErrors({});
    } catch (err) {
      setStatus('error');
    }
  };

  const inputClass = (field) =>
    `w-full bg-ink-surface border rounded-xl px-4 py-3 text-sm text-ink-text placeholder:text-ink-muted/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan transition-colors ${
      errors[field] ? 'border-red-500/70' : 'border-soft focus:border-accent-cyan'
    }`;

  return (
    <section id="contact" className="py-24 sm:py-28 bg-ink-surface/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Contact" title={contact.heading} subtitle={contact.intro} />

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Info side */}
          <ScrollReveal className="lg:col-span-2 space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-4 bg-surface-soft border border-soft rounded-2xl p-5 hover:border-accent-cyan/50 transition-colors group"
            >
              <span className="p-3 rounded-xl bg-accent-cyan/10 text-accent-cyan group-hover:bg-accent-cyan group-hover:text-ink transition-colors">
                <Mail size={20} />
              </span>
              <div>
                <p className="text-xs font-mono text-ink-muted uppercase tracking-wider">Email</p>
                <p className="text-sm font-semibold text-ink-text break-all">{profile.email}</p>
              </div>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 bg-surface-soft border border-soft rounded-2xl p-5 hover:border-accent-cyan/50 transition-colors group"
            >
              <span className="p-3 rounded-xl bg-accent-cyan/10 text-accent-cyan group-hover:bg-accent-cyan group-hover:text-ink transition-colors">
                <Linkedin size={20} />
              </span>
              <div>
                <p className="text-xs font-mono text-ink-muted uppercase tracking-wider">LinkedIn</p>
                <p className="text-sm font-semibold text-ink-text">Connect with me</p>
              </div>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 bg-surface-soft border border-soft rounded-2xl p-5 hover:border-accent-cyan/50 transition-colors group"
            >
              <span className="p-3 rounded-xl bg-accent-cyan/10 text-accent-cyan group-hover:bg-accent-cyan group-hover:text-ink transition-colors">
                <Github size={20} />
              </span>
              <div>
                <p className="text-xs font-mono text-ink-muted uppercase tracking-wider">GitHub</p>
                <p className="text-sm font-semibold text-ink-text">See my code</p>
              </div>
            </a>

            <a
              href={profile.resume}
              download
              className="flex items-center gap-4 bg-surface-soft border border-soft rounded-2xl p-5 hover:border-accent-cyan/50 transition-colors group"
            >
              <span className="p-3 rounded-xl bg-accent-cyan/10 text-accent-cyan group-hover:bg-accent-cyan group-hover:text-ink transition-colors">
                <Download size={20} />
              </span>
              <div>
                <p className="text-xs font-mono text-ink-muted uppercase tracking-wider">Resume</p>
                <p className="text-sm font-semibold text-ink-text">Download PDF</p>
              </div>
            </a>
          </ScrollReveal>

          {/* Form side */}
          <ScrollReveal className="lg:col-span-3" delay={100}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-surface-soft border border-soft rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-ink-text mb-2">
                    Name <span className="text-accent-cyan">*</span>
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Your name"
                    className={inputClass('name')}
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-semibold text-ink-text mb-2">
                    Email <span className="text-accent-cyan">*</span>
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    className={inputClass('email')}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="c-subject" className="block text-xs font-semibold text-ink-text mb-2">
                  Subject <span className="text-accent-cyan">*</span>
                </label>
                <input
                  id="c-subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="What is this about?"
                  className={inputClass('subject')}
                  aria-invalid={!!errors.subject}
                />
                {errors.subject && <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="c-message" className="block text-xs font-semibold text-ink-text mb-2">
                  Message <span className="text-accent-cyan">*</span>
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Tell me about your project or opportunity..."
                  className={`${inputClass('message')} resize-y`}
                  aria-invalid={!!errors.message}
                />
                {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
              </div>

              {errors.form && (
                <div className="flex items-start gap-2.5 p-4 rounded-xl bg-accent-cyan/5 border border-accent-cyan/30 text-sm text-ink-text">
                  <AlertCircle size={17} className="text-accent-cyan mt-0.5 shrink-0" />
                  {errors.form}
                </div>
              )}

              {status === 'success' && (
                <div className="flex items-center gap-2.5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-sm text-emerald-400">
                  <CheckCircle2 size={17} /> Message sent successfully. I'll get back to you soon.
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-center gap-2.5 p-4 rounded-xl bg-red-500/10 border border-red-500/40 text-sm text-red-400">
                  <AlertCircle size={17} /> Something went wrong. Please try again or email me directly.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-xl bg-accent-cyan text-ink font-semibold text-sm hover:shadow-[0_0_24px_rgba(0,229,255,0.35)] hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-wait disabled:translate-y-0"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={17} className="animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
