"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  Loader2,
  MessageSquare,
  Users,
  Building2,
  ChevronDown,
} from "lucide-react";
import { animate, inView, stagger } from "motion";

import { Button } from "@/components/ui/button";

const businessTypes = [
  "Tuition Centre",
  "Music School",
  "Sports Academy",
  "Dance Studio",
  "Language School",
  "Fitness Studio / Gym",
  "Yoga / Pilates Studio",
  "Martial Arts School",
  "Coding / STEM Academy",
  "Personal Coaching",
  "Other",
];
const studentRanges = [
  "1 – 20 students",
  "21 – 100 students",
  "101 – 500 students",
  "500+ students",
];
const hearAboutUs = [
  "Google Search",
  "Social Media",
  "Friend / Colleague",
  "Industry Event",
  "Online Advertisement",
  "Other",
];

const contactDetails = [
  {
    icon: Mail,
    label: "Email us",
    value: "support@zonnetix.com",
    sub: "We reply within 1 - 3 business day",
  },
  {
    icon: Phone,
    label: "Call us",
    value: "+60 19-969 2350",
    sub: "Mon – Fri, 9 am – 6 pm MYT",
  },
  {
    icon: MapPin,
    label: "Our office",
    value: "Kuala Lumpur, Malaysia",
    sub: "Serving businesses nationwide",
  },
  {
    icon: Clock,
    label: "Response time",
    value: "< 72 hours",
    sub: "For all sales enquiries",
  },
];

const benefits = [
  "Free setup and data migration (worth RM 199) for our first 30 new customers",
  "Dedicated onboarding specialist",
  "No long-term contracts",
  "Live demo tailored to your business",
  "14-day money-back guarantee",
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  businessType: string;
  studentRange: string;
  source: string;
  message: string;
}
interface FieldError {
  name?: string;
  email?: string;
  businessType?: string;
  message?: string;
}

