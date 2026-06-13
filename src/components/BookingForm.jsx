'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { MapPin, Navigation2, Loader2 } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import {
  estimateDistanceKm,
  estimateFarePkr,
  RIDE_TYPES,
  QUETTA_AREAS,
} from '@/src/lib/fare';
import { cn } from '@/src/lib/utils';

export function BookingForm({
  className,
  variant = 'card',
  defaultPickup = '',
  defaultDestination = '',
}) {
  const [pickup, setPickup] = useState(defaultPickup);
  const [destination, setDestination] = useState(defaultDestination);
  const [rideType, setRideType] = useState('standard');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const km = estimateDistanceKm(pickup, destination);
  const fare = km ? estimateFarePkr(km, rideType) : 0;

  const submit = (e) => {
    e.preventDefault();
    if (!pickup.trim() || !destination.trim()) return;
    setLoading(true);
    const params = new URLSearchParams({
      pickup,
      destination,
      type: rideType,
    });
    setTimeout(() => {
      router.push(`/book-ride?${params.toString()}`);
    }, 250);
  };

  return (
    <form
      onSubmit={submit}
      className={cn(
        variant === 'card' ? 'rounded-2xl border border-border bg-card p-6 shadow-elegant' : '',
        className
      )}
    >
      <div className="space-y-4">
        <div>
          <Label htmlFor="pickup" className="text-xs uppercase tracking-wider text-muted-foreground">
            Pickup location
          </Label>
          <div className="relative mt-1">
            <MapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-primary" />
            <Input
              id="pickup"
              list="qr-areas"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              placeholder="e.g. Jinnah Town"
              className="h-12 pl-10"
              required
            />
          </div>
        </div>

        <div>
          <Label
            htmlFor="destination"
            className="text-xs uppercase tracking-wider text-muted-foreground"
          >
            Destination
          </Label>
          <div className="relative mt-1">
            <Navigation2 className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-accent" />
            <Input
              id="destination"
              list="qr-areas"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Quetta Cantt"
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
          <p className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">Ride type</p>
          <div className="grid grid-cols-3 gap-2">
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
                <div className="font-display text-sm font-semibold">{t.label.split(' ')[0]}</div>
                <div className="text-muted-foreground">{t.eta}</div>
              </button>
            ))}
          </div>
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
          {loading ? <Loader2 className="animate-spin" /> : null}
          {loading ? 'Finding rides…' : 'Book a Rickshaw'}
        </Button>
      </div>
    </form>
  );
}
