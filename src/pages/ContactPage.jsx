import { ContactSection } from '../components/ContactSection';
import { PageHeader } from '../components/ui/PageHeader';

export function ContactPage() {
  return (
    <>
      <PageHeader
        label="START A PROJECT"
        title="Have an idea? Let's make it"
        highlight="bloom."
        description="Whether you need a website, a web application or a complete digital solution, let's build something meaningful together."
      />
      <ContactSection />
    </>
  );
}
