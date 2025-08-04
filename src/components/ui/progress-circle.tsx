import React from 'react';
import { cn } from '@/lib/utils';

interface ProgressCircleProps {
  progress: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showText?: boolean;
}

export const ProgressCircle = ({ 
  progress, 
  size = 'md', 
  className,
  showText = true 
}: ProgressCircleProps) => {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16', 
    lg: 'w-24 h-24'
  };

  const textSize = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-lg'
  };

  const radius = size === 'sm' ? 18 : size === 'md' ? 26 : 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className={cn('relative', sizeClasses[size], className)}>
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        {/* Background circle */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          stroke="hsl(var(--muted))"
          strokeWidth="8"
          fill="transparent"
        />
        {/* Progress circle */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          stroke="hsl(var(--primary))"
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-300 ease-out"
        />
      </svg>
      {showText && (
        <div className={cn(
          'absolute inset-0 flex items-center justify-center font-bold text-primary',
          textSize[size]
        )}>
          {Math.round(progress)}%
        </div>
      )}
    </div>
  );
};