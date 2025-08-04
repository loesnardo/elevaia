import React from 'react';
import { ChatSimulator } from '@/components/ChatSimulator';
import Navbar from '@/components/eleva/Navbar';
import HeroSection from '@/components/eleva/HeroSection';

import HowItWorksSection from '@/components/eleva/HowItWorksSection';
import FeaturesSection from '@/components/eleva/FeaturesSection';
import PricingSection from '@/components/eleva/PricingSection';
import StatsSection from '@/components/eleva/StatsSection';
import TestimonialCarousel from '@/components/eleva/TestimonialCarousel';
import CTASection from '@/components/eleva/CTASection';
import Footer from '@/components/eleva/Footer';

const Index = () => {
  const [showChat, setShowChat] = React.useState(false);

  if (showChat) {
    return <ChatSimulator onBack={() => setShowChat(false)} />;
  }

  return (
    <div className="min-h-screen bg-background font-inter">
      <Navbar />
      <HeroSection />
      
      <HowItWorksSection />
      <FeaturesSection />
      <PricingSection />
      <StatsSection />
      <TestimonialCarousel />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
