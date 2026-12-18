import { GlossCTA } from "@/components/layout/gloss-cta";

export function AboutCTASection() {
  return (
    <GlossCTA
      title="Let’s build something great together"
      body="Whether you’re a centre owner looking for better tools or someone who wants to be part of what we’re building, we’d love to hear from you."
      primary={{ href: "/pricing", label: "Start for free" }}
      secondary={{ href: "/contact", label: "Contact us" }}
    />
  );
}
