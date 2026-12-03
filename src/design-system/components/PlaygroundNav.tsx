import Link from "next/link";
import { ThemeToggle } from "@/design-system/theme/ThemeToggle";

/** Bare navigation shell. Add a link here whenever a new prototype route is created. */
const links = [
  { href: "/", label: "Home" },
  { href: "/playground/placeholder", label: "Placeholder" },
];

export function PlaygroundNav() {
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
