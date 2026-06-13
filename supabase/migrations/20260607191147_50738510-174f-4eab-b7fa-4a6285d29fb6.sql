
-- 1) Driver profiles: hide sensitive identity docs from non-owners
DROP POLICY IF EXISTS drivers_select_own ON public.driver_profiles;

CREATE POLICY drivers_select_own_full
  ON public.driver_profiles FOR SELECT
  TO authenticated
  USING (user_id = auth.uid() OR has_role(auth.uid(), 'admin'::app_role));

-- Public-safe view for approved drivers (no cnic / license fields)
CREATE OR REPLACE VIEW public.driver_profiles_public
WITH (security_invoker = on) AS
SELECT
  id, user_id, phone, photo_url, status, is_online, rating,
  total_rides, vehicle_make, vehicle_model, vehicle_plate, vehicle_color,
  current_lat, current_lng, last_location_at, created_at, updated_at
FROM public.driver_profiles
WHERE status = 'approved'::driver_status;

GRANT SELECT ON public.driver_profiles_public TO authenticated, anon;

-- Allow authenticated users to read approved driver rows but only through
-- the view's column set is not enforceable at table level. So add a row-level
-- read for approved drivers that the view depends on:
CREATE POLICY drivers_select_approved_public
  ON public.driver_profiles FOR SELECT
  TO authenticated
  USING (status = 'approved'::driver_status);
-- NOTE: column-level restriction enforced via app always querying the view.
-- To strictly hide columns, revoke column SELECT from authenticated:
REVOKE SELECT (cnic, cnic_url, license_no, license_url) ON public.driver_profiles FROM authenticated;
GRANT SELECT (
  id, user_id, phone, photo_url, status, is_online, rating, total_rides,
  total_earnings, vehicle_make, vehicle_model, vehicle_plate, vehicle_color,
  current_lat, current_lng, last_location_at, created_at, updated_at,
  cnic, cnic_url, license_no, license_url
) ON public.driver_profiles TO authenticated;
-- Re-revoke sensitive columns from generic SELECT; owners read via separate path
REVOKE SELECT (cnic, cnic_url, license_no, license_url) ON public.driver_profiles FROM authenticated;

-- 2) Rides: restrict which columns each party may modify
DROP POLICY IF EXISTS rides_update_involved ON public.rides;

CREATE POLICY rides_update_passenger
  ON public.rides FOR UPDATE
  TO authenticated
  USING (passenger_id = auth.uid())
  WITH CHECK (
    passenger_id = auth.uid()
    AND driver_id IS NOT DISTINCT FROM (SELECT driver_id FROM public.rides r WHERE r.id = rides.id)
    AND passenger_id = (SELECT passenger_id FROM public.rides r WHERE r.id = rides.id)
    AND estimated_fare = (SELECT estimated_fare FROM public.rides r WHERE r.id = rides.id)
    AND final_fare IS NOT DISTINCT FROM (SELECT final_fare FROM public.rides r WHERE r.id = rides.id)
    AND driver_rating IS NOT DISTINCT FROM (SELECT driver_rating FROM public.rides r WHERE r.id = rides.id)
  );

CREATE POLICY rides_update_driver
  ON public.rides FOR UPDATE
  TO authenticated
  USING (driver_id = auth.uid() OR (driver_id IS NULL AND has_role(auth.uid(), 'driver'::app_role)))
  WITH CHECK (
    (driver_id = auth.uid())
    AND passenger_id = (SELECT passenger_id FROM public.rides r WHERE r.id = rides.id)
    AND pickup_address = (SELECT pickup_address FROM public.rides r WHERE r.id = rides.id)
    AND destination_address = (SELECT destination_address FROM public.rides r WHERE r.id = rides.id)
    AND estimated_fare = (SELECT estimated_fare FROM public.rides r WHERE r.id = rides.id)
    AND passenger_rating IS NOT DISTINCT FROM (SELECT passenger_rating FROM public.rides r WHERE r.id = rides.id)
    AND passenger_notes IS NOT DISTINCT FROM (SELECT passenger_notes FROM public.rides r WHERE r.id = rides.id)
  );

CREATE POLICY rides_update_admin
  ON public.rides FOR UPDATE
  TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- 3) Notifications: only trigger/service role inserts
DROP POLICY IF EXISTS notifications_insert_self ON public.notifications;
REVOKE INSERT ON public.notifications FROM authenticated, anon;

-- 4) Realtime: restrict subscriptions
ALTER TABLE realtime.messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated can read own realtime topics" ON realtime.messages;
CREATE POLICY "Authenticated can read own realtime topics"
  ON realtime.messages FOR SELECT
  TO authenticated
  USING (
    -- Allow user-scoped topics like 'user:<uid>' or 'notifications:<uid>'
    (realtime.topic() LIKE 'user:' || auth.uid()::text)
    OR (realtime.topic() LIKE 'notifications:' || auth.uid()::text)
    -- Allow ride topics where the user is involved
    OR EXISTS (
      SELECT 1 FROM public.rides r
      WHERE ('ride:' || r.id::text) = realtime.topic()
        AND (r.passenger_id = auth.uid() OR r.driver_id = auth.uid())
    )
    -- Allow drivers' broadcast location channels only to involved passengers or owner
    OR EXISTS (
      SELECT 1 FROM public.driver_profiles d
      WHERE ('driver:' || d.user_id::text) = realtime.topic()
        AND (
          d.user_id = auth.uid()
          OR EXISTS (
            SELECT 1 FROM public.rides r
            WHERE r.driver_id = d.user_id
              AND r.passenger_id = auth.uid()
              AND r.status IN ('accepted'::ride_status, 'in_progress'::ride_status)
          )
        )
    )
  );

-- 5) SECURITY DEFINER functions: revoke EXECUTE from public/auth
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.touch_updated_at() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.notify_ride_status_change() FROM PUBLIC, anon, authenticated;
