import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";

// Height must match --promo-height in globals.css
export function PromoBanner() {
  return (
    <div className="promo-texture bg-primary text-primary-foreground">
      <div className="mx-auto flex h-11 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2 text-xs leading-4 sm:text-sm">
          <Gift className="h-4 w-4 shrink-0 text-secondary" />
          {/* Short copy on phones so it stays within the fixed height */}
          <p className="sm:hidden">
            <strong>Free setup</strong> for first 30 customers
          </p>
          <p className="hidden sm:block">
            <strong>New launch promo:</strong> free setup or data migration
            (worth RM 199) for our first 30 new customers
          </p>
        </div>
        <Link
          href="/contact"
          className="flex shrink-0 items-center gap-1 text-xs font-bold underline-offset-4 hover:underline sm:text-sm"
        >
          Sign up now
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
