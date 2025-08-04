import React from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ProgressBar } from '@/components/ui/progress-bar';
import { StatCard } from '@/components/ui/stat-card';
import { SmartAction } from '@/components/ui/smart-action';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Target, 
  Trophy, 
  Clock, 
  BookOpen, 
  TrendingUp,
  Calendar,
  Users
} from 'lucide-react';

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Welcome Section with Smart Action */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-foreground">Bem-vindo de volta!</h1>
              <Badge variant="success" size="sm">7º lugar hoje</Badge>
            </div>
            <p className="text-muted-foreground">
              Vamos continuar sua jornada de estudos. Sua próxima ação recomendada:
            </p>
          </div>

          {/* Smart Action Hub */}
          <SmartAction
            title="Reforce sua maior dificuldade"
            description="Geografia está com 68% de aproveitamento. Um simulado focado pode elevar sua nota em até 15 pontos."
            actionText="Criar Simulado de Geografia"
            priority="high"
            variant="primary"
            icon={<Target className="w-4 h-4 text-accent-primary" />}
            onAction={() => console.log('Navegando para simulado de Geografia...')}
          />
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Simulados Feitos"
            value={24}
            icon={BookOpen}
            trend={{
              value: 15,
              isPositive: true,
              label: "desde ontem"
            }}
          />

          <StatCard
            title="Média de Acertos"
            value="78%"
            icon={Target}
            trend={{
              value: 5,
              isPositive: true,
              label: "desde a semana passada"
            }}
          />

          <StatCard
            title="Horas Estudadas"
            value="24h"
            icon={Clock}
            trend={{
              value: 0,
              isPositive: true,
              label: "esta semana"
            }}
          />

          <StatCard
            title="Ranking"
            value="#47"
            icon={Trophy}
            trend={{
              value: 0,
              isPositive: true,
              label: "entre 1,234 usuários"
            }}
          />
        </div>

        {/* Daily Goals and Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Daily Goals */}
          <Card 
            title="Metas Diárias"
            variant="elevated"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Questões resolvidas</span>
                <Badge variant="success" size="sm">8/10</Badge>
              </div>
              <ProgressBar
                percentage={80}
                color="success"
                showPercentage={false}
              />

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Tempo de estudo</span>
                <Badge variant="warning" size="sm">45min/60min</Badge>
              </div>
              <ProgressBar
                percentage={75}
                color="warning"
                showPercentage={false}
              />

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Matérias praticadas</span>
                <Badge variant="muted" size="sm">2/3</Badge>
              </div>
              <ProgressBar
                percentage={67}
                color="secondary"
                showPercentage={false}
              />
            </div>
          </Card>

          {/* Progress by Subject */}
          <Card 
            title="Progresso por Matéria"
            variant="elevated"
          >
            <div className="space-y-4">
              <ProgressBar
                percentage={85}
                color="primary"
                label="Matemática"
              />

              <ProgressBar
                percentage={72}
                color="warning"
                label="Português"
              />

              <ProgressBar
                percentage={91}
                color="success"
                label="História"
              />

              <ProgressBar
                percentage={68}
                color="destructive"
                label="Geografia"
              />
            </div>
          </Card>

          {/* Insights and Recommendations */}
          <Card 
            title="Insights da IA"
            variant="elevated"
          >
            <div className="space-y-4">
              <SmartAction
                title="Sessão de revisão sugerida"
                description="Baseado no seu padrão de erros, revise 'Regra de Três' em Matemática."
                actionText="Iniciar Revisão"
                priority="medium"
                variant="secondary"
                size="compact"
                icon={<Brain className="w-4 h-4 text-primary" />}
                showSparkles={false}
                onAction={() => console.log('Iniciando revisão...')}
              />

              <div className="border-t pt-4">
                <h4 className="font-medium mb-3 text-sm">Atividade Recente</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="w-2 h-2 bg-accent-primary rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Simulado de Matemática</p>
                      <p className="text-xs text-muted-foreground">Há 2 horas - 87% de acertos</p>
                    </div>
                    <Badge variant="success" size="sm">Excelente</Badge>
                  </div>

                  <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Chat com IA sobre Física</p>
                      <p className="text-xs text-muted-foreground">Há 5 horas - 15 perguntas</p>
                    </div>
                    <Badge variant="info" size="sm">Ativo</Badge>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Connected Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <Card 
            title="Ações Rápidas"
            variant="elevated"
          >
            <div className="grid grid-cols-2 gap-4">
              <Button variant="primary" className="h-16 flex flex-col items-center justify-center gap-1">
                <Brain className="w-5 h-5" />
                <span className="text-sm">Novo Simulado IA</span>
              </Button>
              
              <Button variant="secondary" className="h-16 flex flex-col items-center justify-center gap-1">
                <Users className="w-5 h-5" />
                <span className="text-sm">Chat com IA</span>
              </Button>
              
              <Button variant="secondary" className="h-16 flex flex-col items-center justify-center gap-1">
                <Trophy className="w-5 h-5" />
                <span className="text-sm">Ver Ranking</span>
              </Button>

              <Button variant="secondary" className="h-16 flex flex-col items-center justify-center gap-1">
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm">Desempenho</span>
              </Button>
            </div>
          </Card>

          {/* Study Streak */}
          <Card 
            title="Sequência de Estudos"
            variant="elevated"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-accent-primary">12 dias</h3>
                <p className="text-sm text-muted-foreground">Sequência atual</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-accent-primary">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">Meta: 30 dias</span>
                </div>
              </div>
            </div>
            
            <ProgressBar
              percentage={40}
              color="success"
              label="Progresso para próximo marco"
              showPercentage={true}
            />
            
            <div className="mt-4 p-3 bg-accent-primary/10 rounded-lg border border-accent-primary/20">
              <p className="text-sm text-accent-primary font-medium">
                🔥 Continue assim! Mais 3 dias para desbloquear o badge "Estudioso"
              </p>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;