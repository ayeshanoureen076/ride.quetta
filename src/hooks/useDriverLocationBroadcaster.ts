import { useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";

/**
 * When the driver is online, push their geolocation to driver_profiles
 * every ~10s. Realtime subscribers (passengers on the tracking screen)
 * will receive the updates via Postgres changes.
 */
export function useDriverLocationBroadcaster(
  userId: string | undefined,
  online: boolean
) {
  const lastSent = useRef(0);

  useEffect(() => {
    if (!userId || !online) return;
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) return;

    let watchId: number | null = null;
    let cancelled = false;

    const push = async (lat: number, lng: number) => {
      const now = Date.now();
      if (now - lastSent.current < 10_000) return; // throttle
      lastSent.current = now;
      if (cancelled) return;
      await supabase
        .from("driver_profiles")
        .update({
          current_lat: lat,
          current_lng: lng,
          last_location_at: new Date().toISOString(),
        })
        .eq("user_id", userId);
    };

    watchId = navigator.geolocation.watchPosition(
      (pos) => push(pos.coords.latitude, pos.coords.longitude),
      () => {
        // Fallback to a single fix
        navigator.geolocation.getCurrentPosition(
          (pos) => push(pos.coords.latitude, pos.coords.longitude),
          () => {}
        );
      },
      { enableHighAccuracy: true, maximumAge: 5_000, timeout: 15_000 }
    );

    return () => {
      cancelled = true;
      if (watchId !== null) navigator.geolocation.clearWatch(watchId);
    };
  }, [userId, online]);
}
