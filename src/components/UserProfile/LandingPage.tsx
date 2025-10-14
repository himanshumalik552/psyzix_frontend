import { Box } from "@mui/material";
import { HeroSection } from './sections/HeroSection';
import { StatsSection } from './sections/StatsSection';
import { FeaturesSection } from './sections/FeaturesSection';
import { ProcessSection } from './sections/ProcessSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { PricingSection } from './sections/PricingSection';
import { CTASection } from './sections/CTASection';
import { 
  stats, 
  features, 
  testimonials, 
  processSteps, 
  benefits,
  additionalFeatures,
  pricingPlans 
} from '../../data/landingData';

interface LandingPageProps {
  onStartProfile: () => void;
  onViewProfile: () => void;
  hasProfile: boolean;
}
// Some sectoin is come from the original code, but we decided to remove it.
export function LandingPage({ onStartProfile, onViewProfile, hasProfile }: LandingPageProps) {
  return (
    <Box>
      {/* Hero Section */}
      <HeroSection
        title="Your Digital Business Card"
        subtitle="Reimagined"
        description="Create, share, and manage your professional presence with smart digital cards. Network seamlessly, track engagement, and make lasting impressions."
        primaryCTA={{
          text: hasProfile ? 'Edit My Profile' : 'Create My Profile',
          action: onStartProfile
        }}
        secondaryCTA={hasProfile ? {
          text: 'View Profile',
          action: onViewProfile
        } : undefined}
        chipLabel="🚀 Next-Gen Digital Networking"
        imageUrl="https://images.unsplash.com/photo-1704030459012-bfbe0d55fec6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYnVzaW5lc3MlMjBjYXJkJTIwbmV0d29ya2luZ3xlbnwxfHx8fDE3NTk4MjkyNDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        imageAlt="Digital networking"
        trustIndicators={{
          rating: 5,
          text: "Trusted by 50,000+ professionals worldwide"
        }}
        benefits={benefits}
      />

      {/* Stats Section */}
      <StatsSection 
        stats={stats}
        variant="gradient"
      />

   
      {/* <FeaturesSection
        features={features.slice(0, 6)}
        title="Everything You Need for Professional Networking"
        subtitle="Powerful features designed to help you build meaningful professional connections and showcase your expertise in the digital world."
        showCategories={false}
        columns={{ xs: 1, sm: 2, md: 3, lg: 3 }}
      /> */}

      {/* How It Works Section */}
      {/* <ProcessSection
        steps={processSteps}
        title="Get Started in 3 Simple Steps"
        backgroundColor="grey.50"
        imageUrl="https://images.unsplash.com/photo-1758873268589-413ef80c2fa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBuZXR3b3JraW5nJTIwbW9iaWxlJTIwYXBwfGVufDF8fHx8MTc1OTgyOTI0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        imageAlt="Mobile app networking"
      /> */}

      {/* Advanced Features Section */}
      {/* <FeaturesSection
        features={additionalFeatures}
        title="Advanced Features"
        subtitle="Take your networking to the next level with cutting-edge technology and AI-powered tools."
        backgroundColor="transparent"
        showCategories={true}
        columns={{ xs: 1, sm: 2, md: 3, lg: 3 }}
      /> */}

      {/* Testimonials Section */}
      {/* <TestimonialsSection
        testimonials={testimonials.slice(0, 6)}
        title="What Our Users Say"
        subtitle="Join thousands of professionals who've transformed their networking game"
        backgroundColor="transparent"
        showRatings={true}
        columns={{ xs: 1, sm: 2, md: 3, lg: 3 }}
      /> */}

      {/* Pricing Section */}
      {/* <PricingSection
        plans={pricingPlans}
        title="Choose Your Plan"
        subtitle="Start free and upgrade as you grow your network"
        backgroundColor="grey.50"
      /> */}

      {/* CTA Section */}
      {/* <CTASection
        title="Ready to Transform Your Networking?"
        description="Join thousands of professionals who are already using digital cards to make meaningful connections and grow their network."
        primaryCTA={{
          text: hasProfile ? 'Update Profile' : 'Get Started Free',
          action: onStartProfile
        }}
        secondaryCTA={{
          text: 'Watch Demo',
          action: () => console.log('Demo clicked')
        }}
        benefits={benefits}
      /> */}
    </Box>
  );
}