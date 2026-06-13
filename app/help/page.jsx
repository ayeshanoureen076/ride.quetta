'use client';

import { PageShell, PageHeader } from '@/src/components/layout/PageShell';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Help & Support — RideQuetta',
  description: 'Find answers and get help from the RideQuetta support team.',
};

export default function HelpPage() {
  return (
    <PageShell>
      <PageHeader
        title="Help & Support"
        description="We're here to help. Find answers to common questions."
      />
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          <div className="mt-8 space-y-4">
            <div className="rounded-lg border border-border p-4">
              <h3 className="font-semibold">How do I book a ride?</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Click "Book a Ride", enter your pickup and destination, select your ride type, and confirm.
              </p>
            </div>
          </div>
          <div className="mt-8">
            <Button asChild variant="hero">
              <Link href="/faq">View All FAQs</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
