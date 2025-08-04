import React, { useState } from 'react';
import { Check, Crown, Lock, CreditCard, Star, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
const PricingSection = () => {
  const [isAnnual, setIsAnnual] = useState(true);
  const proPrice = {
    monthly: 49.90,
    annual: 37.43 // 25% discount from monthly
  };
  return <section id="planos" className="py-[4.5rem] bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Framing */}
        <div className="text-center mb-16">
          <h2 className="font-poppins font-semibold text-4xl text-text-primary mb-4">
            Um Plano para Cada Etapa da Sua Aprovação.
          </h2>
          <p className="font-inter text-xl text-text-secondary max-w-3xl mx-auto">
            Planos flexíveis para cada etapa do seu aprendizado. Cancele quando quiser.
          </p>
        </div>


        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Free Plan Card */}
          <motion.div initial={{
          opacity: 0,
          y: 50
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: 0.1
        }}>
            <Card className="h-full p-8 border-border flex flex-col">
              <div className="text-center mb-8">
                <h3 className="font-poppins font-semibold text-2xl text-text-primary mb-2">
                  Gratuito
                </h3>
                <div className="mb-4">
                  <span className="font-poppins font-bold text-4xl text-text-primary">
                    R$ 0
                  </span>
                </div>
                <p className="font-inter text-text-secondary">
                  O ponto de partida perfeito para organizar seus estudos.
                </p>
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                {['Chat Tutor com IA disponível 24/7', 'Simulados Personalizados (até 3 por mês)', 'Análise de Desempenho Inicial', 'Acesso a questões básicas', 'Relatórios simples'].map((feature, index) => <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent-primary mt-0.5 flex-shrink-0" />
                    <span className="font-inter text-text-secondary">{feature}</span>
                  </div>)}
              </div>

              <Button variant="outline" size="lg" className="w-full bg-white text-accent-primary border-accent-primary hover:bg-accent-primary hover:text-white hover:border-accent-primary transition-all duration-300 hover:scale-105" asChild>
                <a href="/signup">Começar gratuitamente </a>
              </Button>
            </Card>
          </motion.div>

          {/* PRO Plan Card */}
          <motion.div initial={{
          opacity: 0,
          y: 50
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: 0.2
        }} className="relative">
            {/* Popular Badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
              
            </div>

            <Card className="h-full p-8 border-accent-primary scale-105 shadow-lg shadow-accent-primary/20 flex flex-col">
              <div className="text-center mb-8">
                <h3 className="font-poppins font-semibold text-2xl text-text-primary mb-2">
                  Eleva PRO
                </h3>
                
                {/* Segmented Control */}
                <div className="flex justify-center mb-6">
                  <ToggleGroup type="single" value={isAnnual ? "annual" : "monthly"} onValueChange={value => setIsAnnual(value === "annual")} className="bg-muted border border-border rounded-full p-1 inline-flex">
                    <ToggleGroupItem value="monthly" className="rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 data-[state=on]:bg-accent-primary data-[state=on]:text-white data-[state=off]:text-text-secondary data-[state=off]:bg-transparent hover:data-[state=off]:text-text-primary">
                      Mensal
                    </ToggleGroupItem>
                    <ToggleGroupItem value="annual" className="rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 data-[state=on]:bg-accent-primary data-[state=on]:text-white data-[state=off]:text-text-secondary data-[state=off]:bg-transparent hover:data-[state=off]:text-text-primary inline-flex items-center gap-2">
                      Anual
                      <Badge className="bg-accent-primary text-white text-xs px-2 py-0.5 font-semibold transition-colors duration-200 hover:bg-[#28B463]"> Economize 25%</Badge>
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>
                
                <div className="mb-4">
                  <span className="font-poppins font-bold text-4xl text-accent-primary">
                    R$ {isAnnual ? proPrice.annual.toFixed(2) : proPrice.monthly.toFixed(2)}
                  </span>
                  <span className="font-inter text-text-secondary">/mês</span>
                   {isAnnual && <div className="text-sm text-text-secondary mt-1">
                       Cobrado R$ 449,16 anualmente.
                     </div>}
                </div>
                <p className="font-inter text-text-secondary">
                  A ferramenta completa para maximizar sua performance e garantir a aprovação.
                </p>
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                {/* First item - summary */}
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-accent-primary mt-0.5 flex-shrink-0" />
                  <span className="font-inter text-text-primary font-medium">Tudo do plano Gratuito, e mais:</span>
                </div>
                
                <Accordion type="multiple" className="space-y-2">
                  {[{
                  feature: 'Análise de Desempenho Avançada',
                  benefit: 'Saiba exatamente onde focar para evoluir mais rápido.'
                }, {
                  feature: 'Banco de Questões Completo (+3 Milhões)',
                  benefit: 'Pratique com o arsenal de questões mais completo do mercado.'
                }, {
                  feature: 'Comunidade Ativa e Rankings',
                  benefit: 'Mantenha-se motivado e estude com os melhores.'
                }].map((item, index) => <AccordionItem key={index} value={`item-${index}`} className="border-none">
                      <AccordionTrigger className="flex items-start gap-3 py-2 px-0 hover:no-underline group">
                        <Check className="w-5 h-5 text-accent-primary mt-0.5 flex-shrink-0" />
                        <span className="font-inter text-text-primary font-medium text-left flex-1">
                          {item.feature}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="ml-8 pb-2">
                        <span className="font-inter text-sm text-text-secondary">
                          {item.benefit}
                        </span>
                      </AccordionContent>
                    </AccordionItem>)}
                </Accordion>
                
                {/* Features without benefits - keep as simple list items */}
                {[{
                feature: 'Simulados Ilimitados'
              }, {
                feature: 'Planos de Estudo Personalizados'
              }].map((item, index) => <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent-primary mt-0.5 flex-shrink-0" />
                    <span className="font-inter text-text-primary font-medium">{item.feature}</span>
                  </div>)}
                
                {/* Bonus Item */}
                {isAnnual}
              </div>

              <Button variant="primary" size="lg" className="w-full" asChild>
                <a href="/signup">Assinar o Plano PRO</a>
              </Button>
            </Card>
          </motion.div>
        </div>

        {/* Trust Bar */}
        <motion.div className="text-center mt-16" initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6,
        delay: 0.4
      }}>
          <div className="flex items-center justify-center gap-4 text-text-secondary">
            <Lock className="w-5 h-5" />
            <span className="font-inter text-sm">
              Pagamento 100% seguro via:
            </span>
            <div className="flex items-center gap-3">
              <CreditCard className="w-6 h-6" />
              <span className="font-inter text-sm font-semibold">Stripe</span>
              <span className="text-text-secondary">•</span>
              <span className="font-inter text-sm">Visa</span>
              <span className="text-text-secondary">•</span>
              <span className="font-inter text-sm">Mastercard</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>;
};
export default PricingSection;
