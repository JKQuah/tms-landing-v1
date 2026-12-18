"use client";

import { useEffect, useState } from "react";

import { FaqAccordion } from "@/components/ui/faq-accordion";

const faqCategories = [
  {
    id: "getting-started",
    category: "Getting started",
    items: [
      { question: "Can I try Zonnetix for free?", answer: "Yes. The Free plan is always available so your centre can start managing students, teachers, classes and billing without any commitment or credit card. You can upgrade at any time." },
      { question: "How long does setup take?", answer: "Most centres are fully set up within 15–20 minutes. Our guided onboarding walks you through adding your first students, teachers and classes step by step." },
      { question: "Can I import my existing data?", answer: "Yes. Zonnetix supports CSV import for student and teacher records. Our support team can also assist with custom migrations from other management systems." },
    ],
  },
  {
    id: "billing",
    category: "Billing and plans",
    items: [
      { question: "Can I cancel anytime?", answer: "Absolutely. Monthly and yearly plans can be cancelled at any time and your account will retain access until the end of the billing cycle. There are no cancellation fees." },
      { question: "How does billing work?", answer: "Pricing is billed either monthly or yearly. Paying yearly saves up to 16% (RM 588 a year on Pro, RM 848 on Max). You'll receive a receipt via email for every payment. Invoices are available in your account settings." },
      { question: "What happens if I exceed my plan limits?", answer: "You'll receive a notification when approaching limits and can upgrade at any time. We won't automatically charge you beyond your current plan without your consent." },
      { question: "Do you offer refunds?", answer: "We offer a 14-day money-back guarantee for new paid subscriptions. Contact our support team within 14 days of your first charge for a full refund." },
    ],
  },
  {
    id: "features",
    category: "Features and usage",
    items: [
      { question: "Can I manage multiple branches?", answer: "Yes. The Pro plan supports unlimited branches so one organisation can manage many tuition centre locations from a single account." },
      { question: "Does Zonnetix work on mobile devices?", answer: "Yes. Zonnetix is fully responsive and works on smartphones and tablets. A dedicated mobile app is on our roadmap for the Max plan tier." },
      { question: "Can parents access Zonnetix to check their child's progress?", answer: "Yes. Every plan, Free included, comes with the parent portal. Parents see their bills, pay online or by bank transfer, download receipts, and check attendance, achievements and feedback. Parents with more than one child switch between them on one login." },
      { question: "What languages does Zonnetix support?", answer: "Zonnetix currently supports English and Bahasa Malaysia. Additional language support including Mandarin is planned for a future release." },
    ],
  },
  {
    id: "security",
    category: "Security and data",
    items: [
      { question: "Is my data secure?", answer: "Zonnetix is designed with enterprise-grade security. All data is encrypted in transit and at rest. We use role-based access control, audit trails, and follow Malaysian data protection regulations." },
      { question: "Where is my data stored?", answer: "All data is stored on secure cloud infrastructure with regular automated backups. Data is retained within compliant regional data centres." },
      { question: "Who can access my centre's data?", answer: "Only your authorised users can access your centre's data. Zonnetix staff do not access customer data except when specifically requested for support purposes." },
    ],
  },
];

export function FAQCategoriesSection() {
  const [active, setActive] = useState(faqCategories[0].id);

  // Highlight the category being read in the side menu
  useEffect(() => {
    const blocks = faqCategories
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    blocks.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 pb-24 sm:px-6 lg:grid-cols-[220px_1fr] lg:gap-16 lg:px-8">
      <nav aria-label="FAQ categories" className="hidden lg:block">
        <ul className="sticky top-32 space-y-1 border-l border-slate-200 dark:border-slate-800">
          {faqCategories.map((cat) => {
            const isActive = cat.id === active;
            return (
              <li key={cat.id}>
                <a
                  href={`#${cat.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`-ml-px flex items-center justify-between gap-3 border-l-2 py-2 pl-4 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? "border-secondary font-semibold text-slate-950 dark:text-white"
                      : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {cat.category}
                  <span className="tabular-nums text-xs text-slate-400">{cat.items.length}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="min-w-0 space-y-14">
        {faqCategories.map((cat) => (
          <div key={cat.id} id={cat.id} className="scroll-mt-32">
            <h2 className="mb-5 font-display text-xl font-semibold text-slate-950 dark:text-white sm:text-2xl">
              {cat.category}
            </h2>
            <FaqAccordion items={cat.items} />
          </div>
        ))}
      </div>
    </section>
  );
}
