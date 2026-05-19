import React, { ReactNode } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { cn } from '@/lib/utils';

interface ChapterProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function Chapter({ children, className, id }: ChapterProps) {
  const [ref, isInView] = useIntersectionObserver<HTMLElement>({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      id={id}
      className={cn(
        'min-h-screen flex flex-col items-center justify-center px-6 py-20 transition-all duration-1000 ease-out',
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12',
        className
      )}
    >
      <div className="max-w-4xl mx-auto w-full">
        {children}
      </div>
    </section>
  );
}
