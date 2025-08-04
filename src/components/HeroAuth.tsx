import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { User, Lock, Mail } from 'lucide-react';

interface HeroAuthProps {
  className?: string;
  onLoginSuccess?: () => void;
}

export const HeroAuth: React.FC<HeroAuthProps> = ({ className, onLoginSuccess }) => {
  const navigate = useNavigate();
  const { signIn, signUp, user } = useAuth();
  const [mode, setMode] = useState<'login' | 'cadastro'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Auto-redirect when user becomes authenticated
  useEffect(() => {
    if (user && !isLoading) {
      console.log('🎯 Usuário detectado no HeroAuth, redirecionando...');
      setTimeout(() => {
        navigate('/chat');
        if (onLoginSuccess) onLoginSuccess();
      }, 500);
    }
  }, [user, isLoading, navigate, onLoginSuccess]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setIsLoading(true);
    console.log('🚀 Iniciando processo de autenticação, modo:', mode);

    try {
      if (mode === 'login') {
        console.log('📝 Chamando signIn...');
        await signIn(email, password);
        console.log('✅ signIn concluído com sucesso');
        setMessage('Login realizado com sucesso!');
        // O redirecionamento será feito pelo useEffect quando user for definido
      } else {
        // Basic validation for signup
        if (password.length < 6) {
          throw new Error('A senha deve ter pelo menos 6 caracteres');
        }
        
        console.log('📝 Chamando signUp...');
        await signUp(email, password, name);
        console.log('✅ signUp concluído com sucesso');
        setTimeout(() => {
          console.log('🏠 Navegando para chat...');
          navigate('/chat');
          if (onLoginSuccess) onLoginSuccess();
        }, 1500);
      }
    } catch (error) {
      console.error('❌ Erro no handleSubmit:', error);
      setMessage(error instanceof Error ? error.message : 'Algo deu errado.');
    } finally {
      console.log('🔄 Finalizando loading state');
      setIsLoading(false);
    }
  };

  return (
    <div className={`w-full max-w-md bg-surface border border-border p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 ${className}`}>
      {/* Botões de Alternância */}
      <div className="flex rounded-lg bg-background p-1 mb-8 border border-border">
        <Button
          onClick={() => setMode('login')}
          variant={mode === 'login' ? 'primary' : 'secondary'}
          className="flex-1 py-3 px-4"
        >
          Login
        </Button>
        <Button
          onClick={() => setMode('cadastro')}
          variant={mode === 'cadastro' ? 'primary' : 'secondary'}
          className="flex-1 py-3 px-4"
        >
          Cadastre-se
        </Button>
      </div>

      {/* Formulário */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {mode === 'cadastro' && (
          <div className="space-y-2">
            <label className="font-inter text-sm font-medium text-text-primary">Nome Completo</label>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite seu nome completo"
              required
              className="h-12 bg-background border-border focus:border-accent-primary focus:ring-accent-primary/20 transition-colors font-inter"
            />
          </div>
        )}
        
        <div className="space-y-2">
          <label className="font-inter text-sm font-medium text-text-primary">E-mail</label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Digite seu e-mail"
            required
            className="h-12 bg-background border-border focus:border-accent-primary focus:ring-accent-primary/20 transition-colors font-inter"
          />
        </div>
        
        <div className="space-y-2">
          <label className="font-inter text-sm font-medium text-text-primary">Senha</label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Digite sua senha"
            required
            className="h-12 bg-background border-border focus:border-accent-primary focus:ring-accent-primary/20 transition-colors font-inter"
          />
        </div>
        
        <Button
          type="submit" 
          disabled={isLoading}
          variant="primary"
          size="lg"
          className="w-full"
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processando...
            </div>
          ) : (
            mode === 'login' ? 'Fazer Login' : 'Criar Conta'
          )}
        </Button>
      </form>
      
      {message && (
        <div className={`mt-6 text-center font-inter text-sm p-4 rounded-lg border transition-all duration-300 animate-fade-in-up ${
          message.includes('sucesso') 
            ? 'text-accent-primary bg-accent-primary/10 border-accent-primary/20' 
            : 'text-destructive bg-destructive/5 border-destructive/20'
        }`}>
          {message}
        </div>
      )}
    </div>
  );
};