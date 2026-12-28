import type { ReactNode } from "react";
import { Button, type ButtonSize } from "@/design-system/components/Button";

/** A text link: our link Button as a real <a href> (24px target, underline on hover, Button focus ring). */
export function TextLink({ children, size = "sm", className }: { children: ReactNode; size?: ButtonSize; className?: string }) {
  return (
    <Button variant="link" size={size} href="#" className={className}>
      {children}
    </Button>
  );
}
