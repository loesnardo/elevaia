import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Target, Clock, Trophy, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

interface OverviewData {
  totalSimulations: { value: number; trend: number; isPositive: boolean };
  averageScore: { value: number; trend: number; isPositive: boolean };
  studyTime: { value: number; trend: number; isPositive: boolean };
  ranking: { value: number; trend: number; isPositive: boolean };
}

interface OverviewCardsProps {
  data: OverviewData;
}

export const OverviewCards: React.FC<OverviewCardsProps> = ({ data }) => {
  const cards = [
    {
      title: 'Total de Simulados',
      value: data.totalSimulations.value,
      trend: data.totalSimulations.trend,
      isPositive: data.totalSimulations.isPositive,
      icon: BookOpen,
      suffix: ''
    },
    {
      title: 'Pontuação Média',
      value: data.averageScore.value,
      trend: data.averageScore.trend,
      isPositive: data.averageScore.isPositive,
      icon: Target,
      suffix: '%'
    },
    {
      title: 'Horas de Estudo',
      value: data.studyTime.value,
      trend: data.studyTime.trend,
      isPositive: data.studyTime.isPositive,
      icon: Clock,
      suffix: 'h'
    },
    {
      title: 'Posição no Ranking',
      value: data.ranking.value,
      trend: data.ranking.trend,
      isPositive: data.ranking.isPositive,
      icon: Trophy,
      suffix: 'º'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const TrendIcon = card.isPositive ? TrendingUp : TrendingDown;
        
        return (
          <Card key={index} className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {card.value}{card.suffix}
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <TrendIcon className={cn(
                  "h-3 w-3",
                  card.isPositive ? "text-secondary" : "text-destructive"
                )} />
                <span className={cn(
                  "font-medium",
                  card.isPositive ? "text-secondary" : "text-destructive"
                )}>
                  {card.isPositive ? '+' : ''}{card.trend}%
                </span>
                <span className="text-muted-foreground">vs. mês anterior</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};