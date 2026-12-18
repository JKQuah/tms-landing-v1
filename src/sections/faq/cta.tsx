import { GlossCTA } from "@/components/layout/gloss-cta";

export function FAQCTASection() {
  return (
    <GlossCTA
      title="Still have questions?"
      body="Our team is happy to help. Reach out and we’ll get back to you within 1 to 3 business days."
      primary={{ href: "/pricing", label: "Get started free" }}
      secondary={{ href: "/contact", label: "Contact support" }}
    />
  );
}
