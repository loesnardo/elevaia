import React from 'react';
import { Bot, User, Brain } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatMessageProps {
  content: string;
  variant: 'user' | 'ai';
  timestamp: Date;
  isAnimated?: boolean;
}

export const ChatMessage = ({ content, variant, timestamp, isAnimated = true }: ChatMessageProps) => {
  const baseClasses = 'flex gap-3';
  
  const containerClasses = cn(
    baseClasses,
    variant === 'user' ? 'justify-end' : 'justify-start',
    isAnimated && 'animate-in slide-in-from-bottom-2'
  );

  const balloonBaseClasses = 'relative px-4 py-3 text-sm leading-relaxed w-auto fit-content';
  
  const variantClasses = {
    user: 'bg-secondary text-white rounded-xl rounded-tr-none max-w-[75%]',
    ai: 'bg-green-50 dark:bg-green-950 text-card-foreground rounded-xl rounded-tl-none max-w-[75%]'
  };

  const balloonClasses = cn(balloonBaseClasses, variantClasses[variant]);

  const avatarClasses = cn(
    'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
    variant === 'user' ? 'bg-secondary' : 'bg-secondary'
  );

  return (
    <div className="mb-6">
      <div className={containerClasses}>
        {variant === 'ai' && (
          <div className={avatarClasses}>
            <Brain className="w-4 h-4 text-white" />
          </div>
        )}
        
        <div className={balloonClasses}>
          <p className="whitespace-pre-wrap word-wrap-break-word overflow-wrap-break-word">{content}</p>
        </div>

        {variant === 'user' && (
          <div className={avatarClasses}>
            <User className="w-4 h-4 text-white" />
          </div>
        )}
      </div>
      
      {/* Timestamp outside and below the balloon */}
      <div className={cn(
        'flex text-xs text-muted-foreground mt-1 px-2',
        variant === 'user' ? 'justify-end pr-12' : 'justify-start pl-12'
      )}>
        {timestamp.toLocaleTimeString('pt-BR', { 
          hour: '2-digit', 
          minute: '2-digit' 
        })}
      </div>
    </div>
  );
};