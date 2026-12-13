import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  Mail,
  Briefcase,
  MapPin,
  Terminal,
  Server,
  ShieldCheck,
  GitBranch,
  Activity,
  Sparkles,
} from 'lucide-react';
import { FaAws } from 'react-icons/fa';
import {
  SiDocker,
  SiKubernetes,
  SiTerraform,
  SiLinux,
  SiJenkins,
} from 'react-icons/si';
import { RESUME_PROFILE } from '@/data/resume';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const FLOATING_TECH = [
  { Icon: FaAws, label: 'AWS', color: 'text-amber-400', pos: 'top-6 -left-4 sm:-left-6', delay: 0 },
  { Icon: SiDocker, label: 'Docker', color: 'text-sky-400', pos: 'top-16 -right-4 sm:-right-6', delay: 0.8 },
  { Icon: SiKubernetes, label: 'Kubernetes', color: 'text-blue-400', pos: 'bottom-24 -left-5 sm:-left-7', delay: 1.5 },
  { Icon: SiTerraform, label: 'Terraform', color: 'text-violet-400', pos: 'bottom-8 -right-4 sm:-right-6', delay: 2.1 },
  { Icon: SiLinux, label: 'Linux', color: 'text-emerald-400', pos: '-top-5 right-14', delay: 1.2 },
  { Icon: SiJenkins, label: 'Jenkins', color: 'text-rose-400', pos: '-bottom-5 left-16', delay: 2.6 },
];

const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 47 + 11) % 96}%`,
  top: `${(i * 31 + 7) % 92}%`,
  size: (i % 3) + 2,
  duration: 4 + (i % 5),
  delay: (i % 4) * 0.6,
}));

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = RESUME_PROFILE.headlineRoles[roleIndex];
    const speed = isDeleting ? 42 : 78;

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText.length < currentRole.length) {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      } else if (!isDeleting && typedText.length === currentRole.length) {
        window.setTimeout(() => setIsDeleting(true), 1300);
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % RESUME_PROFILE.headlineRoles.length);
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20 bg-grid-pattern"
    >
      {/* Animated Gradient Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -left-32 h-[420px] w-[420px] rounded-full bg-blue-600/25 blur-[120px] animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-32 h-[440px] w-[440px] rounded-full bg-cyan-500/20 blur-[130px] animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-sky-500/15 blur-[110px]"
      />

      {/* Subtle Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ y: [0, -18, 0], opacity: [0.25, 0.8, 0.25] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute rounded-full bg-sky-400/60"
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Badge variant="emerald" className="px-3.5 py-1.5 text-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                Open to Cloud &amp; DevOps Roles
              </Badge>
              <Badge variant="subtle" className="px-3 py-1.5 text-xs">
                <MapPin className="h-3.5 w-3.5 text-sky-400" />
                {RESUME_PROFILE.location}
              </Badge>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-3"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-500 dark:text-sky-400">
                Hello, I&apos;m
              </p>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight text-slate-900 dark:text-[#F9FAFB] leading-[1.08]">
                <span className="gradient-text">{RESUME_PROFILE.name}</span>
              </h1>
              <div className="flex items-center gap-2.5 min-h-[2.75rem] font-heading text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-700 dark:text-slate-200">
                <Terminal className="h-6 w-6 text-cyan-400 shrink-0" />
                <span>{typedText}</span>
                <span className="inline-block h-7 w-0.5 bg-cyan-400 animate-pulse" />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-[#9CA3AF]"
            >
              {RESUME_PROFILE.summary}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a href={RESUME_PROFILE.resumePdfPath} download>
                <Button size="lg" variant="primary">
                  <Download className="h-4 w-4" />
                  Download Resume
                </Button>
              </a>

              <Button
                size="lg"
                variant="secondary"
                onClick={() => scrollToSection('contact')}
              >
                <Mail className="h-4 w-4 text-sky-400" />
                Contact Me
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('projects')}
              >
                <Briefcase className="h-4 w-4 text-cyan-400" />
                Hire Me / View Work
              </Button>
            </motion.div>

            {/* Quick Recruiter Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4"
            >
              {[
                { label: 'B.Tech AI & DS', value: '80.1%' },
                { label: 'Cloud Projects', value: 'AWS + K8s' },
                { label: 'Internship', value: 'Adroit Tech' },
                { label: 'Certifications', value: '7 Verified' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl glass-panel px-4 py-3 text-left transition-transform hover:-translate-y-0.5"
                >
                  <div className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Floating Hero Cloud Console Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md animate-float-slow">
              {/* Floating Orbit Icons */}
              {FLOATING_TECH.map(({ Icon, label, color, pos, delay }) => (
                <motion.div
                  key={label}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.6, delay, repeat: Infinity, ease: 'easeInOut' }}
                  title={label}
                  className={`hidden sm:flex absolute ${pos} z-20 h-12 w-12 items-center justify-center rounded-2xl glass-panel shadow-lg shadow-slate-950/30`}
                >
                  <Icon className={`h-6 w-6 ${color}`} />
                </motion.div>
              ))}

              {/* Main Visual Card */}
              <div className="relative rounded-3xl glass-panel animated-gradient-border p-6 sm:p-7 shadow-2xl shadow-blue-950/30">
                <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    aws-devops-stack.tf
                  </span>
                </div>

                {/* Profile Avatar Monogram + Status */}
                <div className="mt-5 flex items-center gap-4">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 text-2xl font-bold text-white shadow-glow">
                    LS
                    <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-[#0B1120] bg-emerald-400" />
                  </div>
                  <div>
                    <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                      Leegan S
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      B.Tech AI &amp; Data Science • 2022–2026
                    </p>
                    <p className="mt-1 text-xs font-medium text-cyan-400">
                      Cloud &amp; DevOps Engineer (Fresher)
                    </p>
                  </div>
                </div>

                {/* Mini Live Pipeline Nodes */}
                <div className="mt-6 space-y-2.5 font-mono text-xs">
                  <div className="flex items-center justify-between rounded-xl bg-slate-900/80 dark:bg-[#0B1120]/90 px-3.5 py-2.5 border border-slate-800">
                    <span className="flex items-center gap-2 text-slate-200">
                      <GitBranch className="h-4 w-4 text-sky-400" />
                      Jenkins + GitHub CI/CD
                    </span>
                    <span className="text-emerald-400">automated</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-slate-900/80 dark:bg-[#0B1120]/90 px-3.5 py-2.5 border border-slate-800">
                    <span className="flex items-center gap-2 text-slate-200">
                      <Server className="h-4 w-4 text-blue-400" />
                      Terraform • EC2 • ALB • RDS
                    </span>
                    <span className="text-cyan-400">3-tier vpc</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-slate-900/80 dark:bg-[#0B1120]/90 px-3.5 py-2.5 border border-slate-800">
                    <span className="flex items-center gap-2 text-slate-200">
                      <ShieldCheck className="h-4 w-4 text-emerald-400" />
                      Docker + K8s (Minikube)
                    </span>
                    <span className="text-sky-400">pods ready</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-slate-900/80 dark:bg-[#0B1120]/90 px-3.5 py-2.5 border border-slate-800">
                    <span className="flex items-center gap-2 text-slate-200">
                      <Activity className="h-4 w-4 text-amber-400" />
                      Prometheus + Grafana
                    </span>
                    <span className="text-emerald-400">live metrics</span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200/60 dark:border-slate-800 pt-4 text-xs text-slate-500 dark:text-slate-400">
                  <span>Karur, TN • India</span>
                  <span className="text-sky-400 font-medium">Ready to Deploy</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
