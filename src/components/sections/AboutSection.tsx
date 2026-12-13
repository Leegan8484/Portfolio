import { motion } from 'framer-motion';
import {
  Target,
  Flame,
  GraduationCap,
  CheckCircle2,
  Compass,
  Sparkles,
} from 'lucide-react';
import { EDUCATION, RESUME_PROFILE } from '@/data/resume';
import { SectionHeading } from '@/components/SectionHeading';
import { FadeUp, SlideIn, StaggerGrid, staggerItem } from '@/components/MotionPrimitives';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Scalable"
          highlight="Cloud & DevOps Foundations"
          description="Grounded in AI & Data Science academics, full-stack web development, and hands-on AWS, Kubernetes, and Terraform automation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Summary, Career Goal & Passion */}
          <SlideIn direction="left" className="lg:col-span-7 space-y-6">
            <Card className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-sky-400">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                    Professional Summary
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Derived directly from resume profile
                  </p>
                </div>
              </div>
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {RESUME_PROFILE.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl bg-slate-100/80 dark:bg-[#0B1120]/70 p-4 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-sky-400 mb-2">
                    <Target className="h-4 w-4" />
                    Career Goal
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {RESUME_PROFILE.careerGoal}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-100/80 dark:bg-[#0B1120]/70 p-4 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-sm font-semibold text-cyan-600 dark:text-cyan-400 mb-2">
                    <Flame className="h-4 w-4" />
                    Engineering Passion
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {RESUME_PROFILE.passion}
                  </p>
                </div>
              </div>
            </Card>

            {/* Core Strengths */}
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {RESUME_PROFILE.strengths.map((strength) => (
                <motion.div key={strength.title} variants={staggerItem}>
                  <Card className="p-5 h-full">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-heading text-base font-semibold text-slate-900 dark:text-white">
                          {strength.title}
                        </h4>
                        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {strength.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </StaggerGrid>
          </SlideIn>

          {/* Right: Quick Facts & Education */}
          <SlideIn direction="right" className="lg:col-span-5 space-y-6">
            <Card className="p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-5">
                <Compass className="h-5 w-5 text-sky-400" />
                <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                  Quick Facts
                </h3>
              </div>
              <dl className="space-y-3.5">
                {RESUME_PROFILE.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between gap-4 border-b border-slate-200/70 dark:border-slate-800/80 pb-2.5 last:border-none last:pb-0 text-sm"
                  >
                    <dt className="text-slate-500 dark:text-slate-400">{fact.label}</dt>
                    <dd className="font-medium text-right text-slate-900 dark:text-slate-100">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>

            <FadeUp delay={0.1}>
              <Card className="p-6 sm:p-7">
                <div className="flex items-center gap-2.5 mb-5">
                  <GraduationCap className="h-5 w-5 text-cyan-400" />
                  <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    Education Track
                  </h3>
                </div>
                <div className="space-y-4">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-xl bg-slate-100/80 dark:bg-[#0B1120]/70 p-4 border border-slate-200 dark:border-slate-800"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-medium text-sky-500 dark:text-sky-400">
                          {edu.period}
                        </span>
                        <Badge variant="cyan">{edu.score}</Badge>
                      </div>
                      <h4 className="mt-1.5 font-heading text-sm font-bold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {edu.institution} • {edu.location}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </FadeUp>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
