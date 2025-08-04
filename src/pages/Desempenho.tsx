import React from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { OverviewCards } from '@/components/OverviewCards';
import { PerformanceBySubjectChart } from '@/components/PerformanceBySubjectChart';
import { ProgressOverTimeChart } from '@/components/ProgressOverTimeChart';
import { StrengthsWeaknessesChart } from '@/components/StrengthsWeaknessesChart';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { EmptyState } from '@/components/EmptyState';
import { Card } from '@/components/ui/card';
import { SmartAction } from '@/components/ui/smart-action';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Target, TrendingUp, BookOpen, Sparkles } from 'lucide-react';

// Mock data para simular uma API
const mockStatsData = {
  overview: {
    totalSimulations: { value: 24, trend: 15.3, isPositive: true },
    averageScore: { value: 78.5, trend: 8.2, isPositive: true },
    studyTime: { value: 42, trend: -2.1, isPositive: false },
    ranking: { value: 47, trend: 12, isPositive: true }
  },
  subjectPerformance: [
    { subject: 'Matemática', score: 85, maxScore: 100 },
    { subject: 'Português', score: 72, maxScore: 100 },
    { subject: 'História', score: 91, maxScore: 100 },
    { subject: 'Geografia', score: 68, maxScore: 100 },
    { subject: 'Ciências', score: 79, maxScore: 100 },
    { subject: 'Direito', score: 83, maxScore: 100 }
  ],
  progressOverTime: [
    { date: '2024-01-01', score: 65, average: 70 },
    { date: '2024-01-08', score: 68, average: 70 },
    { date: '2024-01-15', score: 72, average: 71 },
    { date: '2024-01-22', score: 75, average: 72 },
    { date: '2024-01-29', score: 78, average: 73 },
    { date: '2024-02-05', score: 82, average: 74 },
    { date: '2024-02-12', score: 85, average: 75 },
    { date: '2024-02-19', score: 79, average: 75 }
  ],
  strengthsWeaknesses: [
    { skill: 'Álgebra', score: 85, fullMark: 100 },
    { skill: 'Geometria', score: 78, fullMark: 100 },
    { skill: 'Trigonometria', score: 72, fullMark: 100 },
    { skill: 'Estatística', score: 90, fullMark: 100 },
    { skill: 'Análise', score: 68, fullMark: 100 },
    { skill: 'Funções', score: 82, fullMark: 100 }
  ]
};

const Desempenho = () => {
  // Usando dados estáticos diretamente
  const statsData = mockStatsData;
  const isLoading = false;

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Análise de Desempenho</h1>
          <p className="text-muted-foreground">
            Acompanhe seu progresso e identifique áreas de melhoria
          </p>
        </div>

        {/* Content */}
        {isLoading ? (
          <LoadingSpinner />
        ) : !statsData ? (
          <EmptyState />
        ) : (
          <>
            {/* Overview Cards */}
            <OverviewCards data={statsData.overview} />

            {/* Interactive Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card 
                title="Performance por Matéria" 
                variant="elevated"
                interactive={true}
                className="group"
              >
                <PerformanceBySubjectChart data={statsData.subjectPerformance} />
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-xs text-muted-foreground">💡 Clique em uma matéria para ver ações personalizadas</p>
                </div>
              </Card>
              
              <Card 
                title="Progresso ao Longo do Tempo" 
                variant="elevated"
              >
                <ProgressOverTimeChart data={statsData.progressOverTime} />
                <div className="mt-4 flex items-center justify-between">
                  <Badge variant="success" size="sm">Tendência positiva</Badge>
                  <span className="text-xs text-muted-foreground">+8.2% este mês</span>
                </div>
              </Card>
            </div>

            {/* Detailed Analysis and Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card 
                title="Análise de Habilidades" 
                variant="elevated"
                className="lg:col-span-2"
              >
                <StrengthsWeaknessesChart data={statsData.strengthsWeaknesses} />
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Button variant="secondary" size="sm" className="justify-start">
                    <Target className="w-4 h-4 mr-2" />
                    Focar em pontos fracos
                  </Button>
                  <Button variant="secondary" size="sm" className="justify-start">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Reforçar pontos fortes
                  </Button>
                </div>
              </Card>
              
              {/* Smart Actions and Insights */}
              <div className="space-y-6">
                <SmartAction
                  title="Ação Prioritária"
                  description="Geografia está 23 pontos abaixo da média. Simulado focado recomendado."
                  actionText="Criar Simulado de Geografia"
                  priority="high"
                  variant="primary"
                  size="compact"
                  icon={<BookOpen className="w-4 h-4 text-accent-primary" />}
                  onAction={() => console.log('Navegando para simulado de Geografia...')}
                />

                <SmartAction
                  title="Aproveite seu momentum"
                  description="História é seu ponto forte (91%). Mantenha a consistência com revisões rápidas."
                  actionText="Agendar Revisão"
                  priority="low"
                  variant="success"
                  size="compact"
                  showSparkles={false}
                  icon={<Sparkles className="w-4 h-4 text-secondary" />}
                  onAction={() => console.log('Agendando revisão...')}
                />

                <Card title="Conquistas Recentes" variant="elevated" padding="sm">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-accent-primary/10 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-accent-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Melhoria Consistente</p>
                        <p className="text-xs text-muted-foreground">5 semanas consecutivas de crescimento</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center">
                        <Target className="w-4 h-4 text-secondary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Meta Alcançada</p>
                        <p className="text-xs text-muted-foreground">78% de aproveitamento médio</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Desempenho;