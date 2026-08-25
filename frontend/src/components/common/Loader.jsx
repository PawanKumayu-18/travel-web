import React from 'react';

export function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-3">
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-sand-dark border-t-coral" />
        <span className="font-mono text-xs tracking-widest text-ink-light">LOADING</span>
      </div>
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-ticket bg-white shadow-ticket">
      <div className="h-44 bg-sand-dark" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-3/4 rounded bg-sand-dark" />
        <div className="h-3 w-1/2 rounded bg-sand-dark" />
        <div className="h-3 w-1/3 rounded bg-sand-dark" />
      </div>
    </div>
  );
}

export function CardSkeletonGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}
