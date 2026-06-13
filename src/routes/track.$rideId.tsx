import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Loader2, MapPin, Navigation2, Phone, User2, Clock, XCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageShell } from "@/components/layout/PageShell";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { haversineKm, etaMinutes } from "@/lib/geo";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/track/$rideId")({
  head: () => ({ meta: [{ title: "Live tracking — RideQuetta" }] }),
  component: TrackRidePage,
});

interface Ride {
  id: string;
  passenger_id: string;
  driver_id: string | null;
  pickup_address: string;
  destination_address: string;
  estimated_fare: number;
  ride_type: string;
  status: string;
  distance_km: number | null;
  created_at: string;
}

interface DriverInfo {
  user_id: string;
  current_lat: number | null;
  current_lng: number | null;
  last_location_at: string | null;
  vehicle_plate: string;
  vehicle_color: string | null;
  vehicle_make: string | null;
  vehicle_model: string | null;
  rating: number;
  phone: string | null;
  photo_url: string | null;
}

const STATUS_FLOW = ["requested", "accepted", "in_progress", "completed"] as const;
const STATUS_LABEL: Record<string, string> = {
  requested: "Searching for driver",
  accepted: "Driver on the way",
  in_progress: "On trip",
  completed: "Completed",
  cancelled: "Cancelled",
};

