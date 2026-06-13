import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Wallet, MapPin, Clock, Star, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/passenger-dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — RideQuetta" }] }),
  component: PassengerDashboard,
});

interface Ride {
  id: string;
  pickup_address: string;
  destination_address: string;
  estimated_fare: number;
  status: string;
  created_at: string;
}

function PassengerDashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [rides, setRides] = useState<Ride[]>([]);
  const [profile, setProfile] = useState<{ full_name: string | null; wallet_balance: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { navigate({ to: "/login" }); return; }
    Promise.all([
      supabase.from("rides").select("id,pickup_address,destination_address,estimated_fare,status,created_at")
        .eq("passenger_id", user.id).order("created_at", { ascending: false }).limit(20),
      supabase.from("profiles").select("full_name,wallet_balance").eq("id", user.id).single(),
    ]).then(([r, p]) => {
      setRides((r.data as Ride[]) ?? []);
      setProfile(p.data);
      setLoading(false);
    });
  }, [user, authLoading, navigate]);

  if (loading) return <PageShell><div className="flex h-[60vh] items-center justify-center"><Loader2 className="animate-spin" /></div></PageShell>;

  const active = rides.find((r) => ["requested", "accepted", "in_progress"].includes(r.status));

  return (
    <PageShell>
      <PageHeader eyebrow={`Hi ${profile?.full_name || "rider"}`} title="Your dashboard" description="Manage your rides, wallet and saved locations." />
      <div className="container mx-auto grid gap-6 px-4 py-10 lg:grid-cols-3">
        <Stat icon={<Wallet />} label="Wallet" value={`Rs ${Number(profile?.wallet_balance ?? 0).toFixed(0)}`} />
        <Stat icon={<Clock />} label="Total rides" value={rides.length.toString()} />
        <Stat icon={<Star />} label="Status" value={active ? "Ride active" : "Idle"} />
      </div>

      <div className="container mx-auto grid gap-6 px-4 pb-12 lg:grid-cols-[2fr_1fr]">
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold">Recent rides</h2>
            <Button variant="hero" size="sm" asChild><Link to="/book-ride">Book a ride</Link></Button>
          </div>
          {rides.length === 0 && (
            <p className="py-10 text-center text-muted-foreground">No rides yet. Book your first ride!</p>
          )}
          <div className="divide-y divide-border">
            {rides.map((r) => {
              const isActive = ["requested", "accepted", "in_progress"].includes(r.status);
              return (
                <div key={r.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 truncate font-medium"><MapPin className="size-4 text-primary" /> {r.pickup_address} → {r.destination_address}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{new Date(r.created_at).toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display font-semibold">Rs {r.estimated_fare}</p>
                    <p className="text-xs capitalize text-muted-foreground">{r.status}</p>
                    {isActive && (
                      <Button size="sm" variant="outline" className="mt-1" asChild>
                        <Link to="/track/$rideId" params={{ rideId: r.id }}>Track</Link>
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <aside className="space-y-4 rounded-2xl border border-border bg-gradient-soft p-6">
          <h3 className="font-display text-lg font-semibold">Quick actions</h3>
          <Button variant="outline" className="w-full justify-start" asChild><Link to="/book-ride">Book a new ride</Link></Button>
          <Button variant="outline" className="w-full justify-start" asChild><Link to="/driver-register">Drive with us</Link></Button>
          <Button variant="outline" className="w-full justify-start" asChild><Link to="/help">Help center</Link></Button>
          <Button variant="outline" className="w-full justify-start" asChild><Link to="/contact">Contact support</Link></Button>
        </aside>
      </div>
    </PageShell>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-hero text-white">{icon}</div>
      <p className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="font-display text-2xl font-bold">{value}</p>
    </div>
  );
}
