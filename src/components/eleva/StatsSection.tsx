import React, { useState, useEffect } from 'react';
import { Users, Star, BookOpen, Trophy, ArrowRight } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';

// Hook for count-up animation
const useCountUp = (end: number, duration: number = 2000, isInView: boolean = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration, isInView]);

  return count;
};

const StatsSection = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    {
      icon: Users,
      number: '+10.000',
      rawNumber: 10000,
      prefix: '+',
      suffix: '',
      label: 'Alunos Aprovados',
      description: 'Estudantes conquistaram suas vagas em concursos e vestibulares'
    },
    {
      icon: Star,
      number: '94%',
      rawNumber: 94,
      prefix: '',
      suffix: '%',
      label: 'Taxa de Satisfação',
      description: 'Dos usuários recomendam nossa plataforma para outros estudantes'
    },
    {
      icon: BookOpen,
      number: '+3Mi',
      rawNumber: 3000000,
      prefix: '+',
      suffix: 'Mi',
      label: 'Questões Resolvidas',
      description: 'Milhões de questões resolvidas e feedback gerado pela nossa IA'
    },
    {
      icon: Trophy,
      number: '87%',
      rawNumber: 87,
      prefix: '',
      suffix: '%',
      label: 'Taxa de Aprovação',
      description: 'Dos nossos usuários ativos são aprovados em seus objetivos'
    }
  ];

  // Helper function to format numbers
  const formatNumber = (num: number, prefix: string, suffix: string) => {
    if (suffix === 'Mi') {
      return `${prefix}${(num / 1000000).toFixed(0)}Mi`;
    }
    if (suffix === '%') {
      return `${num}%`;
    }
    if (prefix === '+' && num >= 1000) {
      return `+${(num / 1000).toFixed(0)}.000`;
    }
    return `${prefix}${num}${suffix}`;
  };

  return (
    <section className="py-[4.5rem] bg-gradient-to-r from-accent-primary/5 via-background to-accent-primary/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header with motion */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="font-poppins font-semibold text-4xl text-text-primary mb-4">
            Números que Impressionam
          </h2>
          <p className="font-inter text-xl text-text-secondary max-w-2xl mx-auto">
            Resultados reais de uma comunidade de estudantes determinados
          </p>
        </motion.div>

        {/* Stats Grid with ref for intersection observer */}
        <div ref={ref} className="flex flex-wrap gap-8 items-stretch justify-center md:justify-between lg:justify-between">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            const animatedCount = useCountUp(stat.rawNumber, 2000, isInView);
            
            return (
              <motion.div 
                key={index}
                className="text-center flex-1 min-w-[250px] max-w-[300px] flex"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
              >
                <div className="bg-surface border border-border rounded-xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group h-full w-full flex flex-col">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-accent-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent-primary/20 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-accent-primary" />
                  </div>
                  
                  {/* Animated Number */}
                  <div className="font-poppins font-bold text-4xl text-accent-primary mb-2">
                    {formatNumber(animatedCount, stat.prefix, stat.suffix)}
                  </div>
                  
                  {/* Label */}
                  <h3 className="font-poppins font-semibold text-xl text-text-primary mb-3">
                    {stat.label}
                  </h3>
                  
                  {/* Description */}
                  <p className="font-inter text-text-secondary text-sm leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Button */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        >
          <Button 
            variant="primary" 
            size="lg"
            asChild
          >
            <a href="#planos" className="inline-flex items-center gap-2">
              Junte-se aos Alunos de Sucesso
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;