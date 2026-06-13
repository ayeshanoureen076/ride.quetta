import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const topics = [
  { t: "Booking a ride", d: "Step-by-step on requesting your first rickshaw." },
  { t: "Payments & wallet", d: "Top up, refunds and payment methods." },
  { t: "Driver onboarding", d: "Documents, approval, going online." },
  { t: "Safety & SOS", d: "Use the SOS button and share trip info." },
  { t: "Ratings & reviews", d: "How our two-way rating system works." },
  { t: "Account & profile", d: "Edit your details, change password, delete account." },
];

export const Route = createFileRoute("/help")({
  head: () => ({
    meta: [
      { title: "Help Center — RideQuetta Support for Riders & Drivers" },
      { name: "description", content: "Guides and support articles for booking rickshaws, fares, payments, ratings, and driver onboarding on RideQuetta." },
      { property: "og:title", content: "RideQuetta Help Center" },
      { property: "og:description", content: "Guides and answers for riders and drivers on RideQuetta." },
      { property: "og:url", content: "https://ridequetta.lovable.app/help" },
    ],
    links: [{ rel: "canonical", href: "https://ridequetta.lovable.app/help" }],
  }),
  component: () => (
    <PageShell>
      <PageHeader eyebrow="Help Center" title="How can we help?" />
      <div className="container mx-auto max-w-4xl px-4 py-12">
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search help articles…" className="h-12 pl-10" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((x) => (
            <Link key={x.t} to="/contact" className="rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-md">
              <h3 className="font-display font-semibold">{x.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{x.d}</p>
            </Link>
          ))}
        </div>
        <div className="mt-10 rounded-2xl bg-gradient-soft p-8 text-center">
          <h3 className="font-display text-xl font-bold">Still need help?</h3>
          <p className="mt-1 text-sm text-muted-foreground">Our team replies within 24 hours.</p>
          <Button variant="hero" className="mt-4" asChild><Link to="/contact">Contact support</Link></Button>
        </div>
      </div>
    </PageShell>
  ),
});
