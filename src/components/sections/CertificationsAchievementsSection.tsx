import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, FileCheck2, Info, Building2, Calendar, Mail } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, RESUME_PROFILE } from '@/data/resume';
import { SectionHeading } from '@/components/SectionHeading';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StaggerGrid, staggerItem } from '@/components/MotionPrimitives';

export function CertificationsAchievementsSection() {
  const [selectedCertId, setSelectedCertId] = useState<string | null>(null);

  return (
    <section id="certifications" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials & Milestones"
          title="Certifications &"
          highlight="Achievements"
          description="Verified certification titles extracted from Leegan's resume alongside key engineering and academic achievements."
        />

        {/* Certifications Grid */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {CERTIFICATIONS.map((cert) => {
            const isExpanded = selectedCertId === cert.id;
            return (
              <motion.div key={cert.id} variants={staggerItem}>
                <Card className="p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 to-cyan-500/20 border border-sky-500/25 text-sky-400">
                        <Award className="h-5 w-5" />
                      </div>
                      <Badge variant="default">{cert.category}</Badge>
                    </div>

                    <h3 className="mt-4 font-heading text-lg font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </h3>
                    <div className="mt-2 space-y-1 text-xs text-slate-500 dark:text-slate-400">
                      <p className="flex items-center gap-1.5 font-medium text-sky-500 dark:text-sky-400">
                        <Building2 className="h-3.5 w-3.5 shrink-0" />
                        <span>{cert.providerLabel}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        <span>Issued: {cert.issueDateLabel}</span>
                      </p>
                    </div>
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {cert.note}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="emerald" className="text-[10px]">
                        <FileCheck2 className="h-3 w-3" />
                        Listed on CV
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedCertId(isExpanded ? null : cert.id)}
                      >
                        <Info className="h-3.5 w-3.5" />
                        {isExpanded ? 'Hide Details' : 'Certificate Info'}
                      </Button>
                    </div>
                    {isExpanded && (
                      <div className="mt-2.5 space-y-2 rounded-lg bg-slate-100 dark:bg-[#0B1120] p-3 text-xs text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                        <div className="flex justify-between gap-2">
                          <span className="text-slate-500 dark:text-slate-400">Issuing Org:</span>
                          <span className="font-medium text-right">{cert.providerLabel}</span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-slate-500 dark:text-slate-400">Issue Date:</span>
                          <span className="font-medium">{cert.issueDateLabel}</span>
                        </div>
                        <div className="pt-1 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                          <span className="text-slate-500 dark:text-slate-400">Certificate copy:</span>
                          <a
                            href={`mailto:${RESUME_PROFILE.email}?subject=${encodeURIComponent(
                              `Certificate Verification Request: ${cert.title} (${cert.providerLabel})`
                            )}`}
                            className="inline-flex items-center gap-1 font-medium text-sky-500 dark:text-sky-400 hover:underline"
                          >
                            <Mail className="h-3 w-3" />
                            Request Copy
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </StaggerGrid>

        {/* Achievements */}
        <div className="mb-8 text-center">
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Key <span className="gradient-text">Achievements</span>
          </h3>
        </div>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ACHIEVEMENTS.map((item) => (
            <motion.div key={item.title} variants={staggerItem}>
              <Card className="p-6 h-full animated-gradient-border">
                <div className="flex items-center justify-between mb-4">
                  <Trophy className="h-6 w-6 text-amber-400" />
                  <span className="font-heading text-xl font-extrabold gradient-text">
                    {item.metric}
                  </span>
                </div>
                <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white">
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
    </section>
  );
}
