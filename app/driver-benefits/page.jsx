'use client';

import { PageShell, PageHeader } from '@/src/components/layout/PageShell';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Driver Benefits — RideQuetta',
  description: 'Learn about the benefits of driving with RideQuetta.',
};

export default function DriverBenefitsPage() {
  return (
    <PageShell>
      <PageHeader
        title="Drive with RideQuetta"
        description="Earn fair money with steady customer flow."
      />
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold">Why Drive with RideQuetta?</h2>
          <ul className="mt-6 space-y-3 list-disc list-inside">
            <li>Fair upfront pricing — no arguments</li>
            <li>Steady customer flow to your door</li>
            <li>Simple registration and verification</li>
            <li>Quick payouts every week</li>
          </ul>
          <div className="mt-8">
            <Button asChild variant="hero" size="lg">
              <Link href="/driver-register">Register as a Driver</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
