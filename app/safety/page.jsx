'use client';

import { PageShell, PageHeader } from '@/src/components/layout/PageShell';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Safety — RideQuetta',
  description: 'Your safety is our priority. Learn about RideQuetta\'s safety features.',
};

export default function SafetyPage() {
  return (
    <PageShell>
      <PageHeader
        title="Safety First"
        description="How we keep you safe on every ride."
      />
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold">Safety Features</h2>
          <ul className="mt-6 space-y-4 list-disc list-inside">
            <li>Verified drivers with CNIC and license checks</li>
            <li>Two-way passenger and driver ratings</li>
            <li>Real-time ride tracking and sharing</li>
            <li>In-app emergency contact features</li>
          </ul>
          <div className="mt-8">
            <Button asChild variant="hero">
              <Link href="/book-ride">Book a Safe Ride</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
