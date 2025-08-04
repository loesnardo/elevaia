import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart3, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const EmptyState: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center py-16">
      <Card className="glass-card max-w-md">
        <CardContent className="pt-6 text-center space-y-6">
          <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center">
            <BarChart3 className="w-12 h-12 text-muted-foreground" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">Suas Estatísticas Aparecerão Aqui</h3>
            <p className="text-muted-foreground">
              Complete seu primeiro simulado para começar a acompanhar seu progresso e ver análises detalhadas do seu desempenho.
            </p>
          </div>
          
          <div className="space-y-3">
            <Button 
              onClick={() => navigate('/simulados')}
              className="w-full gradient-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              Criar Primeiro Simulado
            </Button>
            
            <p className="text-xs text-muted-foreground">
              Após completar simulados, você verá gráficos interativos, tendências de desempenho e recomendações personalizadas.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};