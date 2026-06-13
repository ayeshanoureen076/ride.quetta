export function PageShell({ children, bare }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      {!bare && <Footer />}
    </div>
  );
}

export function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="bg-gradient-soft border-b border-border">
      <div className="container mx-auto px-4 py-16 md:py-20">
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-4xl font-bold md:text-5xl">{title}</h1>
        {description && (
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

import { Header } from './Header';
import { Footer } from './Footer';
