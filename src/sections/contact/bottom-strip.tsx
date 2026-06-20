import Link from "next/link";
import { Button } from "@/components/ui/button";

export function ContactBottomStrip() {
  return (
    <section className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-950 py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">Prefer to explore on your own?</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Link href="/pricing"><Button variant="secondary" className="h-10 px-5 text-sm">View pricing</Button></Link>
          <Link href="/features"><Button variant="secondary" className="h-10 px-5 text-sm">Explore features</Button></Link>
          <Link href="/faq"><Button variant="secondary" className="h-10 px-5 text-sm">Read the FAQ</Button></Link>
        </div>
      </div>
    </section>
  );
}
