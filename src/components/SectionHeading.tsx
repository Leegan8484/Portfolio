import { FadeUp } from '@/components/MotionPrimitives';
import { Badge } from '@/components/ui/badge';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
}: SectionHeadingProps) {
  return (
    <FadeUp
      className={
        align === 'center'
          ? 'mx-auto mb-12 max-w-3xl text-center'
          : 'mb-10 max-w-3xl text-left'
      }
    >
      <Badge variant="default" className="mb-4 px-3.5 py-1 text-xs uppercase tracking-wider">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
        {eyebrow}
      </Badge>
      <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F9FAFB] sm:text-4xl lg:text-[2.65rem] leading-tight">
        {title}{' '}
        {highlight ? <span className="gradient-text">{highlight}</span> : null}
      </h2>
      {description ? (
        <p className="mt-4 text-base text-slate-600 dark:text-[#9CA3AF] sm:text-lg leading-relaxed">
          {description}
        </p>
      ) : null}
    </FadeUp>
  );
}
