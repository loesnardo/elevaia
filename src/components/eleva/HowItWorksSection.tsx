import React from 'react';
import { UserPlus, Brain, TrendingUp, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const HowItWorksSection = () => {
  const steps = [
    {
      icon: UserPlus,
      title: 'Criar',
      description: 'Faça seu cadastro e defina suas metas de estudo e áreas de interesse.',
      step: '01'
    },
    {
      icon: Brain,
      title: 'Praticar',
      description: 'Resolva simulados personalizados gerados pela nossa IA avançada.',
      step: '02'
    },
    {
      icon: TrendingUp,
      title: 'Evoluir',
      description: 'Acompanhe seu progresso e receba insights detalhados para melhorar.',
      step: '03'
    }
  ];

  return (
    <section className="py-[4.5rem] bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-poppins font-semibold text-4xl text-text-primary mb-4">
            Como Funciona
          </h2>
          <p className="font-inter text-xl text-text-secondary max-w-2xl mx-auto">
            Três passos simples para acelerar seu aprendizado e conquistar a aprovação
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <motion.div 
                key={index} 
                className="relative text-center group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.2,
                  ease: "easeOut"
                }}
                whileHover={{ y: -4 }}
                viewport={{ once: true }}
              >
                {/* Connection Line */}
                {index < steps.length - 1 && (
                   <motion.div 
                    className="hidden md:block absolute top-16 left-1/2 w-full h-0.5 bg-connection-line transform translate-x-1/2 z-0"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ 
                      duration: 0.8, 
                      delay: index * 0.2 + 0.4,
                      ease: "easeOut"
                    }}
                    style={{ transformOrigin: "left" }}
                    viewport={{ once: true }}
                  />
                )}
                
                {/* Step Card */}
                <motion.div 
                  className="relative bg-surface border border-border rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 z-10"
                  whileHover={{ 
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                  }}
                >
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-accent-primary text-white rounded-full flex items-center justify-center font-poppins font-semibold text-sm">
                    {step.step}
                  </div>
                  
                  {/* Icon */}
                  <div className="w-16 h-16 bg-accent-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent-primary/20 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-accent-primary" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="font-poppins font-semibold text-2xl text-text-primary mb-4">
                    {step.title}
                  </h3>
                  <p className="font-inter text-text-secondary leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Button */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <Button 
            variant="primary" 
            size="lg"
            className="px-8 py-4 text-lg font-semibold"
            onClick={() => window.location.href = '#planos'}
          >
            Começar Agora (É Grátis)
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;