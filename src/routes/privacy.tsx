import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — RideQuetta" },
      { name: "description", content: "How RideQuetta collects, uses, and protects your account, ride, and location data, and how to request deletion." },
      { property: "og:title", content: "Privacy Policy — RideQuetta" },
      { property: "og:description", content: "How we collect, use, and protect your data on RideQuetta." },
      { property: "og:url", content: "https://ridequetta.lovable.app/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://ridequetta.lovable.app/privacy" }],
  }),
  component: () => (
    <PageShell>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <div className="container mx-auto max-w-3xl space-y-4 px-4 py-12 text-sm leading-relaxed text-muted-foreground">
        <p>Your privacy matters. This policy explains how RideQuetta collects and uses your data.</p>
        <h2 className="mt-6 font-display text-lg font-semibold text-foreground">Data we collect</h2>
        <p>Account information (name, email, phone), ride history, and approximate locations.</p>
        <h2 className="mt-6 font-display text-lg font-semibold text-foreground">How we use it</h2>
        <p>To match you with drivers, calculate fares, improve our service, and respond to support requests.</p>
        <h2 className="mt-6 font-display text-lg font-semibold text-foreground">Sharing</h2>
        <p>We never sell your data. We share only what's needed to complete a ride (e.g. pickup with the driver).</p>
        <h2 className="mt-6 font-display text-lg font-semibold text-foreground">Your rights</h2>
        <p>Request deletion of your account at any time via the Contact page.</p>
      </div>
    </PageShell>
  ),
});
