import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Send,
  Clock,
  Loader2,
  AlertCircle,
  Globe2,
  ChevronDown,
} from 'lucide-react';

const SERVICES_OPTIONS = [
  'Brand Identity System',
  'Editorial & Print Layout',
  'Visual Strategy & Art Direction',
  'Digital Experience & Interface',
  'Full Creative Direction Retainer',
  'Other / Custom Scope',
];

interface FormState {
  name: string;
  email: string;
  service: string;
  brief: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  brief?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success';

export default function ContactSection() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    service: '',
    brief: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');

  const directEmail = 'adeolu@adeolu.design';

  // Form validation
  const validate = (data: FormState): FormErrors => {
    const newErrors: FormErrors = {};

    if (!data.name.trim()) {
      newErrors.name = 'Please enter your name.';
    } else if (data.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    if (!data.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!data.service) {
      newErrors.service = 'Please select the service needed.';
    }

    if (!data.brief.trim()) {
      newErrors.brief = 'Please share a brief description of your project.';
    } else if (data.brief.trim().length < 10) {
      newErrors.brief = 'Project brief must be at least 10 characters.';
    }

    return newErrors;
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const validationErrors = validate(formData);
    setErrors(validationErrors);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, service: true, brief: true });

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setSubmitStatus('submitting');

    // Simulate async network request
    await new Promise((resolve) => setTimeout(resolve, 1400));

    setSubmitStatus('success');
    setFormData({
      name: '',
      email: '',
      service: '',
      brief: '',
    });
    setTouched({});
    setErrors({});

