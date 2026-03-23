import React from 'react';
import { cn } from '../constants';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn("animate-pulse bg-forest/5 rounded-2xl", className)} />
  );
}

export function ProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-forest/5 p-4 space-y-4">
      <Skeleton className="aspect-[4/5] w-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <div className="flex justify-between items-center pt-4">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-1 w-12" />
        </div>
      </div>
    </div>
  );
}
