import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Copy,
  Check,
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
  const [copiedEmail, setCopiedEmail] = useState(false);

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(directEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 3000);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 3000);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Toast Notification for Copied Email */}
      <AnimatePresence>
        {copiedEmail && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 flex items-center gap-3 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl sm:rounded-2xl bg-[var(--bg-surface)] border border-[var(--accent-fill)] shadow-xl text-[var(--text-primary)] select-none backdrop-blur-md max-w-[calc(100vw-2rem)]"
          >
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[var(--accent-fill)] text-[var(--bg-primary)] flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
            </div>
            <div className="text-xs space-y-0.5 min-w-0">
              <p className="font-semibold text-[var(--text-primary)] truncate">Email Copied to Clipboard!</p>
              <p className="font-mono text-[var(--accent-text)] text-[10px] sm:text-[11px] truncate">{directEmail}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="space-y-3 sm:space-y-4 mb-10 sm:mb-14 md:mb-16 text-center flex flex-col items-center mx-auto max-w-5xl w-full"
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-0.04em] text-[var(--text-primary)] leading-[1.08] lg:whitespace-nowrap">
          Let&apos;s Build Something Unstoppable.
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed lg:whitespace-nowrap">
          Have an upcoming brand identity transformation, high-impact publication, or strategic creative endeavor? Transmit your project brief below.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
        {/* Left Column: Context & Quick-Connect Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6 sm:space-y-8"
        >
          {/* Quick-Connect Cards */}
          <div className="space-y-2.5 sm:space-y-4">
            {/* Quick-Connect: Direct Email with Copy */}
            <div className="p-3.5 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-fill)]/40 transition-colors flex items-center justify-between gap-2.5 sm:gap-4 shadow-sm">
              <div className="space-y-0.5 sm:space-y-1 min-w-0">
                <span className="text-[9px] sm:text-[11px] font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                  Direct Electronic Mail
                </span>
                <p className="text-xs sm:text-base font-semibold text-[var(--text-primary)] font-mono tracking-tight truncate">
                  {directEmail}
                </p>
              </div>

              {/* One-Click Copy Button */}
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="px-2.5 py-1 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent-fill)]/60 hover:text-[var(--accent-text)] text-[var(--text-primary)] text-xs font-semibold flex items-center gap-1.5 sm:gap-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] shrink-0"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                    <span className="text-[var(--accent-text)]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick-Connect: Availability Status */}
            <div className="p-3.5 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2 sm:space-y-3 shadow-sm">
              <span className="text-[9px] sm:text-[11px] font-mono uppercase tracking-wider text-[var(--text-secondary)] block">
                Availability Status
              </span>

              <p className="text-[11px] sm:text-xs text-[var(--text-primary)] font-medium leading-relaxed">
                Currently booking select visual identity systems, editorial monographs, and strategic consulting engagements.
              </p>

              <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-[9px] sm:text-[11px] text-[var(--text-secondary)] gap-2">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />
                  <span>Reply guarantee &lt; 24h</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                  <span>GMT+1 / Remote</span>
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Direct Inquiry Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-7"
        >
          <div className="p-4 sm:p-7 md:p-10 rounded-2xl sm:rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xl relative">
            <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-6">
              {/* Row 1: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {/* Name */}
                <div className="space-y-1.5 sm:space-y-2">
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[var(--text-primary)]">
                    Name <span className="text-[var(--accent-text)]">*</span>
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
                    Email <span className="text-[var(--accent-text)]">*</span>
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
                      <span>{errors.name}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Service Needed Dropdown */}
              <div className="space-y-1.5 sm:space-y-2">
                <label htmlFor="contact-service" className="block text-xs font-semibold text-[var(--text-primary)]">
                  Service Needed <span className="text-[var(--accent-text)]">*</span>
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
                  Project Brief <span className="text-[var(--accent-text)]">*</span>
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

              {/* "Send Message" Button */}
              <button
                type="submit"
                disabled={submitStatus === 'submitting'}
                className={`w-full py-3 sm:py-4 px-5 sm:px-6 rounded-full font-bold text-xs sm:text-sm tracking-[-0.02em] flex items-center justify-center gap-2 transition-all duration-300 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] border ${
                  submitStatus === 'success'
                    ? 'bg-[var(--bg-surface-elevated)] text-[var(--accent-text)] border-[var(--accent-fill)]'
                    : 'bg-[var(--accent-fill)] text-[var(--bg-primary)] hover:opacity-90 border-[var(--accent-fill)] hover:scale-[1.01]'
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
                      <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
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
                      <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" />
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
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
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
