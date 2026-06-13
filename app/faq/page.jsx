'use client';

import { PageShell, PageHeader } from '@/src/components/layout/PageShell';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Frequently Asked Questions — RideQuetta',
  description: 'Answers to common questions about RideQuetta.',
};

export default function FAQPage() {
  const faqs = [
    { q: 'How do I book a ride?', a: 'Click Book a Ride, enter your locations, select ride type, and confirm.' },
    { q: 'What payment methods do you accept?', a: 'We accept cash and online payments through our app.' },
    { q: 'Can I schedule rides in advance?', a: 'Schedule rides coming soon. For now, book on-demand.' },
    { q: 'What if I have an issue with my ride?', a: 'Contact our support team at hello@ridequetta.pk.' },
  ];

  return (
    <PageShell>
      <PageHeader
        title="Frequently Asked Questions"
        description="Answers to common questions about RideQuetta."
      />
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="rounded-lg border border-border p-6">
              <h3 className="font-semibold">{faq.q}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
