
-- 1. Driver live-location + contact fields
ALTER TABLE public.driver_profiles
  ADD COLUMN IF NOT EXISTS current_lat numeric,
  ADD COLUMN IF NOT EXISTS current_lng numeric,
  ADD COLUMN IF NOT EXISTS last_location_at timestamptz,
  ADD COLUMN IF NOT EXISTS phone text,
  ADD COLUMN IF NOT EXISTS photo_url text;

-- 2. Notifications inbox
CREATE TABLE IF NOT EXISTS public.notifications (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL,
  ride_id uuid,
  type text NOT NULL,
  title text NOT NULL,
  body text,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE ON public.notifications TO authenticated;
GRANT ALL ON public.notifications TO service_role;

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY notifications_select_own ON public.notifications
  FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE POLICY notifications_update_own ON public.notifications
  FOR UPDATE TO authenticated USING (user_id = auth.uid());

-- Allow system trigger inserts (definer); also allow service role
CREATE POLICY notifications_insert_self ON public.notifications
  FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());

CREATE INDEX IF NOT EXISTS idx_notifications_user_created
  ON public.notifications (user_id, created_at DESC);

-- 3. Ride status change trigger -> notifications
CREATE OR REPLACE FUNCTION public.notify_ride_status_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_title text;
  v_body text;
  v_route text;
BEGIN
  v_route := NEW.pickup_address || ' → ' || NEW.destination_address;

  IF TG_OP = 'INSERT' THEN
    -- New ride request - passenger only (drivers see open queue via realtime on rides)
    INSERT INTO public.notifications (user_id, ride_id, type, title, body)
    VALUES (NEW.passenger_id, NEW.id, 'ride_requested',
            'Searching for a driver', v_route);
    RETURN NEW;
  END IF;

  IF NEW.status = OLD.status THEN
    RETURN NEW;
  END IF;

  CASE NEW.status
    WHEN 'accepted' THEN
      v_title := 'Driver accepted your ride'; v_body := 'A driver is on the way.';
    WHEN 'in_progress' THEN
      v_title := 'Ride started'; v_body := 'Enjoy your trip!';
    WHEN 'completed' THEN
      v_title := 'Ride completed'; v_body := 'Thanks for riding with Quick.Rickshaw.';
    WHEN 'cancelled' THEN
      v_title := 'Ride cancelled'; v_body := v_route;
    ELSE
      v_title := 'Ride update'; v_body := NEW.status;
  END CASE;

  -- Notify passenger
  INSERT INTO public.notifications (user_id, ride_id, type, title, body)
  VALUES (NEW.passenger_id, NEW.id, 'ride_' || NEW.status, v_title, v_body);

  -- Notify driver when assigned
  IF NEW.driver_id IS NOT NULL THEN
    INSERT INTO public.notifications (user_id, ride_id, type, title, body)
    VALUES (NEW.driver_id, NEW.id, 'ride_' || NEW.status, v_title, v_body);
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_rides_notify ON public.rides;
CREATE TRIGGER trg_rides_notify
AFTER INSERT OR UPDATE OF status ON public.rides
FOR EACH ROW EXECUTE FUNCTION public.notify_ride_status_change();

-- 4. Realtime publication
ALTER TABLE public.rides REPLICA IDENTITY FULL;
ALTER TABLE public.driver_profiles REPLICA IDENTITY FULL;
ALTER TABLE public.notifications REPLICA IDENTITY FULL;

DO $$
BEGIN
  BEGIN ALTER PUBLICATION supabase_realtime ADD TABLE public.rides; EXCEPTION WHEN duplicate_object THEN NULL; END;
  BEGIN ALTER PUBLICATION supabase_realtime ADD TABLE public.driver_profiles; EXCEPTION WHEN duplicate_object THEN NULL; END;
  BEGIN ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications; EXCEPTION WHEN duplicate_object THEN NULL; END;
END $$;
