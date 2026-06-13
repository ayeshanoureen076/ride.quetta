'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, LogOut, User as UserIcon } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { useAuth } from '@/src/lib/auth-context';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/book-ride', label: 'Book a Ride' },
  { href: '/driver-benefits', label: 'Drive with us' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const LOGO_URL = '/ridequetta-logo.jpeg';

export function Header() {
  const [open, setOpen] = useState(false);
  const { user, roles, signOut } = useAuth();
  const router = useRouter();

  const dashboardHref = roles.includes('driver') ? '/driver-dashboard' : '/passenger-dashboard';

  const handleSignOut = async () => {
    await signOut();
    toast.success('Signed out');
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold">
          <img
            src={LOGO_URL}
            alt="RideQuetta logo"
            className="h-9 w-9 rounded-lg object-cover shadow-sm"
          />
          <span>
            Ride<span className="text-primary">Quetta</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href={dashboardHref}>
                  <UserIcon className="size-4" /> Dashboard
                </Link>
              </Button>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="size-4" /> Sign out
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Log in</Link>
              </Button>
              <Button variant="hero" size="sm" asChild>
                <Link href="/signup">Get started</Link>
              </Button>
            </>
          )}
        </div>

        <button
          aria-label="Open menu"
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 lg:hidden"
        >
          {open ? (
            <X className="size-5" />
          ) : (
            <Menu className="size-5" />
          )}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border/60 bg-background px-4 py-3 lg:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          {user ? (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start"
                asChild
              >
                <Link href={dashboardHref}>
                  <UserIcon className="size-4" /> Dashboard
                </Link>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={handleSignOut}
              >
                <LogOut className="size-4" /> Sign out
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" className="w-full justify-start" asChild>
                <Link href="/login">Log in</Link>
              </Button>
              <Button variant="hero" size="sm" className="w-full justify-start" asChild>
                <Link href="/signup">Get started</Link>
              </Button>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
