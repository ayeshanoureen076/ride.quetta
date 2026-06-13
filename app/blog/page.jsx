'use client';

import { PageShell, PageHeader } from '@/src/components/layout/PageShell';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Blog — RideQuetta',
  description: 'Latest news and insights from RideQuetta.',
};

export default function BlogPage() {
  return (
    <PageShell>
      <PageHeader
        title="RideQuetta Blog"
        description="Stories, tips, and updates from our community."
      />
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto">
          <p className="text-muted-foreground">Blog posts coming soon.</p>
        </div>
      </section>
    </PageShell>
  );
}
