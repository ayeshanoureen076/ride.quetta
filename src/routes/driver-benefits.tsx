import { createFileRoute, Link } from "@tanstack/react-router";
import { TrendingUp, Calendar, ShieldCheck, Headphones } from "lucide-react";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/driver-benefits")({
  head: () => ({
    meta: [
      { title: "Driver Benefits — Earn With RideQuetta in Quetta" },
      { name: "description", content: "Why drive with RideQuetta: steady ride requests, weekly Friday payouts, no commission for the first month, and full support in Quetta." },
      { property: "og:title", content: "Driver Benefits — Earn With RideQuetta in Quetta" },
      { property: "og:description", content: "Steady ride requests, weekly payouts, and zero negotiation. Join 350+ verified Quetta rickshaw drivers." },
      { property: "og:url", content: "https://ridequetta.lovable.app/driver-benefits" },
    ],
    links: [{ rel: "canonical", href: "https://ridequetta.lovable.app/driver-benefits" }],
  }),
  component: () => (
    <PageShell>
      <PageHeader eyebrow="Drive with us" title="More rides. More earnings. Less hassle." description="Join 350+ drivers earning more on RideQuetta across Quetta." />
      <div className="container mx-auto grid gap-6 px-4 py-12 md:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: TrendingUp, t: "Higher earnings", d: "Up to 40% more per day vs. on-street rickshaw operation." },
          { icon: Calendar, t: "Weekly payouts", d: "Reliable Friday transfers. No more chasing fares." },
          { icon: ShieldCheck, t: "Insurance", d: "Accident coverage included on every accepted ride." },
          { icon: Headphones, t: "24/7 support", d: "Real humans, English & Urdu." },
        ].map(({ icon: Icon, t, d }) => (
          <div key={t} className="rounded-2xl border border-border bg-card p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-hero text-white"><Icon /></div>
            <h3 className="mt-4 font-display text-lg font-bold">{t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
      <div className="container mx-auto px-4 pb-16 text-center">
        <Button variant="hero" size="xl" asChild><Link to="/driver-register">Register now</Link></Button>
      </div>
    </PageShell>
  ),
});
