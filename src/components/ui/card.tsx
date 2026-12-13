import * as React from 'react';
import { cn } from '@/lib/utils';

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-2xl glass-panel transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-[0_12px_36px_-10px_rgba(59,130,246,0.28)]',
        className
      )}
      {...props}
    />
  );
}
