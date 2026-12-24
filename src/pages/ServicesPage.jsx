import { ContactSection } from '../components/ContactSection';
import { ServicesSection } from '../components/ServicesSection';
import { TechStackSection } from '../components/TechStackSection';
import { PageHeader } from '../components/ui/PageHeader';

export function ServicesPage() {
  return (
    <>
      <PageHeader
        label="CAPABILITIES & SERVICES"
        title="Everything your business needs to"
        highlight="grow online."
        description="From expressive brand websites and e-commerce storefronts to custom web applications, technical SEO, and continuous care."
      />
      <ServicesSection />
      <TechStackSection />
      <ContactSection />
    </>
  );
}
