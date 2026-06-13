import { createFileRoute, Link } from "@tanstack/react-router";
import { Target, Eye, Users, Shield } from "lucide-react";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About RideQuetta — Quetta's Rickshaw Booking Platform" },
      { name: "description", content: "Learn why we built RideQuetta — a local-first, fair-fare rickshaw booking platform made in Quetta, for Quetta." },
      { property: "og:title", content: "About RideQuetta — Quetta's Rickshaw Booking Platform" },
      { property: "og:description", content: "Our mission to bring fair, reliable rickshaw rides to every neighborhood in Quetta." },
      { property: "og:url", content: "https://ridequetta.lovable.app/about" },
    ],
    links: [{ rel: "canonical", href: "https://ridequetta.lovable.app/about" }],
  }),
  component: () => (
    <PageShell>
      <PageHeader eyebrow="About us" title="Built in Quetta, for Quetta" description="RideQuetta exists to bring fair, reliable transport to every neighborhood in our city." />
      <div className="container mx-auto grid gap-6 px-4 py-12 md:grid-cols-2">
        {[
          { icon: Target, title: "Our mission", text: "Make rickshaw rides predictable and fair, so anyone in Quetta can move freely." },
          { icon: Eye, title: "Our vision", text: "A connected local-first transport network across Balochistan — built with and for local drivers." },
          { icon: Users, title: "For passengers", text: "Upfront fares, verified drivers, ride history, and SOS support — no haggling, no surprises." },
          { icon: Shield, title: "For drivers", text: "Steady demand, weekly payouts, training, and a fair commission model." },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-hero text-white"><Icon /></div>
            <h2 className="mt-4 font-display text-xl font-bold">{title}</h2>
            <p className="mt-2 text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
      <div className="container mx-auto px-4 pb-16 text-center">
        <Button variant="hero" size="lg" asChild><Link to="/book-ride">Try your first ride</Link></Button>
      </div>
    </PageShell>
  ),
});
