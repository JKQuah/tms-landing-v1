import { Star } from "lucide-react";
import {
  InfiniteMovingCards,
  type MovingTestimonial,
} from "@/components/ui/infinite-moving-cards";

const testimonials: MovingTestimonial[] = [
  {
    quote:
      "Our piano and violin students sit for ABRSM every year. Tracking exam registrations, lesson progress and teacher payouts used to be a mess — Zonnetix cleaned it all up.",
    name: "Tan Mei Sze",
    role: "Principal, Akademi Muzik Gemilang",
    avatar: "/avatar/girl.png",
    tag: "Music School",
  },
  {
    quote:
      "We run football and futsal sessions across Shah Alam. Managing 300 kids, scheduling sessions and collecting fees every month — Zonnetix handles all of that for us now.",
    name: "Azrul Nizam bin Kassim",
    role: "Manager, Kelab Sukan Muda Wira",
    avatar: "/avatar/manager.png",
    tag: "Sports Club",
  },
  {
    quote:
      "Before Zonnetix, enrolment season was chaotic — forms everywhere, parents calling non-stop. Now everything is online and organised. Our team can actually breathe in January.",
    name: "Priya a/p Krishnan",
    role: "Founder, Pusat Pembelajaran Pintar",
    avatar: "/avatar/profile.png",
    tag: "Learning Centre",
  },
  {
    quote:
      "Dulu nak kira yuran tiap bulan memang pening kepala. Sekarang dengan Zonnetix, semua auto — ibu bapa pun boleh bayar terus via online. Memang jimat masa banyak!",
    name: "Pn. Norzahra binti Sulaiman",
    role: "Pemilik, Pusat Tuisyen Cerdik Bestari",
    avatar: "/avatar/avatar.png",
    tag: "Pusat Tuisyen",
  },
  {
    quote:
      "Akademi kami fokus budak SPM dan PT3. Parents rajin tanya progress anak — dengan Zonnetix, laporan kehadiran dan markah boleh tengok sendiri. Kurang calls, lagi bagus!",
    name: "Chiew Siew Ching",
    role: "Pengarah, Akademi Cemerlang Wawasan",
    avatar: "/avatar/user.png",
    tag: "Akademi Tuisyen",
  },
  {
    quote:
      "Nak hantar reminder bayaran pun susah dulu — kena WhatsApp satu-satu. Sekarang Zonnetix auto blast notifikasi, terus ramai bayar awal. Aliran tunai lagi smooth!",
    name: "Lim Choon Keat",
    role: "Pengarah, Studio Seni & Kraftangan KL",
    avatar: "/avatar/avatar-user.png",
    tag: "Studio Seni",
  },
];

export function TestimonialsSection() {
  return (
    <section className="section-dark section-padding overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
            Social Proof
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Trusted by coaches and educators across Malaysia
          </h2>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto text-base">
            From tuition centres to music academies to sports clubs — they all
            run on Zonnetix.
          </p>
        </div>

        <InfiniteMovingCards items={testimonials} duration={65} />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
            <span>
              <span className="font-semibold text-white">4.9 / 5</span> average
            </span>
          </div>
          <span className="hidden sm:inline text-slate-600">·</span>
          <span>
            From <span className="font-semibold text-white">200+</span> verified
            reviews
          </span>
          <span className="hidden sm:inline text-slate-600">·</span>
          <span>
            Across <span className="font-semibold text-white">12</span> business
            categories
          </span>
        </div>
      </div>
    </section>
  );
}
