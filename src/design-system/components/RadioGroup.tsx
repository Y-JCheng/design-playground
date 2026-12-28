"use client";

import { type ComponentProps, createContext, useContext } from "react";
import { RadioGroup as RadioGroupPrimitive } from "@/components/ui/radio-group";

const InvalidContext = createContext(false);

/** Is the RadioGroup around this radio invalid? RadioGroupItem reads it to draw its red frame. */
export const useRadioGroupInvalid = () => useContext(InvalidContext);

/**
 * Our RadioGroup. Set `aria-invalid` here, on the group: ARIA allows it on a radiogroup, not on each radio, and the group
 * is what a screen reader announces. Its radios turn red (a 2px frame) and a Label next to them turns red too.
 */
export function RadioGroup({ "aria-invalid": ariaInvalid, ...props }: ComponentProps<typeof RadioGroupPrimitive>) {
  const invalid = ariaInvalid === true || ariaInvalid === "true";
  return (
    <InvalidContext.Provider value={invalid}>
      <RadioGroupPrimitive aria-invalid={invalid || undefined} {...props} />
    </InvalidContext.Provider>
  );
}
