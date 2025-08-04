import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WizardStepProps {
  step: number;
  title: string;
  isActive: boolean;
  isCompleted: boolean;
  isLast?: boolean;
}

export const WizardStep = ({ step, title, isActive, isCompleted, isLast }: WizardStepProps) => {
  return (
    <div className="flex items-center">
      <div className="flex flex-col items-center">
        <div className={cn(
          'w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300',
          isCompleted && 'bg-secondary text-secondary-foreground shadow-md',
          isActive && !isCompleted && 'bg-primary text-primary-foreground shadow-glow animate-progress-glow',
          !isActive && !isCompleted && 'bg-muted text-muted-foreground'
        )}>
          {isCompleted ? (
            <Check className="w-5 h-5" />
          ) : (
            step
          )}
        </div>
        <span className={cn(
          'mt-2 text-sm font-medium text-center max-w-20 transition-colors',
          isActive && 'text-primary',
          isCompleted && 'text-secondary',
          !isActive && !isCompleted && 'text-muted-foreground'
        )}>
          {title}
        </span>
      </div>
      {!isLast && (
        <div className={cn(
          'w-16 h-0.5 mx-4 transition-colors duration-300',
          isCompleted ? 'bg-secondary' : 'bg-muted'
        )} />
      )}
    </div>
  );
};