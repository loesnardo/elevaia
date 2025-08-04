import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { BookOpen, Brain, Zap } from 'lucide-react';

interface SubjectCardProps {
  subject: string;
  icon: string;
  questionCount: number;
  difficulty: 'easy' | 'medium' | 'hard';
  source: 'ai' | 'bank' | 'real';
  onSelect?: () => void;
  isSelected?: boolean;
}

const subjectIcons: Record<string, string> = {
  'Matemática': '📐',
  'Português': '📚',
  'História': '🏛️',
  'Geografia': '🌍',
  'Ciências': '🔬',
  'Direito': '⚖️',
  'Física': '🔭',
  'Química': '⚗️',
  'Biologia': '🧬',
  'Informática': '💻'
};

const difficultyConfig = {
  easy: { label: 'Fácil', color: 'bg-secondary' },
  medium: { label: 'Médio', color: 'bg-accent' },
  hard: { label: 'Difícil', color: 'bg-destructive' }
};

const sourceConfig = {
  ai: { label: 'IA', icon: Brain, color: 'text-primary' },
  bank: { label: 'Banco', icon: BookOpen, color: 'text-muted-foreground' },
  real: { label: 'Prova Real', icon: Zap, color: 'text-accent' }
};

export const SubjectCard = ({ 
  subject, 
  icon, 
  questionCount, 
  difficulty, 
  source, 
  onSelect,
  isSelected 
}: SubjectCardProps) => {
  const diffConfig = difficultyConfig[difficulty];
  const srcConfig = sourceConfig[source];
  const SourceIcon = srcConfig.icon;
  const subjectIcon = subjectIcons[subject] || icon;

  return (
    <Card 
      className={cn(
        'p-4 cursor-pointer transition-all duration-300 hover:shadow-educational hover:-translate-y-1',
        isSelected && 'ring-2 ring-primary shadow-glow',
        'glass-card'
      )}
      onClick={onSelect}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="text-2xl">{subjectIcon}</div>
          <div>
            <h3 className="font-semibold text-card-foreground">{subject}</h3>
            <p className="text-sm text-muted-foreground">{questionCount} questões</p>
          </div>
        </div>
        <SourceIcon className={cn('w-5 h-5', srcConfig.color)} />
      </div>
      
      <div className="flex items-center justify-between">
        <Badge className={cn(diffConfig.color, 'text-white')}>
          {diffConfig.label}
        </Badge>
        <Badge variant="outline" className="text-xs">
          {srcConfig.label}
        </Badge>
      </div>
    </Card>
  );
};