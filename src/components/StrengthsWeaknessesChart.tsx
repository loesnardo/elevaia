import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface SkillData {
  skill: string;
  score: number;
  fullMark: number;
}

interface StrengthsWeaknessesChartProps {
  data: SkillData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const score = payload[0].value;
    const getPerformanceLevel = (score: number) => {
      if (score >= 85) return 'Excelente';
      if (score >= 75) return 'Bom';
      if (score >= 65) return 'Regular';
      return 'Precisa melhorar';
    };

    return (
      <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
        <p className="font-medium">{label}</p>
        <p className="text-primary">
          Pontuação: <span className="font-semibold">{score}%</span>
        </p>
        <p className="text-xs text-muted-foreground">
          Nível: {getPerformanceLevel(score)}
        </p>
      </div>
    );
  }
  return null;
};

export const StrengthsWeaknessesChart: React.FC<StrengthsWeaknessesChartProps> = ({ data }) => {
  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          🎯 Análise Detalhada - Matemática
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={data} margin={{ top: 20, right: 80, bottom: 20, left: 80 }}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis 
                dataKey="skill" 
                tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
              />
              <PolarRadiusAxis 
                angle={90} 
                domain={[0, 100]} 
                tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
              />
              <Radar
                name="Proficiência"
                dataKey="score"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary))"
                fillOpacity={0.2}
                strokeWidth={2}
                dot={{ r: 4, fill: 'hsl(var(--primary))' }}
              />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        
        {/* Skills Summary */}
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
          {data.map((skill, index) => (
            <div key={index} className="flex justify-between items-center p-2 bg-muted/50 rounded">
              <span>{skill.skill}</span>
              <span className={`font-medium ${
                skill.score >= 80 ? 'text-secondary' : 
                skill.score >= 70 ? 'text-accent' : 'text-destructive'
              }`}>
                {skill.score}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};