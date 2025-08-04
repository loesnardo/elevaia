import React, { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { SimulationWizard } from '@/components/SimulationWizard';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/ui/stat-card';
import { DataTable, Column } from '@/components/ui/data-table';
import { SmartAction } from '@/components/ui/smart-action';
import { 
  Plus, 
  Calendar, 
  Clock, 
  Target, 
  BookOpen,
  Eye,
  Trash2,
  RotateCcw
} from 'lucide-react';

// Mock data para histórico
const mockSimulations = [
  {
    id: 1,
    date: '2024-01-20',
    examType: 'ENEM',
    subjects: ['Matemática', 'Português'],
    questions: 20,
    score: 85,
    timeSpent: 45,
    status: 'completed'
  },
  {
    id: 2,
    date: '2024-01-18',
    examType: 'Concurso',
    subjects: ['Direito', 'Português'],
    questions: 30,
    score: 72,
    timeSpent: 60,
    status: 'completed'
  },
  {
    id: 3,
    date: '2024-01-15',
    examType: 'Vestibular',
    subjects: ['História', 'Geografia', 'Matemática'],
    questions: 25,
    score: 0,
    timeSpent: 0,
    status: 'in_progress'
  }
];

const Simulados = () => {
  const [showWizard, setShowWizard] = useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success">Concluído</Badge>;
      case 'in_progress':
        return <Badge variant="warning">Em Andamento</Badge>;
      default:
        return <Badge variant="outline">Pendente</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Meus Simulados</h1>
            <p className="text-muted-foreground">
              Crie simulados personalizados com IA ou continue onde parou
            </p>
          </div>
          
          <Button 
            onClick={() => setShowWizard(true)}
            variant="primary"
            size="lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            Criar Novo Simulado
          </Button>
        </div>

        {/* AI Suggestions */}
        <Card title="Sugestões Personalizadas da IA" variant="elevated">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <SmartAction
              title="Template: Reforço"
              description="Geografia - 20 questões focadas nas suas maiores dificuldades identificadas"
              actionText="Usar Template"
              variant="primary"
              priority="high"
              size="compact"
              icon={<Target className="w-4 h-4 text-accent-primary" />}
              onAction={() => console.log('Criando simulado de Geografia...')}
            />
            
            <SmartAction
              title="Template: Revisão Rápida"
              description="História - 10 questões sobre tópicos que você já domina bem"
              actionText="Iniciar Revisão"
              variant="success"
              priority="medium"
              size="compact"
              showSparkles={false}
              icon={<BookOpen className="w-4 h-4 text-secondary" />}
              onAction={() => console.log('Iniciando revisão de História...')}
            />
            
            <SmartAction
              title="Template: Desafio Misto"
              description="25 questões multidisciplinares baseadas no seu nível atual"
              actionText="Aceitar Desafio"
              variant="secondary"
              priority="low"
              size="compact"
              showSparkles={false}
              icon={<Clock className="w-4 h-4 text-muted-foreground" />}
              onAction={() => console.log('Iniciando desafio misto...')}
            />
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            title="Total de Simulados"
            value={mockSimulations.length}
            icon={BookOpen}
            trend={{
              value: 2,
              isPositive: true,
              label: "este mês"
            }}
          />

          <StatCard
            title="Média de Acertos"
            value={`${Math.round(mockSimulations.filter(s => s.status === 'completed').reduce((acc, curr) => acc + curr.score, 0) / mockSimulations.filter(s => s.status === 'completed').length)}%`}
            icon={Target}
            trend={{
              value: 0,
              isPositive: true,
              label: "últimos simulados"
            }}
          />

          <StatCard
            title="Tempo Médio"
            value={`${Math.round(mockSimulations.filter(s => s.status === 'completed').reduce((acc, curr) => acc + curr.timeSpent, 0) / mockSimulations.filter(s => s.status === 'completed').length)}min`}
            icon={Clock}
            trend={{
              value: 0,
              isPositive: true,
              label: "por simulado"
            }}
          />
        </div>

        {/* Histórico com Tabela Aprimorada */}
        <Card 
          title="Histórico de Simulados"
          variant="elevated"
        >
          <div className="space-y-4">
            {/* Header com estatísticas */}
            <div className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-accent-primary rounded-full"></div>
                  Total: <strong>{mockSimulations.length}</strong>
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  Concluídos: <strong>{mockSimulations.filter(s => s.status === 'completed').length}</strong>
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  Em andamento: <strong>{mockSimulations.filter(s => s.status === 'in_progress').length}</strong>
                </span>
              </div>
              <Badge variant="success" size="sm">
                Média geral: {Math.round(mockSimulations.filter(s => s.status === 'completed').reduce((acc, curr) => acc + curr.score, 0) / mockSimulations.filter(s => s.status === 'completed').length)}%
              </Badge>
            </div>

            <DataTable
              columns={[
                {
                  key: 'date',
                  header: 'Data',
                  sortable: true,
                  width: '15%',
                  render: (simulation) => (
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      {formatDate(simulation.date)}
                    </div>
                  )
                },
                {
                  key: 'examType',
                  header: 'Tipo',
                  sortable: true,
                  width: '12%',
                  render: (simulation) => (
                    <Badge variant="outline">{simulation.examType}</Badge>
                  )
                },
                {
                  key: 'subjects',
                  header: 'Matérias',
                  width: '25%',
                  render: (simulation) => (
                    <div className="flex flex-wrap gap-1">
                      {simulation.subjects.slice(0, 2).map((subject: string) => (
                        <Badge key={subject} variant="secondary" size="sm">
                          {subject}
                        </Badge>
                      ))}
                      {simulation.subjects.length > 2 && (
                        <Badge variant="muted" size="sm">
                          +{simulation.subjects.length - 2}
                        </Badge>
                      )}
                    </div>
                  )
                },
                {
                  key: 'questions',
                  header: 'Questões',
                  sortable: true,
                  width: '10%',
                  accessor: 'questions'
                },
                {
                  key: 'score',
                  header: 'Pontuação',
                  sortable: true,
                  width: '15%',
                  render: (simulation) => (
                    simulation.status === 'completed' ? (
                      <div className="flex items-center gap-2">
                        <Badge variant={simulation.score >= 80 ? 'success' : simulation.score >= 60 ? 'warning' : 'destructive'}>
                          {simulation.score}%
                        </Badge>
                      </div>
                    ) : (
                      <span className="text-muted-foreground">Pendente</span>
                    )
                  )
                },
                {
                  key: 'status',
                  header: 'Status',
                  width: '12%',
                  render: (simulation) => getStatusBadge(simulation.status)
                },
                {
                  key: 'actions',
                  header: 'Ações',
                  className: 'text-right',
                  width: '11%',
                  render: (simulation) => (
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm" title="Revisar">
                        <Eye className="w-4 h-4" />
                      </Button>
                      {simulation.status === 'completed' && (
                        <Button variant="ghost" size="sm" title="Refazer">
                          <RotateCcw className="w-4 h-4" />
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" title="Excluir" className="text-destructive hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  )
                }
              ]}
              data={mockSimulations}
              sortable={true}
              onSort={(key, direction) => console.log('Sorting by:', key, direction)}
              emptyStateComponent={
                <div className="text-center py-8">
                  <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Nenhum simulado encontrado</h3>
                  <p className="text-muted-foreground mb-4">
                    Crie seu primeiro simulado para começar a praticar
                  </p>
                  <Button onClick={() => setShowWizard(true)} variant="primary">
                    <Plus className="w-4 h-4 mr-2" />
                    Criar Primeiro Simulado
                  </Button>
                </div>
              }
            />
          </div>
        </Card>

        {/* Wizard Modal */}
        <Dialog open={showWizard} onOpenChange={setShowWizard}>
          <DialogContent className="max-w-5xl max-h-[90vh] overflow-auto">
            <DialogHeader>
              <DialogTitle>Criar Novo Simulado</DialogTitle>
            </DialogHeader>
            <SimulationWizard />
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default Simulados;