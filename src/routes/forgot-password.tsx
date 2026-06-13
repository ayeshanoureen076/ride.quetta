import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageShell } from "@/components/layout/PageShell";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset password — RideQuetta" },
      { name: "description", content: "Request a password reset link for your RideQuetta account to regain access in minutes." },
      { property: "og:title", content: "Reset password — RideQuetta" },
      { property: "og:description", content: "Request a password reset link for your RideQuetta account." },
      { property: "og:url", content: "https://ridequetta.lovable.app/forgot-password" },
    ],
    links: [{ rel: "canonical", href: "https://ridequetta.lovable.app/forgot-password" }],
  }),
  component: ForgotPage,
});

function ForgotPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = z.string().email().max(200).safeParse(email);
    if (!parsed.success) { toast.error("Enter a valid email"); return; }
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(parsed.data, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setLoading(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Check your inbox for a reset link.");
    navigate({ to: "/login" });
  };

  return (
    <PageShell>
      <div className="container mx-auto flex min-h-[70vh] items-center justify-center px-4 py-12">
        <form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-elegant">
          <h1 className="font-display text-2xl font-bold">Forgot your password?</h1>
          <p className="mt-1 text-sm text-muted-foreground">We'll send you a reset link.</p>
          <div className="mt-6">
            <Label htmlFor="email">Email</Label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 pl-10" required />
            </div>
          </div>
          <Button type="submit" variant="hero" size="lg" className="mt-5 w-full" disabled={loading}>
            {loading && <Loader2 className="animate-spin" />} Send reset link
          </Button>
        </form>
      </div>
    </PageShell>
  );
}
