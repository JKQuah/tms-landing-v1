import Link from "next/link";
import Image from "next/image";

const links = {
  Product: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/faq" },
  ],
  Platform: [
    { label: "Students", href: "/features#students" },
    { label: "Finance", href: "/features#finance" },
    { label: "Calendar", href: "/features#calendar" },
    { label: "Reports", href: "/features#reports" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center w-fit">
              {/* Dark logo in light mode */}
              <Image
                src="/logo/light.png"
                alt="Zonnetix"
                width={100}
                height={30}
                className="h-8 w-auto dark:hidden"
              />
              {/* Light logo in dark mode */}
              <Image
                src="/logo/dark.png"
                alt="Zonnetix"
                width={100}
                height={30}
                className="h-8 w-auto hidden dark:block"
              />
            </Link>
            <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-400 lg:max-w-xs">
              Cloud training management for coaching and education businesses.
              Manage every learner, session and payment from one intelligent
              platform.
            </p>
            <p className="mt-6 text-xs text-slate-400 dark:text-slate-500">
              © {new Date().getFullYear()} Zonnetix. All rights reserved.
            </p>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4">
                {category}
              </p>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