export function ContactMainSection() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    businessType: "",
    studentRange: "",
    source: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldError>({});

  useEffect(() => {
    const cleanups: (() => void)[] = [];

    cleanups.push(
      inView(
        ".gsap-form-card",
        () => {
          animate(
            document.querySelectorAll(".gsap-form-card"),
            { y: [40, 0], opacity: [0, 1] },
            { duration: 0.7, ease: [0.33, 1, 0.68, 1] },
          );
        },
        { margin: "0px 0px -18% 0px" },
      ),
    );

    cleanups.push(
      inView(
        ".gsap-contact-col",
        () => {
          animate(
            document.querySelectorAll(".gsap-contact-item"),
            { x: [30, 0], opacity: [0, 1] },
            { duration: 0.55, delay: stagger(0.1), ease: [0.33, 1, 0.68, 1] },
          );
        },
        { margin: "0px 0px -20% 0px" },
      ),
    );

    return () => cleanups.forEach((fn) => fn());
  }, []);

  function validate(): boolean {
    const e: FieldError = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!form.email.trim()) e.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Please enter a valid email address.";
    if (!form.businessType)
      e.businessType = "Please select your business type.";
    if (!form.message.trim()) e.message = "Please tell us about your business.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldError])
      setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  const inputBase =
    "w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/60 transition-all duration-200";
  const inputError =
    "border-red-400 dark:border-red-500 focus:ring-red-300/30 focus:border-red-400";

  return (
    <section className="section-padding pt-8 bg-slate-50/60 dark:bg-slate-900/30 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_420px]">
          {/* Form */}
          <div className="gsap-form-card rounded-3xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-7 sm:p-9 shadow-card">
            {status === "error" ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/20 mb-5">
                  <Mail className="h-8 w-8 text-red-500" />
                </div>
                <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white mb-3">
                  Something went wrong
                </h2>
                <p className="text-base text-slate-500 dark:text-slate-400 max-w-sm mb-8">
                  We couldn&apos;t send your message. Please try again or email
                  us directly at{" "}
                  <a
                    href="mailto:support@zonnetix.com"
                    className="font-semibold text-primary hover:underline"
                  >
                    support@zonnetix.com
                  </a>
                  .
                </p>
                <Button
                  onClick={() => setStatus("idle")}
                  variant="secondary"
                  className="h-10 px-5"
                >
                  Try again
                </Button>
              </div>
            ) : status === "success" ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100/50 mb-5">
                  <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                </div>
                <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white mb-3">
                  Message received!
                </h2>
                <p className="text-base text-slate-500 dark:text-slate-400 max-w-sm">
                  Thanks for reaching out,{" "}
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {form.name.split(" ")[0]}
                  </span>
                  . Our team will get back to you at{" "}
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {form.email}
                  </span>{" "}
                  within 1 - 3 business days.
                </p>
                <div className="mt-8 flex flex-wrap gap-3 justify-center">
                  <Link href="/features">
                    <Button variant="secondary" className="h-10 px-5">
                      Explore Features <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/pricing">
                    <Button className="h-10 px-5">View Pricing</Button>
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white mb-1">
                  Send us a message
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-7">
                  Fill in the details below and a member of our team will be in
                  touch shortly.
                </p>

                <div className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide"
                      >
                        Full name <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Ahmad bin Razali"
                        value={form.name}
                        onChange={handleChange}
                        className={`${inputBase} ${errors.name ? inputError : ""}`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-500">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide"
                      >
                        Email address <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="ahmad@mycentre.com"
                        value={form.email}
                        onChange={handleChange}
                        className={`${inputBase} ${errors.email ? inputError : ""}`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide"
                    >
                      Phone number{" "}
                      <span className="text-slate-400 font-normal normal-case">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+60 12-345 6789"
                      value={form.phone}
                      onChange={handleChange}
                      className={inputBase}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="businessType"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide"
                      >
                        Business type <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="businessType"
                          name="businessType"
                          value={form.businessType}
                          onChange={handleChange}
                          className={`${inputBase} appearance-none pr-10 ${errors.businessType ? inputError : ""}`}
                        >
                          <option value="" disabled>
                            Select type…
                          </option>
                          {businessTypes.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      </div>
                      {errors.businessType && (
                        <p className="mt-1.5 text-xs text-red-500">
                          {errors.businessType}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="studentRange"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide"
                      >
                        Number of students
                      </label>
                      <div className="relative">
                        <select
                          id="studentRange"
                          name="studentRange"
                          value={form.studentRange}
                          onChange={handleChange}
                          className={`${inputBase} appearance-none pr-10`}
                        >
                          <option value="" disabled>
                            Select range…
                          </option>
                          {studentRanges.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="source"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide"
                    >
                      How did you hear about Zonnetix?
                    </label>
                    <div className="relative">
                      <select
                        id="source"
                        name="source"
                        value={form.source}
                        onChange={handleChange}
                        className={`${inputBase} appearance-none pr-10`}
                      >
                        <option value="" disabled>
                          Select…
                        </option>
                        {hearAboutUs.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide"
                    >
                      Tell us about your business{" "}
                      <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="e.g. We run a tuition centre with 3 branches, 250 students and 12 teachers…"
                      value={form.message}
                      onChange={handleChange}
                      className={`${inputBase} resize-none ${errors.message ? inputError : ""}`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed">
                    By submitting this form you agree to our{" "}
                    <Link
                      href="#"
                      className="underline underline-offset-2 hover:text-slate-600 dark:hover:text-slate-300"
                    >
                      Privacy Policy
                    </Link>
                    . We&apos;ll only use your details to respond to this
                    enquiry.
                  </p>

                  <Button
                    type="submit"
                    className="w-full h-12 text-[15px] font-semibold rounded-xl"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send message <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="gsap-contact-col flex flex-col gap-6">
            {/* <div className="relative h-56 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=840&q=80&auto=format&fit=crop"
                alt="Zonnetix support team member ready to help"
                fill
                className="object-cover object-top"
                sizes="420px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-1">
                  Our team
                </p>
                <p className="text-sm font-semibold text-white">
                  Dedicated specialists for every customer
                </p>
              </div>
            </div> */}

            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-6 shadow-card divide-y divide-slate-100 dark:divide-slate-800">
              {contactDetails.map(({ icon: Icon, label, value, sub }) => (
                <div
                  key={label}
                  className="gsap-contact-item flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-0.5">
                      {label}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {value}
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                      {sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-secondary/30 bg-secondary/8 p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-accent mb-4">
                What&apos;s included
              </p>
              <ul className="space-y-3">
                {benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Users, value: "10+", label: "Businesses" },
                { icon: MessageSquare, value: "< 72h", label: "Response" },
                { icon: Building2, value: "Free", label: "Setup, first 30" },
              ].map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-4 text-center shadow-sm"
                >
                  <Icon className="h-4 w-4 text-primary mx-auto mb-2" />
                  <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {value}
                  </p>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
