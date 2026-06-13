'use client';

import { PageShell, PageHeader } from '@/src/components/layout/PageShell';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'About RideQuetta',
  description: 'Learn about RideQuetta, Quetta\'s first dedicated rickshaw booking platform.',
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHeader
        title="About RideQuetta"
        description="Building fair transport for Quetta, one ride at a time."
      />
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto prose dark:prose-invert">
          <h2>Our Story</h2>
          <p>
            RideQuetta was founded to solve a simple problem: connecting rickshaw riders and drivers fairly across Quetta with upfront, transparent pricing.
          </p>
          <h2>Our Mission</h2>
          <p>
            Fair fares for passengers. Fair earnings for drivers. Safe rides for all.
          </p>
          <div className="mt-8 flex gap-3 not-prose">
            <Button asChild variant="hero">
              <Link href="/book-ride">Book a Ride</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/driver-register">Become a Driver</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
