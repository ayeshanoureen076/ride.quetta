import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, MapPin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact RideQuetta — Support & Quetta Office" },
      { name: "description", content: "Get in touch with the RideQuetta team in Quetta. Email, phone, office address, and a support form for ride or driver issues." },
      { property: "og:title", content: "Contact RideQuetta — Support & Quetta Office" },
      { property: "og:description", content: "Email, phone, and our Quetta office — reach the RideQuetta team." },
      { property: "og:url", content: "https://ridequetta.lovable.app/contact" },
    ],
    links: [{ rel: "canonical", href: "https://ridequetta.lovable.app/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "RideQuetta",
          url: "https://ridequetta.lovable.app",
          email: "hello@ridequetta.pk",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Quetta",
            addressRegion: "Balochistan",
            addressCountry: "PK",
          },
          areaServed: { "@type": "City", name: "Quetta" },
        }),
      },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  subject: z.string().trim().min(1).max(200),
  message: z.string().trim().min(1).max(5000),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setLoading(true);
    const { error } = await supabase.from("support_tickets").insert(parsed.data);
    setLoading(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Message sent! We'll get back within 24 hours.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <PageShell>
      <PageHeader eyebrow="Contact" title="We're here to help" description="Reach our Quetta office, or drop a message — we respond within 24 hours." />
      <div className="container mx-auto grid gap-8 px-4 py-12 lg:grid-cols-[1fr_2fr]">
        <aside className="space-y-4 rounded-2xl border border-border bg-gradient-soft p-6">
          <Item icon={<Phone />} label="Phone" value="+92 81 2890 000" />
          <Item icon={<Mail />} label="Email" value="hello@quickrickshaw.pk" />
          <Item icon={<MapPin />} label="Office" value="Jinnah Road, Quetta, Balochistan" />
          <div className="overflow-hidden rounded-xl border border-border">
            <iframe title="Quetta office" src="https://www.google.com/maps?q=Quetta,Pakistan&output=embed" className="aspect-video w-full" loading="lazy" />
          </div>
        </aside>

        <form onSubmit={submit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-elegant">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Name</Label><Input value={form.name} onChange={set("name")} className="mt-1 h-11" required /></div>
            <div><Label>Email</Label><Input type="email" value={form.email} onChange={set("email")} className="mt-1 h-11" required /></div>
          </div>
          <div><Label>Subject</Label><Input value={form.subject} onChange={set("subject")} className="mt-1 h-11" required /></div>
          <div><Label>Message</Label><Textarea value={form.message} onChange={set("message")} className="mt-1 min-h-[160px]" required /></div>
          <Button type="submit" variant="hero" size="lg" disabled={loading}>{loading && <Loader2 className="animate-spin" />} Send message</Button>
        </form>
      </div>

      <div className="container mx-auto px-4 pb-16">
        <h2 className="mb-4 font-display text-2xl font-bold">Frequently asked</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {[
            ["How do I book a ride?", "Use the booking form on the homepage or Book a Ride page."],
            ["How are fares calculated?", "A base fare of Rs 80 plus Rs 35 per km, with ride-type multipliers."],
            ["How do I become a driver?", "Visit Driver Registration, submit your CNIC and license — we verify within 24h."],
            ["Is RideQuetta available outside Quetta?", "Not yet — we're starting Quetta-first."],
          ].map(([q, a]) => (
            <div key={q} className="rounded-xl border border-border bg-card p-4">
              <p className="font-display font-semibold">{q}</p>
              <p className="mt-1 text-sm text-muted-foreground">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

function Item({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">{icon}</div>
      <div>
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}
