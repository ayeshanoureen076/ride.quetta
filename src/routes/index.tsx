import { createFileRoute, Link } from "@tanstack/react-router";
import { Zap, Shield, Wallet, Star, MapPin, Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { BookingForm } from "@/components/BookingForm";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-rickshaw.jpg";
import driverImg from "@/assets/driver-portrait.jpg";
import { QUETTA_AREAS } from "@/lib/fare";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RideQuetta — Book a Rickshaw Anywhere in Quetta" },
      { name: "description", content: "Quetta's first rickshaw booking app. Match with verified drivers, see upfront fares, and ride safely across the city in minutes." },
      { property: "og:title", content: "RideQuetta — Book a Rickshaw Anywhere in Quetta" },
      { property: "og:description", content: "Match with verified rickshaw drivers across Quetta. Fair upfront fares, live tracking, and safer rides — all in one app." },
      { property: "og:url", content: "https://ridequetta.lovable.app/" },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
    links: [
      { rel: "canonical", href: "https://ridequetta.lovable.app/" },
    ],
  }),
  component: HomePage,
});

const features = [
  { icon: Zap, title: "Instant booking", desc: "Match with a nearby rickshaw in under 60 seconds." },
  { icon: Shield, title: "Verified drivers", desc: "Every driver is CNIC + license verified before approval." },
  { icon: Wallet, title: "Fair, upfront fares", desc: "See your fare before you ride. No haggling on the street." },
  { icon: Star, title: "Two-way ratings", desc: "Build trust between passengers and drivers." },
];

const steps = [
  { n: "01", title: "Enter your trip", desc: "Tell us where you are and where you want to go." },
  { n: "02", title: "Get matched", desc: "We connect you with the nearest available driver." },
  { n: "03", title: "Ride & rate", desc: "Pay the upfront fare, then rate your ride." },
];

const testimonials = [
  { name: "Ayesha K.", role: "Student, BUITEMS", text: "I take a rickshaw to campus every day. RideQuetta means I never argue about fare again." },
  { name: "Imran B.", role: "Shopkeeper, Liaquat Bazaar", text: "I was a street rickshaw driver for 12 years. Now I get steady customers without waiting all day." },
  { name: "Sana M.", role: "Nurse, Civil Hospital", text: "Late-night shifts feel safer when I can share my ride details with my family." },
];

function HomePage() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="bg-gradient-soft border-b border-border">
        <div className="container mx-auto grid gap-10 px-4 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div className="flex flex-col justify-center">
            <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
              <span className="size-1.5 rounded-full bg-primary" /> Live in Quetta
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Book a <span className="text-gradient">Rickshaw</span> Anywhere in Quetta
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              RideQuetta connects you with verified rickshaw drivers across the city.
              Fair fares, fast pickups, and a ride built for Quetta.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button variant="hero" size="xl" asChild>
                <Link to="/book-ride">Book a ride <ArrowRight /></Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="/driver-register">Become a driver</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><CheckCircle2 className="size-4 text-success" /> 2,000+ rides</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="size-4 text-success" /> 350+ drivers</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="size-4 text-success" /> 4.8★ rated</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-hero opacity-20 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl shadow-elegant">
              <img
                src={heroImg}
                alt="Green rickshaw on a Quetta street at golden hour"
                width={1536}
                height={1152}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden md:block">
              <BookingForm className="w-[360px]" />
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 pb-10 md:hidden">
          <BookingForm />
        </div>
      </section>

      {/* Popular areas */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Across Quetta</p>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">Popular areas we serve</h2>
          </div>
          <Button variant="ghost" asChild className="hidden md:inline-flex">
            <Link to="/book-ride">See all <ArrowRight /></Link>
          </Button>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {QUETTA_AREAS.map((a) => (
            <Link
              key={a}
              to="/book-ride"
              search={{ pickup: a }}
              className="group rounded-xl border border-border bg-gradient-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
            >
              <MapPin className="size-5 text-primary transition-transform group-hover:scale-110" />
              <p className="mt-3 font-display font-semibold">{a}</p>
              <p className="text-xs text-muted-foreground">Available now</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-secondary/40 border-y border-border">
        <div className="container mx-auto px-4 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">How it works</p>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">A rickshaw in three taps</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <p className="font-display text-5xl font-bold text-gradient">{s.n}</p>
                <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-md">
              <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-hero text-white">
                <f.icon />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Driver CTA */}
      <section className="container mx-auto px-4 pb-20">
        <div className="overflow-hidden rounded-3xl bg-gradient-hero">
          <div className="grid gap-8 p-8 md:grid-cols-2 md:p-12">
            <div className="text-white">
              <h2 className="font-display text-3xl font-bold md:text-4xl">Drive with RideQuetta</h2>
              <p className="mt-3 max-w-lg text-white/90">
                Earn more with steady ride requests, weekly payouts, and zero negotiation.
                Join 350+ drivers already on the platform.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="secondary" size="lg" asChild>
                  <Link to="/driver-register">Register as driver</Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white">
                  <Link to="/driver-benefits">Explore driver benefits</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src={driverImg}
                alt="RideQuetta verified driver"
                width={768}
                height={768}
                loading="lazy"
                className="aspect-square w-full max-w-md rounded-2xl object-cover shadow-elegant"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 pb-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">From our riders</p>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">Built for Quetta, loved by Quetta</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-3 flex gap-0.5 text-warning">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-current" />)}
              </div>
              <p className="text-sm leading-relaxed">"{t.text}"</p>
              <div className="mt-5">
                <p className="font-display font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* App CTA */}
      <section className="container mx-auto px-4 pb-24">
        <div className="rounded-3xl border border-border bg-gradient-soft p-10 text-center md:p-14">
          <Phone className="mx-auto size-10 text-primary" />
          <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">App coming soon</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Native iOS and Android apps are launching soon. Be the first to know.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button variant="outline" size="lg" disabled>iOS — coming soon</Button>
            <Button variant="outline" size="lg" disabled>Android — coming soon</Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
