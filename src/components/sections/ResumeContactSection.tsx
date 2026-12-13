import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Download,
  FileText,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { RESUME_PROFILE } from '@/data/resume';
import { SectionHeading } from '@/components/SectionHeading';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FadeUp, SlideIn } from '@/components/MotionPrimitives';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ResumeContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please include a message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <>
      {/* Resume Section */}
      <section id="resume" className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <Card className="p-7 sm:p-10 animated-gradient-border relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-500/15 blur-3xl"
              />
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2.5 max-w-2xl">
                  <Badge variant="cyan">
                    <FileText className="h-3.5 w-3.5" />
                    Resume / Curriculum Vitae
                  </Badge>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                    Download Leegan S&apos;s Official Resume
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                    Complete single-page PDF covering B.Tech AI &amp; DS (80.1%), AWS &amp; Kubernetes projects, Adroit Technologies internship, and technical skills.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a href={RESUME_PROFILE.resumePdfPath} download>
                    <Button variant="primary" size="lg">
                      <Download className="h-4 w-4" />
                      Download PDF
                    </Button>
                  </a>
                  <a
                    href={RESUME_PROFILE.resumePdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="secondary" size="lg">
                      <ExternalLink className="h-4 w-4" />
                      View PDF
                    </Button>
                  </a>
                </div>
              </div>
            </Card>
          </FadeUp>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's Build Reliable"
            highlight="Cloud Systems Together"
            description="Open to Cloud Engineer, DevOps Engineer, and AWS Fresher opportunities across India and remote teams."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Info */}
            <SlideIn direction="left" className="lg:col-span-5 space-y-4">
              <Card className="p-6 sm:p-7 space-y-5">
                <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                  Direct Contact Details
                </h3>

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-100/80 dark:bg-[#0B1120]/80 p-3.5 border border-slate-200 dark:border-slate-800">
                    <a
                      href={`mailto:${RESUME_PROFILE.email}`}
                      className="flex items-center gap-3 min-w-0 group"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-sky-400">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-slate-500 dark:text-slate-400">Email</div>
                        <div className="truncate text-sm font-medium text-slate-900 dark:text-white group-hover:text-sky-400 transition-colors">
                          {RESUME_PROFILE.email}
                        </div>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 text-slate-500 hover:text-sky-400 hover:border-sky-400"
                    >
                      {copiedEmail ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <a
                    href={`tel:${RESUME_PROFILE.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-3 rounded-xl bg-slate-100/80 dark:bg-[#0B1120]/80 p-3.5 border border-slate-200 dark:border-slate-800 hover:border-sky-400/50 transition-colors"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Phone</div>
                      <div className="text-sm font-medium text-slate-900 dark:text-white">
                        {RESUME_PROFILE.phone}
                      </div>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 rounded-xl bg-slate-100/80 dark:bg-[#0B1120]/80 p-3.5 border border-slate-200 dark:border-slate-800">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Location</div>
                      <div className="text-sm font-medium text-slate-900 dark:text-white">
                        {RESUME_PROFILE.location}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <a
                    href={RESUME_PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="secondary" className="w-full">
                      <FaLinkedin className="h-4 w-4 text-sky-400" />
                      LinkedIn
                    </Button>
                  </a>
                  <a
                    href={RESUME_PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="secondary" className="w-full">
                      <FaGithub className="h-4 w-4" />
                      GitHub
                    </Button>
                  </a>
                </div>
              </Card>
            </SlideIn>

            {/* Contact Form */}
            <SlideIn direction="right" className="lg:col-span-7">
              <Card className="p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="py-10 text-center space-y-4"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                        className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      >
                        <CheckCircle2 className="h-8 w-8" />
                      </motion.div>
                      <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
                        Message Ready to Send!
                      </h3>
                      <p className="mx-auto max-w-md text-sm text-slate-600 dark:text-slate-300">
                        Thank you, <span className="font-semibold text-sky-400">{form.name}</span>. Since this is a static portfolio, click below to open your email client pre-filled, or send another note.
                      </p>
                      <div className="flex flex-wrap justify-center gap-3 pt-2">
                        <a
                          href={`mailto:${RESUME_PROFILE.email}?subject=${encodeURIComponent(
                            form.subject
                          )}&body=${encodeURIComponent(
                            `From: ${form.name} (${form.email})\n\n${form.message}`
                          )}`}
                        >
                          <Button variant="primary">
                            <Mail className="h-4 w-4" />
                            Send via Email App
                          </Button>
                        </a>
                        <Button
                          variant="secondary"
                          onClick={() => {
                            setSubmitted(false);
                            setForm({ name: '', email: '', subject: '', message: '' });
                            setErrors({});
                          }}
                        >
                          Reset Form
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                          >
                            Your Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Recruiter / Hiring Manager"
                            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#0B1120]/90 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                          />
                          {errors.name && (
                            <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                          >
                            Email Address
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="name@company.com"
                            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#0B1120]/90 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                          />
                          {errors.email && (
                            <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                        >
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                          placeholder="Cloud / DevOps Engineer Opportunity"
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#0B1120]/90 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                        />
                        {errors.subject && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Share role details, interview schedule, or project inquiry..."
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#0B1120]/90 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                        />
                        {errors.message && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                        )}
                      </div>

                      <Button type="submit" size="lg" variant="primary" className="w-full sm:w-auto">
                        <Send className="h-4 w-4" />
                        Send Message
                      </Button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </Card>
            </SlideIn>
          </div>
        </div>
      </section>
    </>
  );
}