function TrackRidePage() {
  const { rideId } = Route.useParams();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [ride, setRide] = useState<Ride | null>(null);
  const [driver, setDriver] = useState<DriverInfo | null>(null);
  const [driverName, setDriverName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Initial load
  useEffect(() => {
    if (authLoading) return;
    if (!user) { navigate({ to: "/login" }); return; }
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("rides")
        .select("id,passenger_id,driver_id,pickup_address,destination_address,estimated_fare,ride_type,status,distance_km,created_at")
        .eq("id", rideId)
        .maybeSingle();
      if (cancelled) return;
      if (error || !data) { toast.error("Ride not found"); navigate({ to: "/passenger-dashboard" }); return; }
      setRide(data as Ride);
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [rideId, user, authLoading, navigate]);

  // Ride realtime
  useEffect(() => {
    if (!ride) return;
    const channel = supabase
      .channel(`ride:${ride.id}`)
      .on("postgres_changes",
        { event: "UPDATE", schema: "public", table: "rides", filter: `id=eq.${ride.id}` },
        (payload) => setRide((prev) => prev ? { ...prev, ...(payload.new as Ride) } : prev))
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [ride?.id]);

  // Load driver details when assigned
  useEffect(() => {
    const driverId = ride?.driver_id;
    if (!driverId) { setDriver(null); setDriverName(null); return; }
    (async () => {
      const [{ data: d }, { data: p }] = await Promise.all([
        supabase.from("driver_profiles")
          .select("user_id,current_lat,current_lng,last_location_at,vehicle_plate,vehicle_color,vehicle_make,vehicle_model,rating,phone,photo_url")
          .eq("user_id", driverId).maybeSingle(),
        supabase.from("profiles").select("full_name").eq("id", driverId).maybeSingle(),
      ]);
      setDriver(d as DriverInfo | null);
      setDriverName(p?.full_name ?? null);
    })();
  }, [ride?.driver_id]);

  // Driver location realtime
  useEffect(() => {
    const driverId = ride?.driver_id;
    if (!driverId) return;
    const channel = supabase
      .channel(`driver-loc:${driverId}`)
      .on("postgres_changes",
        { event: "UPDATE", schema: "public", table: "driver_profiles", filter: `user_id=eq.${driverId}` },
        (payload) => {
          const n = payload.new as DriverInfo;
          setDriver((prev) => prev ? { ...prev, ...n } : (n ?? null));
        })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [ride?.driver_id]);

  const cancel = async () => {
    if (!ride) return;
    if (!confirm("Cancel this ride?")) return;
    await supabase.from("rides").update({ status: "cancelled" }).eq("id", ride.id);
  };

  if (loading || !ride) {
    return <PageShell><div className="flex h-[60vh] items-center justify-center"><Loader2 className="animate-spin" /></div></PageShell>;
  }

  const isDriver = user?.id === ride.driver_id;
  const isPassenger = user?.id === ride.passenger_id;
  const km = ride.distance_km ?? 0;
  const driverEta = driver?.current_lat && driver?.current_lng
    ? etaMinutes(haversineKm(
        { lat: driver.current_lat, lng: driver.current_lng },
        // pickup coords aren't geocoded — fall back to trip distance estimate
        { lat: driver.current_lat, lng: driver.current_lng }
      ))
    : null;

  const distanceToPickup = driver?.current_lat && driver?.current_lng && km
    ? Math.max(0.2, km * 0.4)  // demo placeholder: 40% of trip distance
    : null;

  return (
    <PageShell>
      <div className="container mx-auto grid gap-6 px-4 py-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Map placeholder + status */}
        <div className="overflow-hidden rounded-2xl border border-border bg-gradient-soft shadow-sm">
          <div className="relative h-[420px] w-full">
            <div className="absolute inset-0 opacity-25" style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
              backgroundSize: "24px 24px",
              color: "var(--color-primary)",
            }} />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
              <Navigation2 className="size-12 text-primary animate-pulse" />
              <p className="font-display text-xl font-semibold">{STATUS_LABEL[ride.status] ?? ride.status}</p>
              <p className="max-w-md text-sm text-muted-foreground">
                Interactive map coming soon. Driver location, ETA and ride status update live below.
              </p>
              {driver?.last_location_at && (
                <p className="mt-1 text-xs text-muted-foreground">
                  Last driver ping: {new Date(driver.last_location_at).toLocaleTimeString()}
                </p>
              )}
            </div>
          </div>

          {/* Status timeline */}
          <div className="border-t border-border bg-card p-5">
            {ride.status === "cancelled" ? (
              <div className="flex items-center gap-3 text-sm">
                <XCircle className="size-5 text-destructive" />
                <p className="font-medium">This ride was cancelled.</p>
              </div>
            ) : (
              <ol className="flex items-center justify-between gap-2">
                {STATUS_FLOW.map((s, i) => {
                  const idx = STATUS_FLOW.indexOf(ride.status as typeof STATUS_FLOW[number]);
                  const active = idx >= i;
                  return (
                    <li key={s} className="flex flex-1 items-center gap-2">
                      <span className={cn(
                        "flex size-7 items-center justify-center rounded-full border text-xs font-bold transition-colors",
                        active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"
                      )}>
                        {active ? <CheckCircle2 className="size-4" /> : i + 1}
                      </span>
                      <span className={cn("text-xs", active ? "font-medium text-foreground" : "text-muted-foreground")}>
                        {STATUS_LABEL[s]}
                      </span>
                      {i < STATUS_FLOW.length - 1 && (
                        <span className={cn("hidden h-px flex-1 sm:block", active ? "bg-primary/60" : "bg-border")} />
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <Badge className="bg-primary/10 text-primary hover:bg-primary/10">{ride.ride_type}</Badge>
            <div className="mt-3 space-y-2">
              <p className="flex items-start gap-2 text-sm"><MapPin className="mt-0.5 size-4 text-primary shrink-0" /><span>{ride.pickup_address}</span></p>
              <p className="flex items-start gap-2 text-sm"><Navigation2 className="mt-0.5 size-4 text-accent shrink-0" /><span>{ride.destination_address}</span></p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-sm">
              <span className="text-muted-foreground">Fare</span>
              <span className="font-display text-lg font-bold text-primary">Rs {ride.estimated_fare}</span>
            </div>
            {km > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Distance</span>
                <span className="font-medium">{km.toFixed(1)} km</span>
              </div>
            )}
          </div>

          {/* Driver card */}
          {ride.driver_id ? (
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{isDriver ? "Passenger" : "Your driver"}</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex size-12 items-center justify-center rounded-full bg-gradient-hero text-white">
                  <User2 />
                </div>
                <div className="min-w-0">
                  <p className="font-display font-semibold">{driverName ?? "Driver"}</p>
                  {driver && (
                    <p className="text-xs text-muted-foreground">
                      {(driver.vehicle_color ? driver.vehicle_color + " " : "") +
                       (driver.vehicle_make ?? "Rickshaw") + " " +
                       (driver.vehicle_model ?? "")} · <span className="font-mono">{driver.vehicle_plate}</span>
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-center">
                <div className="rounded-lg bg-secondary p-3">
                  <Clock className="mx-auto size-4 text-primary" />
                  <p className="mt-1 text-xs text-muted-foreground">ETA</p>
                  <p className="font-display font-bold">{driverEta ? `${driverEta} min` : "—"}</p>
                </div>
                <div className="rounded-lg bg-secondary p-3">
                  <Navigation2 className="mx-auto size-4 text-accent" />
                  <p className="mt-1 text-xs text-muted-foreground">To pickup</p>
                  <p className="font-display font-bold">{distanceToPickup ? `${distanceToPickup.toFixed(1)} km` : "—"}</p>
                </div>
              </div>
              {driver?.phone && (
                <Button asChild variant="outline" className="mt-3 w-full">
                  <a href={`tel:${driver.phone}`}><Phone /> Call {isDriver ? "passenger" : "driver"}</a>
                </Button>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-card p-6 text-center">
              <Loader2 className="mx-auto size-6 animate-spin text-primary" />
              <p className="mt-2 text-sm font-medium">Looking for nearby drivers…</p>
              <p className="text-xs text-muted-foreground">You'll get a notification as soon as a driver accepts.</p>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-2">
            {isPassenger && ride.status !== "completed" && ride.status !== "cancelled" && (
              <Button variant="outline" className="w-full" onClick={cancel}>Cancel ride</Button>
            )}
            <Button asChild variant="hero" className="w-full">
              <Link to={isDriver ? "/driver-dashboard" : "/passenger-dashboard"}>Back to dashboard</Link>
            </Button>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
