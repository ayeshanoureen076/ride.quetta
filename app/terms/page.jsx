'use client';

import { PageShell, PageHeader } from '@/src/components/layout/PageShell';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Terms & Conditions — RideQuetta',
  description: 'RideQuetta Terms & Conditions.',
};

export default function TermsPage() {
  return (
    <PageShell>
      <PageHeader
        title="Terms & Conditions"
        description="Please read these terms carefully."
      />
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto prose dark:prose-invert">
          <h2>Terms & Conditions</h2>
          <p>
            By using RideQuetta, you agree to these terms and conditions. Your use of our platform is at your own risk.
          </p>
          <h2>User Responsibilities</h2>
          <p>
            Users are responsible for providing accurate information and following all applicable laws.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
