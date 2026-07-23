import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface BadgeProps {
  children: ReactNode;
  tone?: 'gold' | 'red' | 'neutral';
  className?: string;
}

const toneStyles: Record<NonNullable<BadgeProps['tone']>, string> = {
  gold: 'bg-gold-400/90 text-zinc-900',
  red: 'bg-rose-500 text-white',
  neutral: 'bg-zinc-900/80 text-white dark:bg-white/80 dark:text-zinc-900',
};

export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide',
        toneStyles[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}