'use client';

import { PageShell, PageHeader } from '@/src/components/layout/PageShell';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Driver Registration — RideQuetta',
  description: 'Register as a driver with RideQuetta and start earning.',
};

export default function DriverRegisterPage() {
  return (
    <PageShell>
      <PageHeader
        title="Become a RideQuetta Driver"
        description="Join hundreds of drivers earning fair money in Quetta."
      />
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-md mx-auto rounded-2xl border border-border bg-card p-8">
          <h2 className="text-2xl font-bold">Driver Registration</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Registration form coming soon. For now, contact hello@ridequetta.pk to register.
          </p>
          <div className="mt-6 flex gap-3">
            <Button asChild variant="hero">
              <a href="mailto:hello@ridequetta.pk">Contact Us</a>
            </Button>
            <Button asChild variant="outline">
              <Link href="/driver-benefits">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
