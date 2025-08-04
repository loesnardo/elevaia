import React from 'react';
import { Brain, Target, BarChart3, Zap, Shield, Users, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const FeaturesSection = () => {
  const features = [
    {
      icon: Brain,
      title: 'IA Personalizada',
      description: 'Algoritmos avançados criam questões adaptadas ao seu nível de conhecimento e estilo de aprendizagem, garantindo máxima eficácia nos estudos.',
      highlight: 'Tecnologia de ponta'
    },
    {
      icon: Target,
      title: 'Foco Inteligente',
      description: 'Nossa IA identifica automaticamente suas áreas de maior dificuldade e cria planos de estudo personalizados para otimizar seu tempo.',
      highlight: 'Resultados 3x mais rápidos'
    },
    {
      icon: BarChart3,
      title: 'Análise Detalhada',
      description: 'Relatórios completos com métricas avançadas, gráficos de evolução e comparativos que mostram exatamente onde você precisa melhorar.',
      highlight: 'Insights profundos'
    },
    {
      icon: Zap,
      title: 'Feedback Instantâneo',
      description: 'Receba explicações detalhadas e dicas de melhoria imediatamente após cada questão, acelerando seu processo de aprendizagem.',
      highlight: 'Aprendizado acelerado'
    },
    {
      icon: Shield,
      title: 'Banco de Questões',
      description: 'Mais de 3 milhões de questões atualizadas, validadas por especialistas e organizadas por matéria, assunto e nível de dificuldade.',
      highlight: 'Conteúdo premium'
    },
    {
      icon: Users,
      title: 'Comunidade Ativa',
      description: 'Conecte-se com outros estudantes, participe de rankings e desafios, compartilhe conquistas e mantenha-se motivado.',
      highlight: 'Rede de apoio'
    }
  ];

  return (
    <section id="funcionalidades" className="py-20 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-poppins font-semibold text-4xl text-text-primary mb-4">
            Funcionalidades que Fazem a Diferença
          </h2>
          <p className="font-inter text-xl text-text-secondary max-w-3xl mx-auto">
            Tecnologia de ponta para acelerar seu aprendizado e maximizar suas chances de aprovação
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            const isReversed = index % 2 !== 0;
            
            return (
              <motion.div 
                key={index}
                className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8 group`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.6, 
                  delay: (index % 2) * 0.2,
                  ease: "easeOut"
                }}
              >
                {/* Icon Side */}
                <motion.div 
                  className="flex-shrink-0"
                  initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ 
                    duration: 0.6, 
                    delay: (index % 2) * 0.2 + 0.2,
                    ease: "easeOut"
                  }}
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-accent-primary to-accent-primary/80 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                </motion.div>
                
                {/* Content Side */}
                <motion.div 
                  className={`space-y-4 ${isReversed ? 'lg:text-right' : 'lg:text-left'} text-center lg:text-left`}
                  initial={{ opacity: 0, x: isReversed ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ 
                    duration: 0.6, 
                    delay: (index % 2) * 0.2 + 0.3,
                    ease: "easeOut"
                  }}
                >
                  <div className="space-y-2">
                    <div className="inline-block bg-accent-primary/10 text-accent-primary px-3 py-1 rounded-full text-sm font-inter font-medium">
                      {feature.highlight}
                    </div>
                    <h3 className="font-poppins font-semibold text-2xl text-text-primary">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="font-inter text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <Button 
            variant="primary" 
            size="lg"
            className="group"
            onClick={() => {
              const planosSection = document.getElementById('planos');
              planosSection?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            DESBLOQUEAR TODAS AS FUNCIONALIDADES
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;