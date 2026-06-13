'use client';

import { PageShell, PageHeader } from '@/src/components/layout/PageShell';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy — RideQuetta',
  description: 'RideQuetta Privacy Policy.',
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <PageHeader
        title="Privacy Policy"
        description="How we protect your data."
      />
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto prose dark:prose-invert">
          <h2>Privacy Policy</h2>
          <p>
            RideQuetta is committed to protecting your privacy. We collect information necessary to provide our services.
          </p>
          <h2>Data Collection</h2>
          <p>
            We collect your name, email, phone number, and location information to facilitate rides and improve our service.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
