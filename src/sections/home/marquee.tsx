import AppImage, {
  AnimatedVariant,
  AppImages,
} from "@/components/ui/app-image";

const marqueeItems = [
  { label: "Tuition Centres", icon: "classroomLesson", anim: "float" },
  { label: "Music Schools", icon: "music", anim: "wiggle" },
  { label: "Sports Academies", icon: "trophy", anim: "bounce" },
  { label: "Personal Coaching", icon: "userCheck", anim: "float" },
  { label: "Language Schools", icon: "globe", anim: "spin" },
  { label: "Dance Studios", icon: "dancingCouple", anim: "bounce" },
  { label: "Fitness Studios", icon: "weightlifting", anim: "pulse" },
  { label: "Martial Arts Schools", icon: "karate", anim: "flash" },
  { label: "Yoga Studios", icon: "yoga", anim: "breathe" },
  { label: "Arts Academies", icon: "palette", anim: "float" },
  { label: "Coding Courses", icon: "teamwork", anim: "float" },
  { label: "Swimming Schools", icon: "waves", anim: "wave" },
  { label: "Basketball Camps", icon: "basketball", anim: "bounce" },
  { label: "Language Learning", icon: "chat", anim: "float" },
];

const animatedKeys = new Set(Object.keys(AppImages.animated));
const visibleItems = marqueeItems.filter((item) => animatedKeys.has(item.icon));

export function MarqueeSection() {
  // Four copies so the strip is always wider than any screen;
  // the keyframe shifts by exactly -25% = one copy's width → seamless.
  const track = [
    ...visibleItems,
    ...visibleItems,
    ...visibleItems,
    ...visibleItems,
  ];

  return (
    <div className="relative overflow-hidden border-y border-slate-200 dark:border-slate-800 py-6">
      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-white dark:from-slate-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-white dark:from-slate-950 to-transparent" />

      <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-8">
        Target audiences that we serve
      </p>

      {/*
        inline-flex is critical: makes the element exactly as wide as its
        content so -25% of total width = exactly one copy's width.
        Using flex would clamp to the viewport, breaking the seam.
      */}
      <div
        className="inline-flex will-change-transform"
        style={{ animation: "marquee-quad 50s linear infinite" }}
      >
        {track.map((item, i) => (
          <div
            key={i}
            className="inline-flex flex-col items-center gap-3 mx-5 md:mx-7 shrink-0"
          >
            <AppImage
              animated={item.icon as AnimatedVariant}
              width={64}
              height={64}
              className={`h-16 w-16 marquee-icon-${item.anim}`}
              style={{ animationDelay: `${(i % visibleItems.length) * 0.22}s` }}
              aria-hidden
            />
            <span className="text-[13px] font-medium text-slate-500 dark:text-slate-400 tracking-wide whitespace-nowrap">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
