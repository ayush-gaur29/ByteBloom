import { PageHeader } from '../components/ui/PageHeader';
import { STUDIO_INFO } from '../data/navigation';

const POLICY_SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'When you submit a project inquiry through our Contact form, we collect the details you voluntarily provide: your name, email address, optional company name, selected service, and project description.',
  },
  {
    title: '2. How We Use Your Information',
    body: 'We use your submitted details strictly to review your project requirements, respond to your inquiry, prepare project estimates, and communicate with you about potential or ongoing work with ByteBloom Studio.',
  },
  {
    title: '3. Data Storage & Security',
    body: 'Inquiry submissions are stored securely in our Supabase database with Row Level Security enabled. We do not sell, rent, or trade your personal details with third-party marketers.',
  },
  {
    title: '4. Data Retention & Your Rights',
    body: 'We retain inquiry records only as long as necessary to respond to your request or maintain active client communications. You may request access, correction, or deletion of your inquiry data at any time.',
  },
  {
    title: '5. Contact Us About Privacy',
    body: `If you have questions about this Privacy Policy or wish to request removal of your details, contact us at ${STUDIO_INFO.emailPlaceholder} or ${STUDIO_INFO.whatsappPlaceholder}.`,
  },
];

export function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        label="PRIVACY POLICY"
        title="How we handle your"
        highlight="information."
        description="Transparency matters. Here is what we collect through our project inquiry form, why we collect it, and how we keep it safe."
      />

      <section className="bg-[#ECF0E6] py-16 text-[#0B1912] sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 rounded-3xl border border-[#0B1912]/12 bg-white p-7 shadow-[0_16px_45px_rgba(11,25,18,0.05)] sm:p-10">
            {POLICY_SECTIONS.map((section) => (
              <article
                key={section.title}
                className="border-b border-[#0B1912]/10 pb-6 last:border-b-0 last:pb-0"
              >
                <h2 className="font-display text-lg font-bold text-[#0B1912] sm:text-xl">
                  {section.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#42594D] sm:text-base">
                  {section.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
