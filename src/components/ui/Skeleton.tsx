import { cn } from '@/utils/cn';

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800',
        className,
      )}
      data-testid="skeleton"
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="glass rounded-2xl p-4">
      <Skeleton className="mb-4 aspect-square w-full" />
      <Skeleton className="mb-2 h-4 w-2/3" />
      <Skeleton className="mb-4 h-4 w-1/3" />
      <Skeleton className="h-9 w-full rounded-full" />
    </div>
  );
}