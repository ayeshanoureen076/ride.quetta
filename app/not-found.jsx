'use client';

import { PageShell } from '@/src/components/layout/PageShell';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

export default function NotFound() {
  return (
    <PageShell>
      <div className="flex min-h-[80vh] items-center justify-center bg-background px-4">
        <div className="max-w-md text-center">
          <h1 className="font-display text-7xl font-bold text-foreground">404</h1>
          <h2 className="mt-4 font-display text-xl font-semibold text-foreground">
            Page not found
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="mt-6">
            <Button asChild variant="hero" size="lg">
              <Link href="/">Go home</Link>
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
