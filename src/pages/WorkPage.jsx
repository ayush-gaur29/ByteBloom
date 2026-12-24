import { ClientsSection } from '../components/ClientsSection';
import { ContactSection } from '../components/ContactSection';
import { PortfolioSection } from '../components/PortfolioSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { PageHeader } from '../components/ui/PageHeader';

export function WorkPage() {
  return (
    <>
      <PageHeader
        label="SELECTED PROJECTS"
        title="Good ideas deserve"
        highlight="great execution."
        description="Explore our industry demonstration concepts across e-commerce, real estate, healthcare, SaaS dashboards, construction management, and digital platforms."
      />
      <PortfolioSection />
      <ClientsSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
