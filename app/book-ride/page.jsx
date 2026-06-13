'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, Suspense } from 'react';
import { z } from 'zod';
import { Loader2, MapPin, Navigation2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Textarea } from '@/src/components/ui/textarea';
import { PageShell, PageHeader } from '@/src/components/layout/PageShell';
import {
  estimateDistanceKm,
  estimateFarePkr,
  RIDE_TYPES,
  QUETTA_AREAS,
} from '@/src/lib/fare';
import { supabase } from '@/src/integrations/supabase';
import { useAuth } from '@/src/lib/auth-context';
import { toast } from 'sonner';
import { cn } from '@/src/lib/utils';

const searchSchema = z.object({
  pickup: z.string().optional(),
  destination: z.string().optional(),
  type: z.enum(['standard', 'shared', 'premium']).optional(),
});

function Row({ label, value }) {
  return (
    <div className="flex justify-between border-b border-border/60 py-2 last:border-0 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function BookRidePageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();

  const search = {
    pickup: searchParams.get('pickup') || '',
    destination: searchParams.get('destination') || '',
    type: searchParams.get('type') || 'standard',
  };

  const [pickup, setPickup] = useState(search.pickup ?? '');
  const [destination, setDestination] = useState(search.destination ?? '');
  const [rideType, setRideType] = useState(search.type ?? 'standard');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  const km = estimateDistanceKm(pickup, destination);
  const fare = km ? estimateFarePkr(km, rideType) : 0;

  const submit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.info('Please sign in to book a ride');
      router.push('/login');
      return;
    }
    if (!pickup.trim() || !destination.trim()) {
      toast.error('Enter both locations');
      return;
    }

    setLoading(true);
    const { data, error } = await supabase
      .from('rides')
      .insert({
        passenger_id: user.id,
        pickup_address: pickup.trim(),
        destination_address: destination.trim(),
        distance_km: km,
        estimated_fare: fare,
        ride_type: rideType,
        passenger_notes: notes.trim() || null,
      })
      .select('id')
      .single();
    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success('Ride requested! Looking for drivers…');
    setConfirmed({ id: data.id, fare });
  };

  if (confirmed) {
    return (
      <PageShell>
        <div className="container mx-auto px-4 py-20">
          <div className="mx-auto max-w-xl rounded-3xl border border-border bg-card p-10 text-center shadow-elegant">
            <CheckCircle2 className="mx-auto size-16 text-success" />
            <h1 className="mt-4 font-display text-3xl font-bold">Ride requested!</h1>
            <p className="mt-2 text-muted-foreground">
              We're matching you with the nearest verified driver.
            </p>
            <div className="mt-6 rounded-xl bg-secondary p-4 text-left">
              <Row label="Booking ID" value={confirmed.id.slice(0, 8).toUpperCase()} />
              <Row label="Pickup" value={pickup} />
              <Row label="Destination" value={destination} />
              <Row label="Fare" value={`Rs ${confirmed.fare}`} />
            </div>
            <div className="mt-6 flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setConfirmed(null)}>
                Book another
              </Button>
              <Button
                variant="hero"
                className="flex-1"
                onClick={() => router.push('/passenger-dashboard')}
              >
                View status
              </Button>
            </div>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <PageHeader
        eyebrow="Book a Ride"
        title="Where would you like to go?"
        description="Tap your trip, see the fare, and confirm in seconds."
      />
      <div className="container mx-auto grid gap-8 px-4 py-12 lg:grid-cols-[1fr_1.2fr]">
        <form onSubmit={submit} className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-elegant">
          <div>
            <Label htmlFor="pickup">Pickup location</Label>
            <div className="relative mt-1">
              <MapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-primary" />
              <Input
                id="pickup"
                list="qr-areas"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="h-12 pl-10"
                required
              />
            </div>
          </div>
          <div>
            <Label htmlFor="destination">Destination</Label>
            <div className="relative mt-1">
              <Navigation2 className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-accent" />
              <Input
                id="destination"
                list="qr-areas"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="h-12 pl-10"
                required
              />
            </div>
          </div>
          <datalist id="qr-areas">
            {QUETTA_AREAS.map((a) => (
              <option key={a} value={a} />
            ))}
          </datalist>

          <div>
            <Label>Ride type</Label>
            <div className="mt-1 grid grid-cols-3 gap-2">
              {RIDE_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setRideType(t.id)}
                  className={cn(
                    'rounded-lg border px-2 py-3 text-left text-xs transition-all',
                    rideType === t.id
                      ? 'border-primary bg-primary/5 ring-2 ring-primary/30'
                      : 'border-border hover:border-primary/50'
                  )}
                >
                  <div className="font-display text-sm font-semibold">
                    {t.label.split(' ')[0]}
                  </div>
                  <div className="text-muted-foreground">{t.eta}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="notes">Notes for driver (optional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={300}
              placeholder="e.g. I'll be near the green gate"
              className="mt-1"
            />
          </div>

          {km > 0 && (
            <div className="flex items-center justify-between rounded-lg bg-secondary px-4 py-3">
              <div>
                <p className="text-xs text-muted-foreground">Estimated fare</p>
                <p className="font-display text-2xl font-bold text-primary">Rs {fare}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Distance</p>
                <p className="font-display text-sm font-semibold">{km.toFixed(1)} km</p>
              </div>
            </div>
          )}

          <Button
            type="submit"
            variant="hero"
            size="lg"
            className="w-full"
            disabled={loading}
          >
            {loading && <Loader2 className="animate-spin" />} Confirm booking
          </Button>
        </form>

        <div className="overflow-hidden rounded-2xl border border-border bg-gradient-soft shadow-sm">
          <div className="relative aspect-square w-full md:aspect-auto md:h-full md:min-h-[480px]">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
                backgroundSize: '24px 24px',
                color: 'var(--color-primary)',
              }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
              <MapPin className="size-12 text-primary" />
              <p className="font-display text-xl font-semibold">Interactive map</p>
              <p className="max-w-xs text-sm text-muted-foreground">
                Live map and driver tracking arrive in the next release. For now, our matching
                engine handles your ride in the background.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export const metadata = {
  title: 'Book a Rickshaw in Quetta — RideQuetta',
  description:
    'Book a verified rickshaw anywhere in Quetta in seconds. See upfront fares for standard, shared, and premium rides before you confirm.',
};

export default function BookRidePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BookRidePageContent />
    </Suspense>
  );
}
