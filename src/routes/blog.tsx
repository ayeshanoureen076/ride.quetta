import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";

const posts = [
  { slug: "1", t: "Why we started RideQuetta", d: "Aug 2025", e: "The story behind Quetta's first rickshaw app." },
  { slug: "2", t: "A fair fare formula for Quetta", d: "Sep 2025", e: "How we set base fares and distance pricing." },
  { slug: "3", t: "350 drivers, one city", d: "Oct 2025", e: "Onboarding our first cohort of drivers." },
];

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — RideQuetta News, Product Updates & City Stories" },
      { name: "description", content: "News, product updates, and stories about rickshaw travel in Quetta from the RideQuetta team." },
      { property: "og:title", content: "RideQuetta Blog — News & Stories from Quetta" },
      { property: "og:description", content: "Product updates, fare guides, and stories from Quetta's rickshaw community." },
      { property: "og:url", content: "https://ridequetta.lovable.app/blog" },
    ],
    links: [{ rel: "canonical", href: "https://ridequetta.lovable.app/blog" }],
  }),
  component: () => (
    <PageShell>
      <PageHeader eyebrow="Blog" title="News, product updates and city stories" />
      <div className="container mx-auto max-w-4xl px-4 py-12">
        <div className="grid gap-5 md:grid-cols-2">
          {posts.map((p) => (
            <Link key={p.slug} to="/blog" className="rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-md">
              <p className="text-xs uppercase tracking-wider text-primary">{p.d}</p>
              <h2 className="mt-2 font-display text-xl font-bold">{p.t}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{p.e}</p>
            </Link>
          ))}
        </div>
      </div>
    </PageShell>
  ),
});
