import React from 'react';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-[4.5rem] bg-gradient-to-b from-background to-accent-primary/5">
      <div className="max-w-3xl mx-auto px-6">
        {/* Main Offer Card */}
        <div className="bg-surface rounded-3xl p-12 shadow-lg text-center">
          {/* Headline */}
          <h2 className="font-bold text-4xl lg:text-5xl text-text-primary mb-8">
            Comece a Elevar seus Estudos. É Grátis.
          </h2>
          
          {/* Value Stack */}
          <ul className="space-y-4 mb-8 text-left max-w-md mx-auto">
            <li className="flex items-center gap-3">
              <Check className="w-5 h-5 text-accent-primary flex-shrink-0" />
              <span className="text-text-primary">Chat Tutor com IA disponível 24/7</span>
            </li>
            <li className="flex items-center gap-3">
              <Check className="w-5 h-5 text-accent-primary flex-shrink-0" />
              <span className="text-text-primary">Simulados Personalizados (até 3 por mês)</span>
            </li>
            <li className="flex items-center gap-3">
              <Check className="w-5 h-5 text-accent-primary flex-shrink-0" />
              <span className="text-text-primary">Análise de Desempenho Inicial</span>
            </li>
          </ul>
          
          {/* Primary CTA Button */}
          <div className="mb-8">
            <Button 
              variant="primary" 
              size="lg"
              className="h-auto py-4 px-8"
              asChild
            >
              <a href="/signup">
                Criar Minha Conta Gratuita
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </Button>
          </div>
          
          {/* Risk-Reversal Tags */}
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-accent-primary/10 rounded-full border border-accent-primary/20">
              <Check className="w-4 h-4 text-accent-primary" />
              <span className="text-sm text-text-primary">Sem Cartão de Crédito</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-accent-primary/10 rounded-full border border-accent-primary/20">
              <Check className="w-4 h-4 text-accent-primary" />
              <span className="text-sm text-text-primary">Acesso Imediato</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-accent-primary/10 rounded-full border border-accent-primary/20">
              <Check className="w-4 h-4 text-accent-primary" />
              <span className="text-sm text-text-primary">100% Gratuito</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;