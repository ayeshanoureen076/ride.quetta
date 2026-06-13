'use client';

import { PageShell } from '@/src/components/layout/PageShell';
import { useAuth } from '@/src/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Driver Dashboard — RideQuetta',
  description: 'Manage your rides and earnings as a RideQuetta driver.',
};

export default function DriverDashboardPage() {
  const { user, roles, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || !roles.includes('driver'))) {
      router.push('/driver-register');
    }
  }, [user, roles, loading, router]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <PageShell bare>
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-3xl font-bold">Driver Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Welcome, driver!</p>
        <div className="mt-8 flex gap-3">
          <Button asChild variant="hero">
            <Link href="/book-ride">View Rides</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Home</Link>
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
