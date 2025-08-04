import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Brush, Legend } from 'recharts';

interface SubjectData {
  subject: string;
  score: number;
  maxScore: number;
}

interface PerformanceBySubjectChartProps {
  data: SubjectData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
        <p className="font-medium">{label}</p>
        <p className="text-primary">
          Pontuação: <span className="font-semibold">{payload[0].value}%</span>
        </p>
        <p className="text-xs text-muted-foreground">
          {payload[0].value >= 80 ? 'Excelente!' : payload[0].value >= 70 ? 'Bom desempenho' : 'Precisa melhorar'}
        </p>
      </div>
    );
  }
  return null;
};

export const PerformanceBySubjectChart: React.FC<PerformanceBySubjectChartProps> = ({ data }) => {
  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          📊 Desempenho por Matéria
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="subject" 
                stroke="hsl(var(--muted-foreground))"
                angle={-45}
                textAnchor="end"
                height={60}
                fontSize={12}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                domain={[0, 100]}
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar 
                dataKey="score" 
                fill="hsl(var(--primary))" 
                name="Pontuação (%)"
                radius={[4, 4, 0, 0]}
              />
              <Brush 
                dataKey="subject" 
                height={30} 
                stroke="hsl(var(--primary))"
                fill="hsl(var(--muted))"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};