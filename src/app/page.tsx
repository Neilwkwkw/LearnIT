import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { IntroductionSection } from "@/components/landing/IntroductionSection";
import { BenefitsSection } from "@/components/landing/BenefitsSection";
import { CoursesSection } from "@/components/landing/CoursesSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { LearningMethodSection } from "@/components/landing/LearningMethodSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { FAQSection } from "@/components/landing/FAQSection";
import { CTASection } from "@/components/landing/CTASection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <IntroductionSection />
        <BenefitsSection />
        <CoursesSection />
        <HowItWorksSection />
        <LearningMethodSection />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
