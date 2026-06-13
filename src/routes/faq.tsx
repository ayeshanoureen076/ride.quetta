import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  ["How do I book a rickshaw?", "Open the homepage or Book a Ride page, enter your pickup and destination, pick a ride type, and tap Book."],
  ["How is the fare calculated?", "Base fare of Rs 80 plus Rs 35 per km, multiplied by the ride type. Shared rides cost less, premium more."],
  ["Can I pay with cash?", "Yes. Cash, wallet balance, or future card payments — all supported."],
  ["How do I cancel a ride?", "From your dashboard, open the active ride and tap Cancel. Cancellations within 2 minutes are free."],
  ["Is the platform available in Urdu?", "Yes. Multi-language support (English & Urdu) is on our 2026 roadmap."],
  ["What if I have a complaint?", "Use the Contact page or the in-app SOS button to reach our 24/7 support team."],
  ["How do drivers get paid?", "Weekly bank transfers every Friday. No commission for the first month."],
  ["Is my ride tracked?", "Yes. You can share live trip details with family or friends through the app."],
] as const;

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "RideQuetta FAQ — Booking, Fares, Drivers & Safety" },
      { name: "description", content: "Answers to the most common questions about booking a rickshaw on RideQuetta, fares, payments, cancellations, and driver verification." },
      { property: "og:title", content: "RideQuetta FAQ — Booking, Fares, Drivers & Safety" },
      { property: "og:description", content: "How RideQuetta booking, fares, payments, and driver verification work." },
      { property: "og:url", content: "https://ridequetta.lovable.app/faq" },
    ],
    links: [{ rel: "canonical", href: "https://ridequetta.lovable.app/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }),
      },
    ],
  }),
  component: () => (
    <PageShell>
      <PageHeader eyebrow="FAQ" title="Answers to common questions" />
      <div className="container mx-auto max-w-3xl px-4 py-12">
        <Accordion type="single" collapsible className="rounded-2xl border border-border bg-card px-4">
          {faqs.map(([q, a]) => (
            <AccordionItem key={q} value={q}>
              <AccordionTrigger className="text-left font-display text-base">{q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </PageShell>
  ),
});
