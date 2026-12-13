import { useState, type ComponentType } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  HardDrive,
  Shield,
  Network,
  Database,
  Activity,
  Zap,
  Globe,
  FileCode2,
  Scale,
  TrendingUp,
  Boxes,
  Bell,
  Inbox,
} from 'lucide-react';
import { FaAws } from 'react-icons/fa';
import { AWS_SERVICES, type AwsServiceItem } from '@/data/resume';
import { SectionHeading } from '@/components/SectionHeading';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StaggerGrid, staggerItem } from '@/components/MotionPrimitives';

const SERVICE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  ec2: Cpu,
  s3: HardDrive,
  iam: Shield,
  vpc: Network,
  rds: Database,
  cloudwatch: Activity,
  lambda: Zap,
  route53: Globe,
  cloudformation: FileCode2,
  alb: Scale,
  asg: TrendingUp,
  ecs: Boxes,
  eks: Boxes,
  sns: Bell,
  sqs: Inbox,
};

export function AwsSection() {
  const [filter, setFilter] = useState<'all' | AwsServiceItem['status']>('all');

  const filteredServices =
    filter === 'all' ? AWS_SERVICES : AWS_SERVICES.filter((s) => s.status === filter);

  return (
    <section id="aws" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="AWS Cloud Stack"
          title="Dedicated Amazon Web Services"
          highlight="Capabilities"
          description="Services highlighted directly in Leegan's resume and academic AWS deployments, paired with core AWS ecosystem services aligned with his DevOps stack."
        />

        {/* Filter Controls */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
          {(
            [
              { id: 'all', label: `All Services (${AWS_SERVICES.length})` },
              {
                id: 'Used in CV',
                label: `Directly Evidenced in CV (${AWS_SERVICES.filter((s) => s.status === 'Used in CV').length})`,
              },
              {
                id: 'Core Ecosystem',
                label: `Core Ecosystem / Roadmap (${AWS_SERVICES.filter((s) => s.status === 'Core Ecosystem').length})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                filter === tab.id
                  ? 'bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 text-white shadow-glow'
                  : 'glass-panel text-slate-600 dark:text-slate-300 hover:border-sky-400/50'
              }`}
            >
              <FaAws className="h-4 w-4 text-amber-400" />
              {tab.label}
            </button>
          ))}
        </div>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredServices.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || FaAws;
            const isCv = service.status === 'Used in CV';
            return (
              <motion.div key={service.id} variants={staggerItem}>
                <Card className="group p-5 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/15 via-blue-500/15 to-cyan-500/15 border border-sky-500/20 text-sky-400 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                            {service.name}
                          </h3>
                          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                            {service.category}
                          </span>
                        </div>
                      </div>
                      <Badge variant={isCv ? 'emerald' : 'amber'} className="text-[10px] shrink-0">
                        {isCv ? 'CV Verified' : 'Ecosystem'}
                      </Badge>
                    </div>

                    <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-slate-200/70 dark:border-slate-800 pt-3 text-xs text-slate-500 dark:text-slate-400">
                    {service.cvContext}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
