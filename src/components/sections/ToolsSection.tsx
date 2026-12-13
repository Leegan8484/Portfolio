import { motion } from 'framer-motion';
import { FaAws } from 'react-icons/fa';
import {
  SiDocker,
  SiKubernetes,
  SiTerraform,
  SiLinux,
  SiGit,
  SiGithub,
  SiJenkins,
  SiPython,
  SiGnubash,
  SiAnsible,
  SiPrometheus,
  SiGrafana,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { SectionHeading } from '@/components/SectionHeading';
import { StaggerGrid, staggerItem } from '@/components/MotionPrimitives';

const TOOLS = [
  { name: 'AWS', Icon: FaAws, color: 'text-amber-400', role: 'Cloud Platform' },
  { name: 'Docker', Icon: SiDocker, color: 'text-sky-400', role: 'Containers' },
  { name: 'Kubernetes', Icon: SiKubernetes, color: 'text-blue-400', role: 'Orchestration' },
  { name: 'Terraform', Icon: SiTerraform, color: 'text-violet-400', role: 'IaC' },
  { name: 'Linux', Icon: SiLinux, color: 'text-emerald-400', role: 'OS & Admin' },
  { name: 'Git', Icon: SiGit, color: 'text-orange-400', role: 'Version Control' },
  { name: 'GitHub', Icon: SiGithub, color: 'text-slate-200', role: 'Repos & Actions' },
  { name: 'Jenkins', Icon: SiJenkins, color: 'text-rose-400', role: 'CI/CD Server' },
  { name: 'VS Code', Icon: VscVscode, color: 'text-sky-400', role: 'IDE' },
  { name: 'Python', Icon: SiPython, color: 'text-yellow-400', role: 'Automation' },
  { name: 'Bash', Icon: SiGnubash, color: 'text-lime-400', role: 'Shell Scripting' },
  { name: 'Ansible', Icon: SiAnsible, color: 'text-red-400', role: 'Config Mgmt' },
  { name: 'Prometheus', Icon: SiPrometheus, color: 'text-orange-500', role: 'Metrics' },
  { name: 'Grafana', Icon: SiGrafana, color: 'text-amber-400', role: 'Dashboards' },
];

export function ToolsSection() {
  return (
    <section id="tools" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Daily Toolchain"
          title="Tools &"
          highlight="Ecosystem"
          description="Core engineering tools across cloud provisioning, CI/CD automation, container orchestration, scripting, and observability."
        />

        <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {TOOLS.map(({ name, Icon, color, role }) => (
            <motion.div
              key={name}
              variants={staggerItem}
              whileHover={{ y: -6, scale: 1.03 }}
              className="group neu-card rounded-2xl p-4 text-center transition-all hover:border-sky-400/50 hover:shadow-glow"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900/70 border border-slate-800 group-hover:border-sky-400/40 transition-colors">
                <Icon className={`h-6 w-6 ${color} transition-transform duration-300 group-hover:scale-110`} />
              </div>
              <div className="font-heading text-sm font-semibold text-slate-900 dark:text-white">
                {name}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{role}</div>
            </motion.div>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
