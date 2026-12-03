import Link from "next/link";

export default function Home() {
  return (
    <main className="space-y-2 p-6">
      <h1 className="text-2xl font-semibold">Design System + Playground</h1>
      <p className="text-muted-foreground">Prototypes live under /playground.</p>
      <Link href="/playground/placeholder" className="underline">
        Placeholder prototype
      </Link>
    </main>
  );
}
