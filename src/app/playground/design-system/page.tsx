import { Suspense } from "react";
import { DesignSystemShowcase } from "@/playground/design-system-showcase/DesignSystemShowcase";

export default function Page() {
  // useSearchParams in the showcase needs a Suspense boundary
  return (
    <Suspense>
      <DesignSystemShowcase />
    </Suspense>
  );
}
