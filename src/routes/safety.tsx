import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";

export const Route = createFileRoute("/safety")({
  head: () => ({
    meta: [
      { title: "Safety at RideQuetta — Verified Drivers & SOS Support" },
      { name: "description", content: "How RideQuetta keeps rickshaw rides in Quetta safe — verified drivers, two-way ratings, trip sharing, SOS button, and masked contact." },
      { property: "og:title", content: "Safety at RideQuetta — Verified Drivers & SOS Support" },
      { property: "og:description", content: "Verified drivers, live trip sharing, 24/7 SOS, and masked phone numbers on every ride." },
      { property: "og:url", content: "https://ridequetta.lovable.app/safety" },
    ],
    links: [{ rel: "canonical", href: "https://ridequetta.lovable.app/safety" }],
  }),
  component: () => (
    <PageShell>
      <PageHeader eyebrow="Safety" title="Your safety, our priority" description="Every RideQuetta ride is designed with safety at its core." />
      <div className="container mx-auto max-w-3xl space-y-6 px-4 py-12">
        {[
          ["Verified drivers", "Every driver goes through CNIC + license verification before they can accept rides."],
          ["Two-way ratings", "Drivers and passengers rate each other. Anyone below 4.0 is reviewed and retrained."],
          ["Trip sharing", "Share your live trip with a family member or friend straight from the app."],
          ["24/7 SOS button", "An emergency button connects you to our safety team and your emergency contact."],
          ["Anonymized contact", "Passenger and driver phone numbers are masked during the ride."],
        ].map(([h, p]) => (
          <div key={h} className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-lg font-bold">{h}</h2>
            <p className="mt-2 text-muted-foreground">{p}</p>
          </div>
        ))}
      </div>
    </PageShell>
  ),
});
