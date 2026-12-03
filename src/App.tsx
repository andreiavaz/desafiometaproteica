import { MotionConfig } from 'motion/react';
import { AboutNutritionistSection } from './components/AboutNutritionistSection';
import { BonusesSection } from './components/BonusesSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FooterSection } from './components/FooterSection';
import { ForWhomSection } from './components/ForWhomSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { JourneySection } from './components/JourneySection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { OfferSection } from './components/OfferSection';
import { PainPointsSection } from './components/PainPointsSection';
import { ProductDemoSection } from './components/ProductDemoSection';
import { SolutionSection } from './components/SolutionSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F5EFE4] text-[#32123F]">
        <HeaderNav />

        <main className="flex-1">
          <HeroSection />
          <PainPointsSection />
          <SolutionSection />
          <ProductDemoSection />
          <HowItWorksSection />
          <JourneySection />
          <BonusesSection />
          <ForWhomSection />
          <TestimonialsSection />
          <OfferSection />
          <GuaranteeSection />
          <AboutNutritionistSection />
          <FaqSection />
          <FinalCtaSection />
        </main>

        <FooterSection />
        <MobileStickyBar />
      </div>
    </MotionConfig>
  );
}
