import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cloud,
  Container,
  GitBranch,
  Terminal,
  Code2,
  Users,
  Sparkles,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data/resume';
import { SectionHeading } from '@/components/SectionHeading';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { viewportConfig } from '@/components/MotionPrimitives';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  cloud: Cloud,
  devops: Container,
  cicd: GitBranch,
  'os-net': Terminal,
  programming: Code2,
  soft: Users,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Arsenal"
          title="Skills &"
          highlight="DevOps Capabilities"
          description="Structured directly from resume proficiency levels—clearly distinguishing core hands-on technologies from foundational/basic skills."
        />

        {/* Filter Pills */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-glow'
                : 'glass-panel text-slate-600 dark:text-slate-300 hover:border-sky-400/50'
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-glow'
                  : 'glass-panel text-slate-600 dark:text-slate-300 hover:border-sky-400/50'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Sparkles;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Card className="p-6 sm:p-7 h-full">
                  <div className="flex items-start gap-3.5 mb-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-sky-400 border border-sky-500/25">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {category.skills.map((skill, sIdx) => (
                      <div key={skill.name} className="group space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-medium text-slate-800 dark:text-slate-100 group-hover:text-sky-400 transition-colors">
                              {skill.name}
                            </span>
                            {skill.source === 'inferred' && (
                              <Badge variant="amber" className="px-2 py-0 text-[10px]">
                                Inferred
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <Badge
                              variant={
                                skill.tag === 'Core'
                                  ? 'default'
                                  : skill.tag === 'Hands-on'
                                  ? 'cyan'
                                  : 'subtle'
                              }
                              className="px-2 py-0 text-[10px]"
                            >
                              {skill.tag}
                            </Badge>
                            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 w-9 text-right">
                              {skill.level}%
                            </span>
                          </div>
                        </div>

                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800/90">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={viewportConfig}
                            transition={{
                              duration: 0.85,
                              delay: 0.1 + sIdx * 0.05,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`h-full rounded-full ${
                              skill.tag === 'Basic'
                                ? 'bg-gradient-to-r from-slate-500 to-sky-500'
                                : 'bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.45)]'
                            }`}
                          />
                        </div>

                        {skill.detail ? (
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {skill.detail}
                          </p>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
