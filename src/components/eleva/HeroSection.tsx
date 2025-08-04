import React, { useState, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import dashboardMockup from '@/assets/dashboard-mockup.png';

const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Track mouse movement for cursor glow effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Split headline into words for staggered animation
  const headlineWords = "Eleve seu Potencial.".split(" ");
  const subheadlineWords = "Conquiste a Aprovação com IA.".split(" ");

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };

  const wordVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      filter: "blur(4px)"
    },
    visible: { 
      opacity: 1, 
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.6
      }
    }
  };

  const mockupContainerVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        duration: 0.8
      }
    }
  };

  const mockupContentVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        delay: 0.3,
        duration: 0.8
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-surface to-background pt-16 overflow-hidden">
      {/* Interactive Cursor Glow */}
      <div 
        className="fixed pointer-events-none z-0 transition-transform duration-75 ease-out"
        style={{
          left: mousePosition.x - 200,
          top: mousePosition.y - 200,
          width: '400px',
          height: '400px',
          background: 'hsl(var(--accent-primary))',
          borderRadius: '50%',
          filter: 'blur(100px)',
          opacity: 0.15,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-[4.5rem]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:items-center">
          {/* Left Content - Tablet: Centered Block */}
          <div className="space-y-4 md:space-y-6 lg:pr-8 md:max-w-3xl md:mx-auto md:text-center lg:text-left lg:max-w-none lg:mx-0">
            {/* Main Heading with Staggered Animation */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-1 md:space-y-2"
            >
              <h1 className="font-poppins font-bold text-3xl md:text-5xl lg:text-6xl leading-tight text-text-primary">
                {headlineWords.map((word, index) => (
                  <motion.span 
                    key={index}
                    variants={wordVariants}
                    className="inline-block mr-3"
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>
              <div className="block text-accent-primary font-poppins font-bold text-3xl md:text-5xl lg:text-6xl leading-tight">
                {subheadlineWords.map((word, index) => (
                  <motion.span 
                    key={index + headlineWords.length}
                    variants={wordVariants}
                    className="inline-block mr-3"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
            </motion.div>
            
            {/* Social Proof - positioned right after headline */}
            <motion.div 
              className="flex flex-col sm:flex-row sm:items-center md:justify-center lg:justify-start gap-3 sm:gap-6 text-sm text-text-secondary font-inter pt-1 md:pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent-primary rounded-full"></div>
                + 500 alunos aprovados
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent-primary rounded-full"></div>
                94% de satisfação
              </div>
            </motion.div>

            {/* Platform Description */}
            <motion.p 
              className="font-inter text-lg md:text-xl text-text-secondary leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Plataforma de estudos com simulados personalizados, análise de desempenho e 
              feedback inteligente para acelerar seu aprendizado.
            </motion.p>

            {/* Magnetic CTA Button */}
            <motion.div 
              className="pt-2 md:pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
            >
              <motion.button
                className="inline-flex items-center justify-center gap-2 bg-accent-primary text-white font-semibold rounded-lg text-base md:text-lg px-6 md:px-8 py-3 md:py-4 h-auto shadow-lg transition-all duration-200 touch-manipulation hover:scale-105 hover:brightness-110"
                whileHover={{ 
                  y: -4,
                  boxShadow: "0 10px 30px hsl(var(--accent-primary) / 0.4)"
                }}
                whileTap={{ 
                  scale: 0.98
                }}
                transition={{ duration: 0.2 }}
                onClick={() => window.location.href = '#planos'}
              >
                Elevar Meus Estudos (Grátis)
                <ArrowRight className="h-4 w-4 md:h-5 md:w-5 ml-2" />
              </motion.button>
            </motion.div>
          </div>

          {/* Right Content - Platform Mockup - Tablet: Centered Below Text */}
          <div className="flex justify-center lg:justify-end mt-8 md:mt-12 lg:mt-0">
            <div className="w-full max-w-2xl md:max-w-4xl lg:max-w-2xl">
              <motion.div 
                className="relative"
                variants={mockupContainerVariants}
                initial="hidden"
                animate="visible"
              >
                {/* Browser Frame */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
                  {/* Browser Header */}
                  <div className="bg-gray-100 dark:bg-gray-700 px-4 py-3 flex items-center gap-2">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="bg-white dark:bg-gray-600 rounded px-3 py-1 text-xs text-gray-600 dark:text-gray-300">
                        eleva.ai/dashboard
                      </div>
                    </div>
                  </div>
                  {/* Dashboard Image with Content Animation */}
                  <motion.div 
                    className="relative"
                    variants={mockupContentVariants}
                  >
                    <img 
                      src={dashboardMockup} 
                      alt="Eleva IA Dashboard" 
                      className="w-full h-auto"
                    />
                    {/* Animated Glow Effect with Subtle Loop */}
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-t from-accent-primary/10 to-transparent pointer-events-none"
                      animate={{
                        opacity: [0.5, 0.8, 0.5]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    {/* Mobile Subtle Pulse Effect */}
                    <motion.div 
                      className="absolute top-4 right-4 w-3 h-3 bg-accent-primary rounded-full md:hidden"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.6, 1, 0.6]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </motion.div>
                </div>
                {/* Enhanced Shadow Glow */}
                <motion.div 
                  className="absolute -inset-4 bg-gradient-to-r from-accent-primary/20 to-transparent blur-xl opacity-30 -z-10"
                  animate={{
                    opacity: [0.2, 0.4, 0.2]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;