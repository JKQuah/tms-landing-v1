import Image, { ImageProps } from "next/image";

// ── Image registry ──────────────────────────────────────────────────────────

export const AppImages = {
  logo: {
    dark: { src: "/logo/dark.png", alt: "App Logo (dark)" },
    light: { src: "/logo/light.png", alt: "App Logo (light)" },
  },
  animated: {
    yoga: { src: "/animated/yoga-pose.gif", alt: "Yoga pose" },
    basketball: { src: "/animated/basketball.gif", alt: "Basketball" },
    karate: { src: "/animated/karate.gif", alt: "Karate" },
    chat: { src: "/animated/chat.gif", alt: "Chat" },
    weightlifting: { src: "/animated/weightlifting.gif", alt: "Weightlifting" },
    dancingCouple: {
      src: "/animated/dancing-couple.gif",
      alt: "Dancing couple",
    },
    classroomLesson: {
      src: "/animated/classroom-lesson.gif",
      alt: "Classroom lesson",
    },
    teamwork: { src: "/animated/teamwork.gif", alt: "Teamwork" },
  },
} as const;

export type LogoVariant = keyof typeof AppImages.logo;
export type AnimatedVariant = keyof typeof AppImages.animated;

// ── Component ────────────────────────────────────────────────────────────────

type AppImageBase = Omit<ImageProps, "src" | "alt"> & { alt?: string };

type AppImageProps =
  | (AppImageBase & { logo: LogoVariant; animated?: never; src?: never })
  | (AppImageBase & { animated: AnimatedVariant; logo?: never; src?: never })
  | (AppImageBase & {
      src: string;
      alt: string;
      logo?: never;
      animated?: never;
    });

export default function AppImage({
  logo,
  animated,
  src,
  alt,
  ...props
}: AppImageProps) {
  let resolved: { src: string; alt: string };

  if (logo) {
    resolved = AppImages.logo[logo];
  } else if (animated) {
    resolved = AppImages.animated[animated];
  } else {
    resolved = { src: src as string, alt: alt as string };
  }

  return (
    <Image
      src={resolved.src}
      alt={alt ?? resolved.alt}
      unoptimized={!!animated}
      {...props}
    />
  );
}
