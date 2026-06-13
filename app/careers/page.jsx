'use client';

import { PageShell, PageHeader } from '@/src/components/layout/PageShell';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Careers — RideQuetta',
  description: 'Join the RideQuetta team and help build fair transport in Quetta.',
};

export default function CareersPage() {
  return (
    <PageShell>
      <PageHeader
        title="Careers at RideQuetta"
        description="Join our team and build fair transport for Quetta."
      />
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto">
          <p className="text-muted-foreground">Career opportunities coming soon. Contact hello@ridequetta.pk</p>
        </div>
      </section>
    </PageShell>
  );
}
