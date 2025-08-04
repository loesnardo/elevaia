import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend } from 'recharts';

interface ProgressData {
  date: string;
  score: number;
  average: number;
}

interface ProgressOverTimeChartProps {
  data: ProgressData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const formatDate = (dateStr: string) => {
      return new Date(dateStr).toLocaleDateString('pt-BR');
    };

    return (
      <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
        <p className="font-medium">{formatDate(label)}</p>
        <p className="text-primary">
          Sua pontuação: <span className="font-semibold">{payload[0].value}%</span>
        </p>
        <p className="text-secondary">
          Média geral: <span className="font-semibold">{payload[1].value}%</span>
        </p>
        <p className="text-xs text-muted-foreground">
          {payload[0].value > payload[1].value ? 'Acima da média!' : 'Abaixo da média'}
        </p>
      </div>
    );
  }
  return null;
};

export const ProgressOverTimeChart: React.FC<ProgressOverTimeChartProps> = ({ data }) => {
  const overallAverage = data.reduce((acc, curr) => acc + curr.score, 0) / data.length;

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          📈 Evolução ao Longo do Tempo
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="date" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickFormatter={(date) => new Date(date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                domain={[60, 100]}
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              {/* Linha de referência da média geral */}
              <ReferenceLine 
                y={overallAverage} 
                stroke="hsl(var(--muted-foreground))" 
                strokeDasharray="5 5" 
                label={`Sua média: ${overallAverage.toFixed(1)}%`}
              />
              
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="hsl(var(--primary))" 
                strokeWidth={3}
                dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, fill: 'hsl(var(--primary))' }}
                name="Sua Pontuação"
              />
              
              <Line 
                type="monotone" 
                dataKey="average" 
                stroke="hsl(var(--secondary))" 
                strokeWidth={2}
                strokeDasharray="3 3"
                dot={{ fill: 'hsl(var(--secondary))', strokeWidth: 2, r: 3 }}
                name="Média da Plataforma"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};