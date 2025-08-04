import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Ana Carolina Silva',
      role: 'Aprovada no TJ-SP',
      avatar: 'AC',
      rating: 5,
      text: 'A plataforma Eleva.ai foi fundamental para minha aprovação. A IA identificou exatamente onde eu precisava melhorar e criou um plano personalizado. Em 6 meses, passei de 60% para 85% de acertos!'
    },
    {
      name: 'Roberto Santos',
      role: 'Aprovado na Receita Federal',
      avatar: 'RS',
      rating: 5,
      text: 'Incrível como a análise de desempenho me ajudou a focar nos pontos certos. O feedback instantâneo economizou meses de estudo. Recomendo para qualquer concurseiro sério.'
    },
    {
      name: 'Mariana Costa',
      role: 'Medicina USP',
      avatar: 'MC',
      rating: 5,
      text: 'Os simulados da Eleva.ai são muito mais próximos da realidade do que outros cursos. A gamificação me manteve motivada durante todo o processo. Valeu cada minuto!'
    },
    {
      name: 'Felipe Oliveira',
      role: 'Aprovado na Polícia Civil',
      avatar: 'FO',
      rating: 5,
      text: 'Testei várias plataformas, mas nenhuma chegou perto da qualidade da Eleva.ai. A tecnologia de IA realmente funciona. Minha evolução foi impressionante!'
    }
  ];

  return (
    <section id="depoimentos" className="py-20 bg-surface/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-poppins font-semibold text-4xl text-text-primary mb-4">
            O que Nossos Alunos Dizem
          </h2>
          <p className="font-inter text-xl text-text-secondary max-w-2xl mx-auto">
            Histórias reais de estudantes que transformaram seus resultados
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-surface border border-border rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 group"
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-8 h-8 text-accent-primary/60" />
              </div>
              
              {/* Testimonial Text */}
              <p className="font-inter text-text-secondary leading-relaxed mb-6">
                "{testimonial.text}"
              </p>
              
              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent-primary text-accent-primary" />
                ))}
              </div>
              
              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent-primary/10 rounded-full flex items-center justify-center">
                  <span className="font-poppins font-semibold text-accent-primary">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <h4 className="font-poppins font-semibold text-text-primary">
                    {testimonial.name}
                  </h4>
                  <p className="font-inter text-sm text-text-secondary">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;