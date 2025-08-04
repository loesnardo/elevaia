import { useMemo } from 'react';
import { cn } from "@/lib/utils";

interface PasswordStrengthIndicatorProps {
  password: string;
}

interface StrengthResult {
  score: number;
  label: string;
  color: string;
  suggestions: string[];
}

export const PasswordStrengthIndicator: React.FC<PasswordStrengthIndicatorProps> = ({ password }) => {
  const strength = useMemo((): StrengthResult => {
    if (!password) {
      return { score: 0, label: '', color: '', suggestions: [] };
    }

    let score = 0;
    const suggestions: string[] = [];

    // Critérios de força da senha
    if (password.length >= 8) {
      score += 1;
    } else {
      suggestions.push('Use pelo menos 8 caracteres');
    }

    if (password.length >= 12) {
      score += 1;
    } else if (password.length >= 8) {
      suggestions.push('Use 12+ caracteres para maior segurança');
    }

    if (/[a-z]/.test(password)) {
      score += 1;
    } else {
      suggestions.push('Inclua letras minúsculas');
    }

    if (/[A-Z]/.test(password)) {
      score += 1;
    } else {
      suggestions.push('Inclua letras maiúsculas');
    }

    if (/\d/.test(password)) {
      score += 1;
    } else {
      suggestions.push('Inclua números');
    }

    if (/[^A-Za-z0-9]/.test(password)) {
      score += 1;
    } else {
      suggestions.push('Inclua símbolos (!@#$%^&*)');
    }

    // Penaliza padrões comuns
    if (/(.)\1{2,}/.test(password)) {
      score -= 1;
      suggestions.push('Evite repetir caracteres');
    }

    if (/123|abc|qwe|password/i.test(password)) {
      score -= 1;
      suggestions.push('Evite sequências e palavras comuns');
    }

    // Determina força baseada na pontuação
    if (score <= 2) {
      return {
        score: 1,
        label: 'Fraca',
        color: 'bg-destructive',
        suggestions
      };
    } else if (score <= 4) {
      return {
        score: 2,
        label: 'Média',
        color: 'bg-accent',
        suggestions
      };
    } else {
      return {
        score: 3,
        label: 'Forte',
        color: 'bg-secondary',
        suggestions: []
      };
    }
  }, [password]);

  if (!password) return null;

  return (
    <div className="space-y-2">
      {/* Barra de força */}
      <div className="flex items-center gap-2">
        <div className="flex gap-1 flex-1">
          {[1, 2, 3].map((level) => (
            <div
              key={level}
              className={cn(
                "h-2 rounded-full flex-1 transition-colors",
                level <= strength.score ? strength.color : 'bg-muted'
              )}
            />
          ))}
        </div>
        <span className={cn(
          "text-xs font-medium",
          strength.score === 1 && "text-destructive",
          strength.score === 2 && "text-accent",
          strength.score === 3 && "text-secondary"
        )}>
          {strength.label}
        </span>
      </div>

      {/* Sugestões */}
      {strength.suggestions.length > 0 && (
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Sugestões para melhorar:</p>
          <ul className="text-xs text-muted-foreground space-y-0.5">
            {strength.suggestions.slice(0, 3).map((suggestion, index) => (
              <li key={index} className="flex items-center gap-1">
                <span className="w-1 h-1 bg-muted-foreground rounded-full" />
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      )}

      {strength.score === 3 && (
        <p className="text-xs text-secondary flex items-center gap-1">
          <span className="w-1 h-1 bg-secondary rounded-full" />
          Senha forte! Sua conta está bem protegida.
        </p>
      )}
    </div>
  );
};