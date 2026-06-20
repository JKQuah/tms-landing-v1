"use client";

import { useEffect, useState } from "react";
import { Plus, Minus } from "lucide-react";
import { animate, inView, stagger } from "motion";
import { motion, AnimatePresence } from "motion/react";

const faqCategories = [
  {
    category: "Getting Started",
    items: [
      { question: "Can I try Zonnetix for free?", answer: "Yes. The Free plan is always available so your centre can start managing students, teachers, classes and billing without any commitment or credit card. You can upgrade at any time." },
      { question: "How long does setup take?", answer: "Most centres are fully set up within 15–20 minutes. Our guided onboarding walks you through adding your first students, teachers and classes step by step." },
      { question: "Can I import my existing data?", answer: "Yes. Zonnetix supports CSV import for student and teacher records. Our support team can also assist with custom migrations from other management systems." },
    ],
  },
  {
    category: "Billing & Plans",
    items: [
      { question: "Can I cancel anytime?", answer: "Absolutely. Monthly and yearly plans can be cancelled at any time and your account will retain access until the end of the billing cycle. There are no cancellation fees." },
      { question: "How does billing work?", answer: "Pricing is billed either monthly or yearly. Yearly plans offer roughly 17% savings. You'll receive a receipt via email for every payment. Invoices are available in your account settings." },
      { question: "What happens if I exceed my plan limits?", answer: "You'll receive a notification when approaching limits and can upgrade at any time. We won't automatically charge you beyond your current plan without your consent." },
      { question: "Do you offer refunds?", answer: "We offer a 14-day money-back guarantee for new paid subscriptions. Contact our support team within 14 days of your first charge for a full refund." },
    ],
  },
  {
    category: "Features & Usage",
    items: [
      { question: "Can I manage multiple branches?", answer: "Yes. The Pro plan supports unlimited branches so one organisation can manage many tuition centre locations from a single account with consolidated reporting." },
      { question: "Does Zonnetix work on mobile devices?", answer: "Yes. Zonnetix is fully responsive and works on smartphones and tablets. A dedicated mobile app is on our roadmap for the Max plan tier." },
      { question: "Can parents access Zonnetix to check their child's progress?", answer: "Parent portal access with read-only student data and invoice history is available in the Max plan. We also support WhatsApp notification integration for automated updates." },
      { question: "What languages does Zonnetix support?", answer: "Zonnetix currently supports English and Bahasa Malaysia. Additional language support including Mandarin is planned for a future release." },
    ],
  },
  {
    category: "Security & Data",
    items: [
      { question: "Is my data secure?", answer: "Zonnetix is designed with enterprise-grade security. All data is encrypted in transit and at rest. We use role-based access control, audit trails, and follow Malaysian data protection regulations." },
      { question: "Where is my data stored?", answer: "All data is stored on secure cloud infrastructure with regular automated backups. Data is retained within compliant regional data centres." },
      { question: "Who can access my centre's data?", answer: "Only your authorised users can access your centre's data. Zonnetix staff do not access customer data except when specifically requested for support purposes." },
    ],
  },
];

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="gsap-faq-item rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
      <button onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">{question}</span>
        <div className={`shrink-0 flex h-7 w-7 items-center justify-center rounded-lg transition-colors duration-200 ${open ? "bg-primary/8 text-primary" : "bg-slate-100 dark:bg-slate-800 text-slate-500"}`}>
          {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm leading-6 text-slate-600 dark:text-slate-300">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQCategoriesSection() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];

    document.querySelectorAll<HTMLElement>(".gsap-category-block").forEach((block) => {
      cleanups.push(
        inView(block, () => {
          const label = block.querySelector(".gsap-category-label");
          const items = block.querySelectorAll(".gsap-faq-item");
          if (label) animate(label, { x: [-20, 0], opacity: [0, 1] }, { duration: 0.5, ease: [0.33, 1, 0.68, 1] });
          if (items.length) animate(items, { y: [32, 0], opacity: [0, 1] }, { duration: 0.55, delay: stagger(0.1), ease: [0.33, 1, 0.68, 1] });
        }, { margin: "0px 0px -16% 0px" })
      );
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-24 space-y-14">
      {faqCategories.map((cat) => (
        <div key={cat.category} className="gsap-category-block">
          <h2 className="gsap-category-label font-display text-sm font-semibold uppercase tracking-widest text-accent mb-5">
            {cat.category}
          </h2>
          <div className="space-y-3">
            {cat.items.map((item) => (
              <FaqItem key={item.question} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
