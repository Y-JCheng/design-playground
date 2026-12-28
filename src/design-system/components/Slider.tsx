"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";

export type SliderProps = Omit<SliderPrimitive.Root.Props, "className"> & { className?: string };

/**
 * Our Slider. The track is a soft tint, the range is primary, and the thumb is a
 * white disc with a 2px primary border (≥3:1 against the page). Hover / drag adds
 * a soft primary halo; keyboard focus adds the same ring as Button.
 */
export function Slider({ className, defaultValue, value, min = 0, max = 100, ...props }: SliderProps) {
  // the thumb is the focusable <input>, so it needs the name (a range slider names its two thumbs)
  const label = props["aria-label"];
  const values = Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min, max];
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={["data-horizontal:w-full data-vertical:h-full", className].filter(Boolean).join(" ")}
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-full bg-field select-none data-horizontal:h-1.5 data-horizontal:w-full data-vertical:h-full data-vertical:w-1.5"
        >
          <SliderPrimitive.Indicator data-slot="slider-range" className="bg-primary select-none data-horizontal:h-full data-vertical:w-full" />
        </SliderPrimitive.Track>
        {values.map((_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            aria-label={label && values.length > 1 ? `${label} ${index === 0 ? "minimum" : "maximum"}` : label}
            className="relative block size-5 shrink-0 rounded-full border-2 border-primary bg-white [--shadow-tint:var(--primary)] shadow-control transition-[box-shadow] duration-150 select-none after:absolute after:-inset-2 hover:ring-4 hover:ring-primary/15 active:ring-4 active:ring-primary/25 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-hidden data-[state=hover]:ring-4 data-[state=hover]:ring-primary/15 data-[state=focus]:ring-2 data-[state=focus]:ring-ring data-[state=focus]:ring-offset-2 data-[state=focus]:ring-offset-background data-disabled:pointer-events-none"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}
