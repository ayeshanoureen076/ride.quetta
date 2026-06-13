import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import logoAsset from "@/assets/ridequetta-logo.jpeg.asset.json";

const groups = [
  {
    title: "Product",
    links: [
      { to: "/book-ride", label: "Book a Ride" },
      
      { to: "/driver-benefits", label: "Drive with us" },
      { to: "/driver-register", label: "Driver registration" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About" },
      { to: "/careers", label: "Careers" },
      { to: "/blog", label: "Blog" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { to: "/help", label: "Help Center" },
      { to: "/faq", label: "FAQ" },
      { to: "/safety", label: "Safety" },
      { to: "/contact", label: "Contact support" },
    ],
  },
  {
    title: "Legal",
    links: [
      { to: "/terms", label: "Terms & Conditions" },
      { to: "/privacy", label: "Privacy Policy" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="container mx-auto grid gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
            <img src={logoAsset.url} alt="RideQuetta logo" className="h-9 w-9 rounded-lg object-cover" />
            Ride<span className="text-primary">Quetta</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            Quetta's first dedicated rickshaw booking platform. Tap, ride,
            arrive — fair fares for passengers, fair earnings for drivers.
          </p>
          <div className="mt-5 space-y-2 text-sm text-muted-foreground">
            <p className="flex items-center gap-2"><Phone className="size-4 text-primary" /><span>+92 81 2890 000</span></p>
            <p className="flex items-center gap-2"><Mail className="size-4 text-primary" /><span>hello@ridequetta.pk</span></p>
            <p className="flex items-center gap-2"><MapPin className="size-4 text-primary" /><span>Jinnah Road, Quetta</span></p>
          </div>
        </div>

        {groups.map((g) => (
          <div key={g.title}>
            <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              {g.title}
            </h4>
            <ul className="space-y-2 text-sm">
              {g.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-muted-foreground transition-colors hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border/60">
        <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} RideQuetta — Made in Quetta, Pakistan.</p>
          <p>Built for the streets of Balochistan.</p>
        </div>
      </div>
    </footer>
  );
}
