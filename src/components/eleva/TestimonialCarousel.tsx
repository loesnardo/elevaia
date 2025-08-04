import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const TestimonialCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'center',
    loop: true,
    skipSnaps: false,
    dragFree: false
  });

  const [currentSlide, setCurrentSlide] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const testimonials = [
    {
      quote: "O cronograma da Eleva IA organizou minha vida. Antes, eu estava perdida em um mar de matérias para o ENEM. Agora, sei exatamente o que estudar a cada dia. A sensação de controle é incrível e minha confiança para a prova de Medicina aumentou 200%!",
      name: "Sofia L.",
      role: "Pré-Vestibular (Medicina)",
      resultTag: "Aprovada em Medicina",
      avatar: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158"
    },
    {
      quote: "Os simulados personalizados são a melhor parte. Consigo criar provas focadas exatamente nos tópicos que tenho mais dificuldade em Cálculo III. Minhas notas subiram de 6 para 8.5 em um semestre. É como ter um professor particular.",
      name: "Bruno R.",
      role: "Estudante de Engenharia",
      resultTag: "+20% na Média",
      avatar: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d"
    },
    {
      quote: "A comunidade e os rankings fizeram toda a diferença. Estudar para concurso é solitário, mas na Eleva IA encontrei apoio e uma competição saudável que me mantém motivado todos os dias. O banco de questões é o mais completo que já vi.",
      name: "Mariana C.",
      role: "Concurseira (Carreiras Policiais)",
      resultTag: "Comunidade Ativa",
      avatar: "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b"
    }
  ];

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
    setCurrentSlide(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    
    onSelect();
    
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="depoimentos" className="py-[4.5rem] bg-gradient-to-b from-background to-surface/30">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-poppins font-semibold text-4xl text-text-primary mb-4">
            Histórias de Sucesso
          </h2>
          <p className="font-inter text-xl text-text-secondary max-w-2xl mx-auto">
            Descubra como nossos alunos transformaram seus resultados com a Eleva IA
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Carousel */}
          <div 
            className="overflow-hidden" 
            ref={emblaRef}
          >
            <div className="flex">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index}
                  className="flex-[0_0_100%] md:flex-[0_0_75%] lg:flex-[0_0_60%] min-w-0 px-3"
                >
                  <motion.div
                    className="relative bg-surface border border-border/60 rounded-3xl p-5 lg:p-6 shadow-sm hover:shadow-md transition-all duration-500 group h-full"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    {/* Result Tag - Positioned in top-right corner */}
                    <div className="absolute top-3 right-3 lg:top-4 lg:right-4 z-20">
                      <div className="inline-flex items-center px-3 py-1.5 bg-accent-primary text-white rounded-full shadow-sm hover:shadow-md transition-shadow duration-300">
                        <span className="text-xs font-semibold">
                          {testimonial.resultTag}
                        </span>
                      </div>
                    </div>

                    {/* Testimonial Content */}
                    <div className="relative z-10">
                      {/* Quote Text - Enhanced Typography */}
                      <blockquote className="font-inter text-lg lg:text-xl leading-relaxed text-text-secondary mb-6 italic font-light pt-6">
                        "{testimonial.quote}"
                      </blockquote>

                      {/* Attribution */}
                      <figure className="flex items-center gap-3">
                        {/* Avatar - Perfect Circle with Enhanced Border */}
                        <div className="relative">
                          <img
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            className="w-12 h-12 lg:w-14 lg:h-14 rounded-full object-cover border-2 border-muted/20 shadow-sm hover:shadow-md transition-shadow duration-300"
                            onError={(e) => {
                              const target = e.currentTarget;
                              const fallback = target.nextElementSibling as HTMLElement;
                              target.style.display = 'none';
                              if (fallback) {
                                fallback.style.display = 'flex';
                              }
                            }}
                          />
                          <div 
                            className="w-12 h-12 lg:w-14 lg:h-14 bg-accent-primary/10 rounded-full hidden items-center justify-center border-2 border-muted/20 shadow-sm"
                          >
                            <span className="font-poppins font-bold text-sm text-accent-primary">
                              {testimonial.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                        </div>

                        {/* Name and Role - Enhanced Typography */}
                        <div>
                          <figcaption className="font-poppins font-bold text-lg lg:text-xl text-text-primary mb-0.5">
                            {testimonial.name}
                          </figcaption>
                          <p className="font-inter text-sm lg:text-base text-text-secondary font-medium">
                            {testimonial.role}
                          </p>
                        </div>
                      </figure>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows - Enhanced Styling */}
          <button
            className={`absolute left-2 lg:-left-6 top-1/2 -translate-y-1/2 z-30 w-14 h-14 lg:w-16 lg:h-16 bg-surface border-2 border-border/20 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:bg-accent-primary hover:border-accent-primary hover:scale-110 group ${
              !canScrollPrev ? 'opacity-40 cursor-not-allowed' : 'hover:shadow-2xl'
            }`}
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            aria-label="Previous testimonial"
          >
            <ChevronLeft className={`w-6 h-6 lg:w-7 lg:h-7 transition-all duration-300 ${
              !canScrollPrev ? 'text-text-secondary' : 'text-text-primary group-hover:text-white group-hover:translate-x-[-1px]'
            }`} strokeWidth={2.5} />
          </button>

          <button
            className={`absolute right-2 lg:-right-6 top-1/2 -translate-y-1/2 z-30 w-14 h-14 lg:w-16 lg:h-16 bg-surface border-2 border-border/20 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:bg-accent-primary hover:border-accent-primary hover:scale-110 group ${
              !canScrollNext ? 'opacity-40 cursor-not-allowed' : 'hover:shadow-2xl'
            }`}
            onClick={scrollNext}
            disabled={!canScrollNext}
            aria-label="Next testimonial"
          >
            <ChevronRight className={`w-6 h-6 lg:w-7 lg:h-7 transition-all duration-300 ${
              !canScrollNext ? 'text-text-secondary' : 'text-text-primary group-hover:text-white group-hover:translate-x-[1px]'
            }`} strokeWidth={2.5} />
          </button>
        </div>

        {/* Progress Bar - Enhanced and Refined */}
        <div className="mt-12 max-w-lg mx-auto">
          <div className="w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#2ECC71] transition-all duration-500 ease-out rounded-full"
              style={{ width: `${testimonials.length > 1 ? (currentSlide / (testimonials.length - 1)) * 100 : 100}%` }}
            />
          </div>
          <div className="flex justify-between items-center mt-4">
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
              {testimonials.length > 1 ? Math.round((currentSlide / (testimonials.length - 1)) * 100) : 100}% concluído
            </span>
            <span className="text-xs text-gray-600 dark:text-gray-400">
              {testimonials.length} histórias
            </span>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-16 text-center">
          <Button 
            variant="primary" 
            size="lg"
            asChild
          >
            <a href="#planos" className="flex items-center justify-center gap-2">
              Começar Minha História de Sucesso
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;