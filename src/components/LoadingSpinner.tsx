import React from 'react';
import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'lg', 
  className 
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-4">
      <div className={cn(
        "animate-spin rounded-full border-4 border-muted border-t-primary",
        sizeClasses[size],
        className
      )} />
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold">Carregando análises...</h3>
        <p className="text-muted-foreground">
          Processando seus dados de desempenho
        </p>
      </div>
    </div>
  );
};