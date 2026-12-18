import { RefreshCw } from "lucide-react";

// Recent releases from the app. Update this list as new features ship,
// or it stops proving the point.
const releases = [
  "Parents pay by bank transfer with a QR code, and you approve it",
  "Pick your billing day, with automatic overdue reminders",
  "Two-way feedback between parents and your centre",
  "Every payment emails a receipt with a matching PDF",
];

// Paper colour and a slight tilt for each note, so the board looks hand-pinned
const NOTE_STYLES = [
  "bg-amber-50 -rotate-2",
  "bg-white rotate-1",
  "bg-sky-50 rotate-1",
  "bg-yellow-100 -rotate-1",
];

export function UpdatesSection() {
  return (
    <section
      id="updates"
      className="scroll-mt-24 border-t border-slate-200/80 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <RefreshCw className="h-5 w-5" />
          </span>
          <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-slate-950 sm:text-4xl dark:text-white">
            Actively maintained, always improving
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-slate-500 dark:text-slate-400">
            We keep fixing and adding to Zonnetix. Updates arrive on their own,
            so there is nothing for you to install.
          </p>
        </div>

        {/* Noticeboard: cork board in a wooden frame, one pinned note per release */}
        <div className="cork-board rounded-2xl p-5 sm:p-7">
          <p className="relative mx-auto mb-6 w-fit -rotate-1 rounded-sm bg-white px-5 py-2 font-display text-base font-bold text-slate-900 shadow-md">
            <span aria-hidden className="push-pin left-1/2 -translate-x-1/2" />
            Recently added
          </p>
          <ul className="grid gap-5 sm:grid-cols-2">
            {releases.map((release, i) => (
              <li
                key={release}
                className={`relative rounded-sm px-4 pb-4 pt-6 text-sm leading-6 text-slate-800 shadow-md ${NOTE_STYLES[i % NOTE_STYLES.length]}`}
              >
                <span aria-hidden className="push-pin left-1/2 -translate-x-1/2" />
                {release}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
