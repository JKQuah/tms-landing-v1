import { GlossCTA } from "@/components/layout/gloss-cta";

export function ClosingSection() {
  return (
    <GlossCTA
      title="Bring your student list. Leave the spreadsheets."
      body="Setup or data migration is free for our first 30 new customers, usually RM 199. The Free plan covers up to 15 students."
      primary={{ href: "/contact", label: "Ask for a demo" }}
      secondary={{ href: "/pricing", label: "See pricing" }}
    />
  );
}
