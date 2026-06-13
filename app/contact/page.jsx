'use client';

import { PageShell, PageHeader } from '@/src/components/layout/PageShell';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Contact RideQuetta',
  description: 'Get in touch with the RideQuetta team. We\'d love to hear from you.',
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHeader
        title="Contact Us"
        description="Have questions? We're here to help."
      />
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto">
          <div className="rounded-2xl border border-border bg-card p-8">
            <h2 className="text-2xl font-bold">Get in Touch</h2>
            <p className="mt-4 text-muted-foreground">
              Email us at hello@ridequetta.pk or call +92 81 2890 000
            </p>
            <div className="mt-8 flex gap-3">
              <Button asChild variant="hero">
                <a href="mailto:hello@ridequetta.pk">Send Email</a>
              </Button>
              <Button asChild variant="outline">
                <Link href="/help">Visit Help Center</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
