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
  return (
    <div className="relative overflow-hidden border-y border-slate-200 dark:border-slate-800 py-4">
      {/* <div className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-linear-to-r from-slate-50/60 dark:from-slate-900/40 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-linear-to-l from-slate-50/60 dark:from-slate-900/40 to-transparent" /> */}

      <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mt-4 mb-8">
        Target audiences that we serve
      </p>
      <div className="flex will-change-transform animate-marquee">
        {[...visibleItems, ...visibleItems].map((item, i) => (
          <div
            key={i}
            className="inline-flex items-center gap-2 mx-4 md:mx-6 flex-col shrink-0"
          >
            <AppImage
              animated={item.icon as AnimatedVariant}
              width={40}
              height={40}
              className={`h-10 w-10 marquee-icon-${item.anim}`}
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