    // Reset status after 6 seconds
    setTimeout(() => {
      setSubmitStatus('idle');
    }, 6000);
  };

  return (
    <section
      id="contact"
      className="relative py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Main Two-Column Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left Column: Heading, Subtitle, Direct-Email Card & Status Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 flex flex-col justify-between gap-6 sm:gap-8 items-center text-center lg:items-start lg:text-left"
        >
          {/* Top Editorial Heading & Subtitle */}
          <div className="space-y-4 w-full">
            <h2 className="text-4xl sm:text-5xl xl:text-[56px] font-bold tracking-tight leading-[1.08] text-center lg:text-left text-white dark:text-white [html.light_&]:text-[#0B0B0B]">
              Let&apos;s Build
              <br />
              Something
              <br />
              Unstoppable.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#A3A3A3] dark:text-[#A3A3A3] [html.light_&]:text-[#4B5563] text-center lg:text-left mx-auto lg:mx-0 max-w-lg">
              Have an upcoming brand identity transformation, high-impact publication, or strategic creative endeavor? Transmit your project brief below.
            </p>
          </div>

          {/* Middle & Bottom Cards Container */}
          <div className="space-y-4 w-full">
            {/* Middle Direct-Email CTA Card */}
            <div className="rounded-2xl p-5 sm:p-6 border flex flex-col items-center text-center sm:flex-row sm:items-center sm:justify-between sm:text-left gap-4 bg-[#121613] dark:bg-[#121613] [html.light_&]:bg-white border-[#262626] dark:border-[#262626] [html.light_&]:border-[#E2E8F0] shadow-sm">
              <p className="text-xs sm:text-sm font-medium leading-snug text-white dark:text-white [html.light_&]:text-[#0B0B0B]">
                What you want to inquire about is not stated? Reach out to me directly
              </p>
              <a
                href={`mailto:${directEmail}`}
                className="rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 bg-[#22FF00] dark:bg-[#22FF00] text-[#0B0B0B] dark:text-[#0B0B0B] hover:brightness-110 [html.light_&]:bg-[#15803D] [html.light_&]:text-white [html.light_&]:hover:bg-[#116631] transition-all shadow-sm"
              >
                Send an E-mail
              </a>
            </div>

            {/* Bottom Compact Status Pill Bar */}
            <div className="rounded-2xl px-5 py-3.5 border flex items-center justify-center sm:justify-between gap-4 text-xs bg-[#121613] dark:bg-[#121613] [html.light_&]:bg-white border-[#262626] dark:border-[#262626] [html.light_&]:border-[#E2E8F0] text-[#A3A3A3] dark:text-[#A3A3A3] [html.light_&]:text-[#64748B] shadow-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D] shrink-0" />
                <span className="font-medium text-white/90 dark:text-white/90 [html.light_&]:text-[#0B0B0B]">
                  Reply guarantee &lt; 24h
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Globe2 className="w-3.5 h-3.5 text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D] shrink-0" />
                <span className="font-medium text-white/90 dark:text-white/90 [html.light_&]:text-[#0B0B0B]">
                  GMT+1 / Remote
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-7"
        >
          <div className="h-full rounded-3xl p-6 sm:p-8 lg:p-10 border bg-[var(--bg-surface)] border-[var(--border-subtle)] shadow-xl relative flex flex-col justify-between">
            <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-4 sm:space-y-6">
                {/* Row 1: Name and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {/* Name */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[var(--text-primary)]">
                      Name <span className="text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      onBlur={() => handleBlur('name')}
                      placeholder="e.g. Alexis Vance"
                      className={`w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-[var(--bg-surface-elevated)] border text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--accent-fill)]/50 transition-colors ${
                        touched.name && errors.name
                          ? 'border-red-500/80 focus:border-red-500'
                          : 'border-[var(--border-subtle)] focus:border-[var(--accent-fill)]'
                      }`}
                    />
                    {touched.name && errors.name && (
                      <div className="flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </div>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[var(--text-primary)]">
                      Email <span className="text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      onBlur={() => handleBlur('email')}
                      placeholder="alexis@company.com"
                      className={`w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-[var(--bg-surface-elevated)] border text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--accent-fill)]/50 transition-colors ${
                        touched.email && errors.email
                          ? 'border-red-500/80 focus:border-red-500'
                          : 'border-[var(--border-subtle)] focus:border-[var(--accent-fill)]'
                      }`}
                    />
                    {touched.email && errors.email && (
                      <div className="flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Service Needed Dropdown */}
                <div className="space-y-1.5 sm:space-y-2">
                  <label htmlFor="contact-service" className="block text-xs font-semibold text-[var(--text-primary)]">
                    Service Needed <span className="text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      onBlur={() => handleBlur('service')}
                      className={`w-full appearance-none px-3.5 py-2.5 sm:px-4 sm:py-3 pr-10 rounded-xl bg-[var(--bg-surface-elevated)] border text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-fill)]/50 transition-colors cursor-pointer ${
                        touched.service && errors.service
                          ? 'border-red-500/80 focus:border-red-500'
                          : 'border-[var(--border-subtle)] focus:border-[var(--accent-fill)]'
                      }`}
                    >
                      <option value="" disabled className="bg-[var(--bg-surface-elevated)] text-[var(--text-muted)]">
                        Select service needed...
                      </option>
                      {SERVICES_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] py-2">
                          {opt}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-[var(--text-secondary)]">
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                  {touched.service && errors.service && (
                    <div className="flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.service}</span>
                    </div>
                  )}
                </div>

                {/* Project Brief */}
                <div className="space-y-1.5 sm:space-y-2">
                  <label htmlFor="contact-brief" className="block text-xs font-semibold text-[var(--text-primary)]">
                    Project Brief <span className="text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D]">*</span>
                  </label>
                  <textarea
                    id="contact-brief"
                    name="brief"
                    rows={4}
                    value={formData.brief}
                    onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                    onBlur={() => handleBlur('brief')}
                    placeholder="Tell me about your brand, timeline, key deliverables, and vision..."
                    className={`w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-[var(--bg-surface-elevated)] border text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--accent-fill)]/50 transition-colors resize-none ${
                      touched.brief && errors.brief
                        ? 'border-red-500/80 focus:border-red-500'
                        : 'border-[var(--border-subtle)] focus:border-[var(--accent-fill)]'
                    }`}
                  />
                  {touched.brief && errors.brief && (
                    <div className="flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.brief}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* "Send Message" Button */}
              <button
                type="submit"
                disabled={submitStatus === 'submitting'}
                className={`w-full mt-4 py-3.5 sm:py-4 px-6 rounded-full font-bold text-sm tracking-[-0.02em] flex items-center justify-center gap-2 transition-all duration-300 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] ${
                  submitStatus === 'success'
                    ? 'bg-[var(--bg-surface-elevated)] text-[var(--accent-text)] border border-[var(--accent-fill)]'
                    : 'bg-[#22FF00] dark:bg-[#22FF00] text-[#0B0B0B] dark:text-[#0B0B0B] hover:brightness-110 [html.light_&]:bg-[#15803D] [html.light_&]:text-white [html.light_&]:hover:bg-[#116631] hover:scale-[1.01]'
                }`}
              >
                <AnimatePresence mode="wait">
                  {submitStatus === 'idle' && (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2"
                    >
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </motion.span>
                  )}

                  {submitStatus === 'submitting' && (
                    <motion.span
                      key="submitting"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2"
                    >
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting Message...</span>
                    </motion.span>
                  )}

                  {submitStatus === 'success' && (
                    <motion.span
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex items-center gap-2 text-[var(--accent-text)]"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Message Transmitted! I&apos;ll be in touch within 24h</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
