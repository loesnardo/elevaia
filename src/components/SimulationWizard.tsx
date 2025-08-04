import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { WizardStep } from '@/components/ui/wizard-step';
import { SubjectCard } from '@/components/ui/subject-card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WizardData {
  subjects: string[];
  questionCount: number;
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit: number;
  examType: string;
}

const examTypes = [
  { id: 'enem', name: 'ENEM', description: 'Exame Nacional do Ensino Médio' },
  { id: 'concurso', name: 'Concurso Público', description: 'Provas de concursos diversos' },
  { id: 'vestibular', name: 'Vestibular', description: 'Provas de ingresso universitário' },
  { id: 'oab', name: 'OAB', description: 'Ordem dos Advogados do Brasil' },
];

const subjects = [
  { name: 'Matemática', icon: '📐', questionCount: 20, difficulty: 'medium', source: 'ai' },
  { name: 'Português', icon: '📚', questionCount: 15, difficulty: 'medium', source: 'bank' },
  { name: 'História', icon: '🏛️', questionCount: 12, difficulty: 'easy', source: 'real' },
  { name: 'Geografia', icon: '🌍', questionCount: 10, difficulty: 'medium', source: 'ai' },
  { name: 'Direito', icon: '⚖️', questionCount: 25, difficulty: 'hard', source: 'bank' },
  { name: 'Ciências', icon: '🔬', questionCount: 18, difficulty: 'medium', source: 'ai' },
];

const steps = [
  { number: 1, title: 'Tipo' },
  { number: 2, title: 'Matérias' },
  { number: 3, title: 'Config' },
  { number: 4, title: 'Confirmar' },
];

export const SimulationWizard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [wizardData, setWizardData] = useState<WizardData>({
    subjects: [],
    questionCount: 20,
    difficulty: 'medium',
    timeLimit: 60,
    examType: ''
  });

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const toggleSubject = (subject: string) => {
    setWizardData(prev => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter(s => s !== subject)
        : [...prev.subjects, subject]
    }));
  };

  const handleCreateSimulation = async () => {
    // TODO: Integrate with webhook
    console.log('Creating simulation with:', wizardData);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Progress Steps */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center">
          {steps.map((step, index) => (
            <WizardStep
              key={step.number}
              step={step.number}
              title={step.title}
              isActive={currentStep === step.number}
              isCompleted={currentStep > step.number}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            {currentStep === 1 && 'Escolha o Tipo de Prova'}
            {currentStep === 2 && 'Selecione as Matérias'}
            {currentStep === 3 && 'Configure seu Simulado'}
            {currentStep === 4 && 'Confirme os Detalhes'}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="min-h-[400px]">
          {/* Step 1: Exam Type */}
          {currentStep === 1 && (
            <div className="space-y-4">
              {examTypes.map((exam) => (
                <div
                  key={exam.id}
                  className={cn(
                    'p-4 rounded-lg border-2 cursor-pointer transition-all duration-300',
                    wizardData.examType === exam.id 
                      ? 'border-primary bg-primary/5 shadow-md' 
                      : 'border-muted hover:border-primary/50'
                  )}
                  onClick={() => setWizardData(prev => ({ ...prev, examType: exam.id }))}
                >
                  <h3 className="font-semibold text-lg">{exam.name}</h3>
                  <p className="text-muted-foreground">{exam.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Step 2: Subjects */}
          {currentStep === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subjects.map((subject) => (
                <SubjectCard
                  key={subject.name}
                  subject={subject.name}
                  icon={subject.icon}
                  questionCount={subject.questionCount}
                  difficulty={subject.difficulty as 'easy' | 'medium' | 'hard'}
                  source={subject.source as 'ai' | 'bank' | 'real'}
                  isSelected={wizardData.subjects.includes(subject.name)}
                  onSelect={() => toggleSubject(subject.name)}
                />
              ))}
            </div>
          )}

          {/* Step 3: Configuration */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Número de Questões</label>
                <div className="flex gap-2">
                  {[10, 20, 30, 50].map((count) => (
                    <Button
                      key={count}
                      variant={wizardData.questionCount === count ? 'default' : 'outline'}
                      onClick={() => setWizardData(prev => ({ ...prev, questionCount: count }))}
                    >
                      {count}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Dificuldade</label>
                <div className="flex gap-2">
                  {[
                    { id: 'easy', label: 'Fácil' },
                    { id: 'medium', label: 'Médio' },
                    { id: 'hard', label: 'Difícil' }
                  ].map((diff) => (
                    <Button
                      key={diff.id}
                      variant={wizardData.difficulty === diff.id ? 'default' : 'outline'}
                      onClick={() => setWizardData(prev => ({ ...prev, difficulty: diff.id as 'easy' | 'medium' | 'hard' }))}
                    >
                      {diff.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Tempo Limite (minutos)</label>
                <div className="flex gap-2">
                  {[30, 60, 90, 120].map((time) => (
                    <Button
                      key={time}
                      variant={wizardData.timeLimit === time ? 'default' : 'outline'}
                      onClick={() => setWizardData(prev => ({ ...prev, timeLimit: time }))}
                    >
                      {time}min
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2">Tipo de Prova</h3>
                  <Badge className="bg-primary text-primary-foreground">
                    {examTypes.find(e => e.id === wizardData.examType)?.name}
                  </Badge>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-2">Matérias Selecionadas</h3>
                  <div className="flex flex-wrap gap-2">
                    {wizardData.subjects.map((subject) => (
                      <Badge key={subject} variant="outline">{subject}</Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Configurações</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>{wizardData.questionCount} questões</p>
                    <p>Dificuldade: {wizardData.difficulty}</p>
                    <p>Tempo: {wizardData.timeLimit} minutos</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <Button 
          variant="outline" 
          onClick={prevStep}
          disabled={currentStep === 1}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Anterior
        </Button>
        
        {currentStep < 4 ? (
          <Button 
            onClick={nextStep}
            disabled={
              (currentStep === 1 && !wizardData.examType) ||
              (currentStep === 2 && wizardData.subjects.length === 0)
            }
            className="gradient-primary"
          >
            Próximo
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button 
            onClick={handleCreateSimulation}
            className="gradient-primary"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Criar Simulado
          </Button>
        )}
      </div>
    </div>
  );
};