import { motion } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  FolderGit2,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { FRESHER_PRACTICE_ITEMS, TIMELINE } from '@/data/resume';
import { SectionHeading } from '@/components/SectionHeading';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FadeUp, StaggerGrid, staggerItem, viewportConfig } from '@/components/MotionPrimitives';

const TYPE_ICON = {
  Internship: Briefcase,
  Education: GraduationCap,
  Project: FolderGit2,
  Training: Sparkles,
};

export function ExperienceTimelineSection() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Journey"
          title="Internship, Hands-On Practice &"
          highlight="Timeline"
          description="Industry internship exposure in Full Stack Development combined with intensive Cloud & DevOps hands-on infrastructure practice."
        />

        {/* Featured Internship + Fresher Cloud Practice Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <FadeUp className="lg:col-span-5">
            <Card className="p-6 sm:p-8 h-full animated-gradient-border flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <Badge variant="emerald">Internship Experience</Badge>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400">
                    <Calendar className="h-3.5 w-3.5" />
                    Aug 2024 – Sep 2024
                  </span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
                  Full Stack Development Intern
                </h3>
                <p className="mt-1 text-sm font-semibold text-sky-500 dark:text-sky-400">
                  Adroit Technologies Innovative Solutions Pvt. Ltd.
                </p>

                <ul className="mt-5 space-y-3">
                  {[
                    'Gained hands-on knowledge of frontend development using React JS, HTML, CSS, and MongoDB.',
                    'Developed responsive and user-friendly web pages by applying web development principles.',
                    'Learned backend development concepts, database integration, and full-stack application development.',
                    'Practiced building and maintaining web applications through practical exercises and projects.',
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/70 dark:border-slate-800 pt-4">
                {['React JS', 'HTML', 'CSS', 'MongoDB', 'Full Stack'].map((tag) => (
                  <Badge key={tag} variant="subtle">
                    {tag}
                  </Badge>
                ))}
              </div>
            </Card>
          </FadeUp>

          <div className="lg:col-span-7">
            <FadeUp delay={0.08} className="mb-4">
              <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                Fresher Cloud &amp; DevOps Learning Journey
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Hands-on lab focus bridging software engineering with resilient AWS and Kubernetes operations.
              </p>
            </FadeUp>
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FRESHER_PRACTICE_ITEMS.map((item) => (
                <motion.div key={item.title} variants={staggerItem}>
                  <Card className="p-5 h-full">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400">
                      {item.subtitle}
                    </span>
                    <h4 className="mt-1 font-heading text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </StaggerGrid>
          </div>
        </div>

        {/* Vertical Timeline */}
        <FadeUp className="mb-8 text-center">
          <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
            Academic &amp; Engineering <span className="gradient-text">Timeline</span>
          </h3>
        </FadeUp>

        <div className="relative mx-auto max-w-4xl">
          {/* Center / Left Line */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-sky-400 to-cyan-500/20 md:-translate-x-1/2"
          />

          <div className="space-y-8">
            {TIMELINE.map((item, idx) => {
              const Icon = TYPE_ICON[item.type];
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportConfig}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Node Icon */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1120] border-2 border-sky-400 text-sky-400 shadow-glow z-10">
                    <Icon className="h-4 w-4" />
                  </div>

                  {/* Card */}
                  <div
                    className={`w-full md:w-[calc(50%-2.25rem)] pl-14 md:pl-0 ${
                      isEven ? 'md:pr-4' : 'md:pl-4'
                    }`}
                  >
                    <Card className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-mono text-sky-400">{item.period}</span>
                        <Badge variant={item.type === 'Internship' ? 'emerald' : 'cyan'}>
                          {item.badge}
                        </Badge>
                      </div>
                      <h4 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.organization}
                        {item.location ? (
                          <span className="inline-flex items-center gap-1 ml-2">
                            <MapPin className="h-3 w-3 inline text-cyan-400" />
                            {item.location}
                          </span>
                        ) : null}
                      </p>
                      <ul className="mt-3 space-y-1.5">
                        {item.points.map((pt) => (
                          <li
                            key={pt}
                            className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                          >
                            • {pt}
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
