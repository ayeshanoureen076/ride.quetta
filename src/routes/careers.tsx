import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";

const roles = [
  { t: "Senior React Engineer", l: "Remote / Quetta", d: "Build the rider and driver web experiences." },
  { t: "Operations Lead — Quetta", l: "Quetta", d: "Onboard new drivers and run city operations." },
  { t: "Community Manager", l: "Quetta", d: "Run our community channels in Urdu & English." },
];

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers at RideQuetta — Build Quetta's Transport Network" },
      { name: "description", content: "Join RideQuetta and help build Quetta's first rickshaw booking platform. Open roles in engineering, operations, and community." },
      { property: "og:title", content: "Careers at RideQuetta" },
      { property: "og:description", content: "Open roles to help build the future of transport in Quetta." },
      { property: "og:url", content: "https://ridequetta.lovable.app/careers" },
    ],
    links: [{ rel: "canonical", href: "https://ridequetta.lovable.app/careers" }],
  }),
  component: () => (
    <PageShell>
      <PageHeader eyebrow="Careers" title="Join us in building the future of Quetta transport" />
      <div className="container mx-auto max-w-3xl space-y-4 px-4 py-12">
        {roles.map((r) => (
          <div key={r.t} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-lg font-bold">{r.t}</h2>
              <p className="text-sm text-muted-foreground">{r.l} · {r.d}</p>
            </div>
            <Button variant="hero" asChild><Link to="/contact">Apply</Link></Button>
          </div>
        ))}
      </div>
    </PageShell>
  ),
});
