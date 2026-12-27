import { Button } from "@/design-system/components/Button";

export function PlaceholderDemo() {
  return (
    <section className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Playground placeholder</h1>
      <p className="text-muted-foreground">
        This page lives in src/playground/placeholder/ and is mounted by a thin
        route in src/app/playground/placeholder/page.tsx.
      </p>
      <Button>shadcn Button</Button>
    </section>
  );
}
