import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { Loader2, ArrowLeft, Eye, EyeOff, Check } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/theme-toggle';

const Signup = () => {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    setIsLoading(true);

    try {
      await signUp(email, password, name);
      navigate('/chat');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Erro desconhecido');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    // Placeholder for Google sign-in functionality
    console.log('Google sign-in clicked');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <Link 
            to="/"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao início
          </Link>
          <ThemeToggle />
        </div>
      </div>

      {/* Main Content - Two Column Layout */}
      <div className="container mx-auto px-4 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-7xl mx-auto">
          
          {/* Left Column - Persuasive Content */}
          <div className="space-y-8 lg:pr-8">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img 
                src="https://i.imgur.com/bN0YB48.png" 
                alt="Eleva.ai Logo" 
                className="object-contain"
                style={{ width: '40px', height: '40px' }}
              />
              <span className="font-poppins font-bold text-3xl text-text-primary">Eleva.ai</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-6">
              <h1 className="font-poppins font-bold text-4xl lg:text-5xl text-text-primary leading-tight">
                Comece a Transformar Seus Estudos Hoje.
              </h1>

              {/* Benefits List */}
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-accent-primary rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-inter text-lg text-text-primary">
                    Organize sua rotina com IA
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-accent-primary rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-inter text-lg text-text-primary">
                    Receba feedback instantâneo e personalizado
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-accent-primary rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-inter text-lg text-text-primary">
                    Junte-se a +10.000 alunos de sucesso
                  </span>
                </li>
              </ul>
            </div>

            {/* Testimonial */}
            <blockquote className="bg-accent-primary/5 border-l-4 border-accent-primary p-6 rounded-r-lg">
              <p className="font-inter text-lg text-text-primary italic mb-4">
                "A Eleva IA foi um divisor de águas na minha aprovação. Indispensável!"
              </p>
              <footer className="font-inter text-sm font-medium text-text-secondary">
                – Sofia L., Aprovada em Medicina
              </footer>
            </blockquote>
          </div>

          {/* Right Column - Signup Form */}
          <div className="w-full max-w-md mx-auto lg:mx-0">
            <Card className="bg-surface border border-border shadow-xl">
              <CardHeader className="text-center space-y-2">
                <CardTitle className="text-2xl font-bold text-text-primary font-poppins">
                  Cadastre-se
                </CardTitle>
                <CardDescription className="text-text-secondary font-inter">
                  Crie sua conta e comece a elevar seus estudos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Google Sign-In Button */}
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="w-full h-12 bg-white hover:bg-gray-50 border-gray-300 text-gray-700 font-medium"
                  onClick={handleGoogleSignIn}
                >
                  <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continuar com o Google
                </Button>

                {/* Divider */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-surface px-2 text-text-secondary font-inter">OU</span>
                  </div>
                </div>

                {/* Signup Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-primary font-inter">
                      Nome Completo
                    </label>
                    <Input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Digite seu nome completo"
                      required
                      className="h-12 bg-background border-border focus:border-accent-primary focus:ring-accent-primary/20 transition-colors font-inter"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-primary font-inter">
                      E-mail
                    </label>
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
                    <label className="text-sm font-medium text-text-primary font-inter">
                      Senha
                    </label>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Digite sua senha (mín. 6 caracteres)"
                        required
                        className="h-12 bg-background border-border focus:border-accent-primary focus:ring-accent-primary/20 transition-colors font-inter pr-12"
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-text-secondary hover:text-text-primary transition-colors" />
                        ) : (
                          <Eye className="h-4 w-4 text-text-secondary hover:text-text-primary transition-colors" />
                        )}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <div className="text-destructive text-sm p-3 bg-destructive/5 border border-destructive/20 rounded-lg font-inter">
                      {error}
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={isLoading}
                    variant="primary"
                    size="lg"
                    className="w-full font-semibold"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Criando Conta...
                      </div>
                    ) : (
                      'Criar Conta'
                    )}
                  </Button>
                </form>

                <div className="text-center">
                  <p className="text-text-secondary font-inter text-sm">
                    Já tem uma conta?{' '}
                    <Link 
                      to="/login" 
                      className="text-accent-primary hover:text-accent-primary/80 font-medium transition-colors"
                    >
                      Entrar
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;