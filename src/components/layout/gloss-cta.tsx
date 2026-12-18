import Link from "next/link";

interface GlossCTAProps {
  title: string;
  body: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
}

/**
 * Closing call to action used at the bottom of every page:
 * full-width glossy navy section (.cta-gloss in globals.css).
 */
export function GlossCTA({ title, body, primary, secondary }: GlossCTAProps) {
  return (
    <section className="cta-gloss relative overflow-hidden px-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl px-6 py-16 text-center text-white sm:px-12 sm:py-20">
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-white/80">
            {body}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={primary.href}
              className="inline-flex h-12 items-center rounded-full bg-white px-8 text-[15px] font-semibold text-primary shadow-lg transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              {primary.label}
            </Link>
            {secondary && (
              <Link
                href={secondary.href}
                className="px-3 text-sm font-bold text-white underline underline-offset-4 hover:text-white/80"
              >
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
