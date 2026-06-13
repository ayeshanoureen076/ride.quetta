'use client';

import { PageShell } from '@/src/components/layout/PageShell';
import { useParams } from 'next/navigation';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Track Your Ride — RideQuetta',
  description: 'Track your RideQuetta ride in real-time.',
};

export default function TrackRidePage() {
  const params = useParams();
  const rideId = params.rideId;

  return (
    <PageShell bare>
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-3xl font-bold">Track Ride</h1>
        <p className="mt-2 text-muted-foreground">Ride ID: {rideId}</p>
        <div className="mt-8 rounded-lg border border-border bg-card p-6">
          <p className="text-muted-foreground">Real-time tracking coming soon.</p>
        </div>
        <div className="mt-8">
          <Button asChild variant="outline">
            <Link href="/passenger-dashboard">Back to Dashboard</Link>
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
