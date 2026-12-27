"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/design-system/theme/ThemeToggle";

/** Bare navigation shell. Add a link here whenever a new prototype route is created. */
const links = [
  { href: "/", label: "Home" },
  { href: "/playground/placeholder", label: "Placeholder" },
  { href: "/playground/ppd-home", label: "PPD Home" },
  { href: "/playground/saas-demo", label: "SaaS Demo" },
  { href: "/playground/design-system", label: "Design System" },
];

/** Full-screen prototypes that draw their own app chrome; the playground nav is hidden on them. */
const FULL_SCREEN = ["/playground/ppd-home", "/playground/saas-demo"];

export function PlaygroundNav() {
  const pathname = usePathname();
  if (FULL_SCREEN.includes(pathname)) return null;
  return (
    <nav className="flex items-center gap-4 border-b p-4">
      {links.map((link) => (
        <Link key={link.href} href={link.href}>
          {link.label}
        </Link>
      ))}
      <span className="ml-auto">
        <ThemeToggle />
      </span>
    </nav>
  );
}
