import type { ComponentProps } from "react";
import { Card as CardPrimitive } from "@/components/ui/card";
import { surfaceLevelClasses } from "./Surface";

export type CardProps = ComponentProps<typeof CardPrimitive> & {
  /** `raised` lifts the card with shadow-raised. Default is the flat `surface`. */
  raised?: boolean;
};

/**
 * Our Card = the `surface` level (or `raised`): 16px radius, bg-surface, no border
 * or ring (shadcn's translucent ring is removed). Use CardHeader,
 * CardTitle… from components/ui inside it.
 */
export function Card({ raised, className, ...props }: CardProps) {
  const level = surfaceLevelClasses[raised ? "raised" : "surface"];
  return <CardPrimitive className={["ring-0", level, className].filter(Boolean).join(" ")} {...props} />;
}
