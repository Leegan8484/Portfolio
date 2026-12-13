import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  Layers,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  ArrowRight,
  Eye,
  X,
  Server,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/resume';
import { SectionHeading } from '@/components/SectionHeading';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FadeUp, TiltCard } from '@/components/MotionPrimitives';

function ArchitecturePreview({ project }: { project: ProjectItem }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-sky-500/25 bg-[#0B1120] p-5 text-slate-100">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-gradient-to-br ${project.accent} opacity-20 blur-2xl`}
      />
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400">
          <Server className="h-3.5 w-3.5" />
          Cloud Architecture Blueprint
        </span>
        <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[10px] font-mono text-cyan-300">
          {project.category}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {project.architectureFlow.map((node, idx) => (
          <div
            key={node.layer}
            className="relative rounded-xl border border-slate-800 bg-slate-900/90 p-3"
          >
            <div className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 mb-2">
              0{idx + 1}. {node.layer}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {node.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-slate-800/90 px-2 py-1 text-[11px] font-medium text-slate-200 border border-slate-700/70"
                >
                  {item}
                </span>
              ))}
            </div>
            {idx < project.architectureFlow.length - 1 && (
              <ArrowRight className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-sky-400 z-10 bg-[#0B1120] rounded-full" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic & Cloud Builds"
          title="Featured Cloud &"
          highlight="DevOps Projects"
          description="Real-world architectures built on AWS, Kubernetes, Docker, Terraform, and Jenkins—with interactive architecture breakdowns."
        />

        <div className="space-y-10">
          {PROJECTS.map((project, index) => (
            <FadeUp key={project.id} delay={index * 0.12}>
              <TiltCard>
                <Card className="overflow-hidden p-6 sm:p-8 animated-gradient-border">
                  {/* Top Header */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200/70 dark:border-slate-800 pb-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <Badge variant="default">{project.category}</Badge>
                        <Badge variant="subtle">{project.demoStatus}</Badge>
                      </div>
                      <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base font-medium text-sky-500 dark:text-sky-400">
                        {project.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="secondary" size="sm">
                          <Github className="h-4 w-4" />
                          GitHub Profile
                        </Button>
                      </a>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => setActiveProject(project)}
                      >
                        <Eye className="h-4 w-4" />
                        Inspect Architecture
                      </Button>
                    </div>
                  </div>

                  {/* Visual Architecture Placeholder / Blueprint */}
                  <div className="mt-6">
                    <ArchitecturePreview project={project} />
                  </div>

                  {/* Overview + Problem / Solution */}
                  <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
                    <div className="rounded-xl bg-slate-100/80 dark:bg-[#0B1120]/70 p-4 border border-slate-200 dark:border-slate-800">
                      <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-500 dark:text-sky-400 mb-2">
                        <Layers className="h-4 w-4" />
                        Overview
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {project.overview}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-100/80 dark:bg-[#0B1120]/70 p-4 border border-slate-200 dark:border-slate-800">
                      <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-500 dark:text-amber-400 mb-2">
                        <AlertTriangle className="h-4 w-4" />
                        Problem Statement
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {project.problemStatement}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-100/80 dark:bg-[#0B1120]/70 p-4 border border-slate-200 dark:border-slate-800">
                      <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-500 dark:text-emerald-400 mb-2">
                        <Cpu className="h-4 w-4" />
                        Cloud Solution &amp; Outcome
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {/* Features & Challenges */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white mb-3">
                        Key Features &amp; CV Highlights
                      </h4>
                      <ul className="space-y-2">
                        {project.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                          >
                            <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white mb-3">
                        Engineering Challenges &amp; Outcome
                      </h4>
                      <ul className="space-y-2">
                        {project.challenges.map((ch) => (
                          <li
                            key={ch}
                            className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                          >
                            <ArrowRight className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                            <span>{ch}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 rounded-lg bg-blue-500/10 border border-blue-500/20 px-3.5 py-2.5 text-xs text-sky-600 dark:text-sky-300 font-medium">
                        Outcome: {project.outcome}
                      </p>
                    </div>
                  </div>

                  {/* Tech Badges */}
                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200/70 dark:border-slate-800 pt-5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
                      Tools Used:
                    </span>
                    {project.tools.map((tool) => (
                      <Badge key={tool} variant="subtle" className="text-xs">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </TiltCard>
            </FadeUp>
          ))}
        </div>
      </div>

      {/* Architecture Deep-Dive Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel border border-sky-400/30 p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close architecture modal"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <Badge variant="cyan" className="mb-3">
                {activeProject.category}
              </Badge>
              <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white pr-8">
                {activeProject.title}
              </h3>
              <p className="mt-1 text-sm text-sky-400">{activeProject.subtitle}</p>

              <div className="mt-5">
                <ArchitecturePreview project={activeProject} />
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white mb-1.5">
                    End-to-End Architecture Flow
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeProject.cloudArchitecture}
                  </p>
                </div>

                <div>
                  <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white mb-2">
                    Exact Resume Bullet Points
                  </h4>
                  <ul className="space-y-2">
                    {activeProject.cvBullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 border-t border-slate-800 pt-4">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="primary" size="sm">
                    <Github className="h-4 w-4" />
                    Open GitHub Profile
                  </Button>
                </a>
                <Button variant="secondary" size="sm" onClick={() => setActiveProject(null)}>
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
