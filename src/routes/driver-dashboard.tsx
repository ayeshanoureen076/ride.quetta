import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Loader2, MapPin, Wallet, Star, Power, Navigation2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { useDriverLocationBroadcaster } from "@/hooks/useDriverLocationBroadcaster";
import { toast } from "sonner";

export const Route = createFileRoute("/driver-dashboard")({
  head: () => ({ meta: [{ title: "Driver Dashboard — RideQuetta" }] }),
  component: DriverDashboard,
});

interface Ride {
  id: string;
  pickup_address: string;
  destination_address: string;
  estimated_fare: number;
  status: string;
  passenger_id: string;
  created_at: string;
}

function DriverDashboard() {
  const { user, roles, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [driver, setDriver] = useState<{ status: string; is_online: boolean; rating: number; total_rides: number; total_earnings: number } | null>(null);
  const [requests, setRequests] = useState<Ride[]>([]);
  const [myRides, setMyRides] = useState<Ride[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async (uid: string) => {
    const [{ data: d }, { data: open }, { data: mine }] = await Promise.all([
      supabase.from("driver_profiles").select("status,is_online,rating,total_rides,total_earnings").eq("user_id", uid).maybeSingle(),
      supabase.from("rides").select("id,pickup_address,destination_address,estimated_fare,status,passenger_id,created_at").eq("status", "requested").order("created_at", { ascending: false }).limit(10),
      supabase.from("rides").select("id,pickup_address,destination_address,estimated_fare,status,passenger_id,created_at").eq("driver_id", uid).order("created_at", { ascending: false }).limit(10),
    ]);
    setDriver(d);
    setRequests((open as Ride[]) ?? []);
    setMyRides((mine as Ride[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    if (authLoading) return;
    if (!user) { navigate({ to: "/login" }); return; }
    if (!roles.includes("driver")) { navigate({ to: "/driver-register" }); return; }
    load(user.id);
  }, [user, roles, authLoading, navigate]);

  // Broadcast geolocation while online
  useDriverLocationBroadcaster(user?.id, driver?.is_online ?? false);

  // Realtime: incoming ride requests
  useEffect(() => {
    if (!user) return;
    const ch = supabase
      .channel("open-rides")
      .on("postgres_changes",
        { event: "INSERT", schema: "public", table: "rides", filter: "status=eq.requested" },
        () => load(user.id))
      .on("postgres_changes",
        { event: "UPDATE", schema: "public", table: "rides" },
        () => load(user.id))
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [user?.id]);

  const toggleOnline = async (online: boolean) => {
    if (!user) return;
    setDriver((d) => d ? { ...d, is_online: online } : d);
    await supabase.from("driver_profiles").update({ is_online: online }).eq("user_id", user.id);
    toast.success(online ? "You're online" : "You're offline");
  };

  const accept = async (id: string) => {
    if (!user) return;
    const { error } = await supabase.from("rides").update({ driver_id: user.id, status: "accepted" }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Ride accepted");
    load(user.id);
  };

  const complete = async (id: string) => {
    const { error } = await supabase.from("rides").update({ status: "completed", completed_at: new Date().toISOString() }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Ride completed");
    if (user) load(user.id);
  };

  if (loading) return <PageShell><div className="flex h-[60vh] items-center justify-center"><Loader2 className="animate-spin" /></div></PageShell>;

  if (driver && driver.status !== "approved") {
    return (
      <PageShell>
        <PageHeader title="Approval pending" description="Your driver application is being reviewed." />
        <div className="container mx-auto max-w-xl px-4 py-12 text-center">
          <p className="text-muted-foreground">Status: <span className="font-semibold capitalize text-foreground">{driver.status}</span></p>
          <Button variant="outline" className="mt-6" asChild><Link to="/">Back home</Link></Button>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <PageHeader
        eyebrow="Driver"
        title="Driver dashboard"
        description="Manage incoming requests, your status, and earnings."
      />
      <div className="container mx-auto grid gap-6 px-4 py-10 lg:grid-cols-4">
        <Stat icon={<Wallet />} label="Earnings" value={`Rs ${Number(driver?.total_earnings ?? 0).toFixed(0)}`} />
        <Stat icon={<MapPin />} label="Total rides" value={String(driver?.total_rides ?? 0)} />
        <Stat icon={<Star />} label="Rating" value={`${(driver?.rating ?? 5).toFixed(1)}★`} />
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-hero text-white"><Power /></div>
            <Switch checked={driver?.is_online ?? false} onCheckedChange={toggleOnline} />
          </div>
          <p className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">Status</p>
          <p className="font-display text-2xl font-bold">{driver?.is_online ? "Online" : "Offline"}</p>
        </div>
      </div>

      <div className="container mx-auto grid gap-6 px-4 pb-12 lg:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="mb-4 font-display text-xl font-bold">Open ride requests</h2>
          {requests.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">No open requests right now.</p>}
          <div className="space-y-3">
            {requests.map((r) => (
              <div key={r.id} className="rounded-xl border border-border p-4">
                <p className="text-sm font-medium">{r.pickup_address} → {r.destination_address}</p>
                <div className="mt-2 flex items-center justify-between">
                  <p className="font-display font-bold text-primary">Rs {r.estimated_fare}</p>
                  <Button size="sm" variant="hero" onClick={() => accept(r.id)}>Accept</Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="mb-4 font-display text-xl font-bold">Your active & recent rides</h2>
          {myRides.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">No rides yet.</p>}
          <div className="space-y-3">
            {myRides.map((r) => (
              <div key={r.id} className="rounded-xl border border-border p-4">
                <p className="text-sm font-medium">{r.pickup_address} → {r.destination_address}</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs capitalize text-muted-foreground">{r.status}</p>
                  <div className="flex gap-2">
                    {(r.status === "accepted" || r.status === "in_progress") && (
                      <Button size="sm" variant="outline" asChild>
                        <Link to="/track/$rideId" params={{ rideId: r.id }}><Navigation2 className="size-3" /> Track</Link>
                      </Button>
                    )}
                    {r.status === "accepted" && (
                      <Button size="sm" variant="hero" onClick={() => complete(r.id)}>Complete</Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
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
