import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — RideQuetta" },
      { name: "description", content: "The terms and conditions governing your use of the RideQuetta rickshaw booking platform in Quetta." },
      { property: "og:title", content: "Terms & Conditions — RideQuetta" },
      { property: "og:description", content: "The terms governing your use of RideQuetta." },
      { property: "og:url", content: "https://ridequetta.lovable.app/terms" },
    ],
    links: [{ rel: "canonical", href: "https://ridequetta.lovable.app/terms" }],
  }),
  component: () => (
    <PageShell>
      <PageHeader eyebrow="Legal" title="Terms & Conditions" />
      <div className="container mx-auto max-w-3xl space-y-4 px-4 py-12 text-sm leading-relaxed text-muted-foreground">
        <p>Welcome to RideQuetta. By using our platform, you agree to these terms.</p>
        <h2 className="mt-6 font-display text-lg font-semibold text-foreground">1. Service</h2>
        <p>RideQuetta connects passengers with independent rickshaw drivers in Quetta, Pakistan.</p>
        <h2 className="mt-6 font-display text-lg font-semibold text-foreground">2. Accounts</h2>
        <p>You are responsible for maintaining the security of your account and password.</p>
        <h2 className="mt-6 font-display text-lg font-semibold text-foreground">3. Fares</h2>
        <p>Fares are calculated as displayed before booking. Payment is due upon ride completion.</p>
        <h2 className="mt-6 font-display text-lg font-semibold text-foreground">4. Cancellations</h2>
        <p>Free cancellation within 2 minutes of booking. After that, a small fee may apply.</p>
        <h2 className="mt-6 font-display text-lg font-semibold text-foreground">5. Conduct</h2>
        <p>Both passengers and drivers must treat each other with respect. Any abuse leads to account suspension.</p>
      </div>
    </PageShell>
  ),
});
