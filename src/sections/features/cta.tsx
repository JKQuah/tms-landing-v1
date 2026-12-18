import { GlossCTA } from "@/components/layout/gloss-cta";

export function FeaturesCTASection() {
  return (
    <GlossCTA
      title="Ready to simplify your operations?"
      body="Start free and upgrade as your business grows. No credit card required."
      primary={{ href: "/pricing", label: "Get started free" }}
      secondary={{ href: "/pricing", label: "View pricing" }}
    />
  );
}
