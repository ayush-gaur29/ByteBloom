import { ClientsSection } from '../components/ClientsSection';
import { ContactSection } from '../components/ContactSection';
import { StudioIntroSection } from '../components/StudioIntroSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { WhyByteBloomSection } from '../components/WhyByteBloomSection';
import { PageHeader } from '../components/ui/PageHeader';

export function AboutPage() {
  return (
    <>
      <PageHeader
        label="ABOUT BYTEBLOOM STUDIO"
        title="Creative thinking."
        highlight="Technical precision."
        description="ByteBloom Studio is an independent creative technology and web development agency bringing design and engineering together for modern businesses."
      />
      <StudioIntroSection />
      <WhyByteBloomSection />
      <ClientsSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
