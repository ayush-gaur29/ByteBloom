import { ContactSection } from '../components/ContactSection';
import { ProcessSection } from '../components/ProcessSection';
import { TechStackSection } from '../components/TechStackSection';
import { PageHeader } from '../components/ui/PageHeader';

export function ProcessPage() {
  return (
    <>
      <PageHeader
        label="OUR PROCESS"
        title="From the first idea to the"
        highlight="final experience."
        description="A transparent, six-stage development journey engineered to take your digital product from discovery and design to launch and long-term growth."
      />
      <ProcessSection />
      <TechStackSection />
      <ContactSection />
    </>
  );
}
