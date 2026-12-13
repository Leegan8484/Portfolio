import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'relative overflow-hidden inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 text-white shadow-[0_0_24px_rgba(59,130,246,0.35)] hover:shadow-[0_0_34px_rgba(56,189,248,0.6)] hover:-translate-y-0.5',
        secondary:
          'bg-[#111827]/90 dark:bg-[#111827]/90 text-slate-900 dark:text-slate-100 border border-sky-500/30 hover:border-sky-400/70 hover:bg-sky-500/10 hover:shadow-[0_0_20px_rgba(56,189,248,0.22)] hover:-translate-y-0.5',
        ghost:
          'text-slate-600 dark:text-slate-300 hover:text-sky-400 hover:bg-sky-500/10',
        outline:
          'border border-slate-300 dark:border-slate-700 bg-transparent hover:border-blue-500 hover:text-blue-500 dark:hover:text-sky-400',
      },
      size: {
        default: 'h-11 px-5 py-2.5',
        sm: 'h-9 px-3.5 text-xs',
        lg: 'h-12 px-7 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  withRipple?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, withRipple = true, onClick, children, ...props }, ref) => {
    const [ripples, setRipples] = React.useState<{ x: number; y: number; id: number }[]>([]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (withRipple) {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = Date.now();
        setRipples((prev) => [...prev, { x, y, id }]);
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== id));
        }, 650);
      }
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        onClick={handleClick}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {ripples.map((r) => (
          <span
            key={r.id}
            style={{ left: r.x, top: r.y }}
            className="pointer-events-none absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/35 animate-ripple"
          />
        ))}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
