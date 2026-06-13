import { useEffect } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";

interface NotificationRow {
  id: string;
  user_id: string;
  ride_id: string | null;
  type: string;
  title: string;
  body: string | null;
}

/**
 * Subscribes to the per-user notifications stream and surfaces them as
 * in-app toasts + (when permitted) browser notifications. Mount once
 * inside <AuthProvider />.
 */
export function RealtimeNotifications() {
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;

    // Ask for browser notification permission once (no-op if already decided)
    if (
      typeof window !== "undefined" &&
      "Notification" in window &&
      Notification.permission === "default"
    ) {
      Notification.requestPermission().catch(() => {});
    }

    const channel = supabase
      .channel(`notifications:${user.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          const n = payload.new as NotificationRow;
          toast(n.title, { description: n.body ?? undefined });

          if (
            typeof window !== "undefined" &&
            "Notification" in window &&
            Notification.permission === "granted"
          ) {
            try {
              new Notification(n.title, { body: n.body ?? undefined });
            } catch {
              /* some browsers require a service worker */
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  return null;
}
