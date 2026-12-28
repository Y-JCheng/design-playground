import { SparklesIcon } from "lucide-react";
import { SentimentButton, type SentimentButtonProps } from "./SentimentButton";

/**
 * The button for an AI action (summarise, ask the copilot, generate). Aqua is
 * reserved for AI, so this is the one place the colour appears on a button:
 * a soft aqua tint with a sparkle by default, or `filled` for the single AI
 * call to action of a screen. The sparkle is part of the component, so every
 * AI action is recognisable without reading the label.
 */
export type AiButtonProps = Omit<SentimentButtonProps, "sentiment" | "variant"> & {
  variant?: "light" | "filled";
};

export function AiButton({ variant = "light", children, ...props }: AiButtonProps) {
  return (
    <SentimentButton sentiment="ai" variant={variant} {...props}>
      <SparklesIcon data-icon="inline-start" />
      {children}
    </SentimentButton>
  );
}
