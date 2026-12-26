import { HeroSection } from '../components/HeroSection';
import { HomeOverview } from '../components/HomeOverview';
import { TestimonialsSection } from '../components/TestimonialsSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <HomeOverview />
      <TestimonialsSection />
    </>
  );
}
