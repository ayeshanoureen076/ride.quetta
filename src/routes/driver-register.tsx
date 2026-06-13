import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";

export const Route = createFileRoute("/driver-register")({
  head: () => ({
    meta: [
      { title: "Become a RideQuetta Driver — Register in Minutes" },
      { name: "description", content: "Apply to drive with RideQuetta in Quetta. Submit your CNIC, license, and vehicle details to start accepting verified ride requests." },
      { property: "og:title", content: "Become a RideQuetta Driver — Register in Minutes" },
      { property: "og:description", content: "Submit your CNIC, license, and vehicle details to start driving with RideQuetta." },
      { property: "og:url", content: "https://ridequetta.lovable.app/driver-register" },
    ],
    links: [{ rel: "canonical", href: "https://ridequetta.lovable.app/driver-register" }],
  }),
  component: DriverRegisterPage,
});

const schema = z.object({
  cnic: z.string().trim().min(13, "Enter CNIC").max(20),
  license_no: z.string().trim().min(3).max(40),
  vehicle_make: z.string().trim().max(40).optional(),
  vehicle_model: z.string().trim().max(40).optional(),
  vehicle_plate: z.string().trim().min(2).max(20),
  vehicle_color: z.string().trim().max(20).optional(),
  cnic_url: z.string().url().optional().or(z.literal("")),
  license_url: z.string().url().optional().or(z.literal("")),
});

function DriverRegisterPage() {
  const { user, refreshRoles } = useAuth();
  const navigate = useNavigate();
  const [existing, setExisting] = useState<{ status: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    cnic: "", license_no: "", vehicle_make: "", vehicle_model: "",
    vehicle_plate: "", vehicle_color: "", cnic_url: "", license_url: "",
  });

  useEffect(() => {
    if (!user) return;
    supabase.from("driver_profiles").select("status").eq("user_id", user.id).maybeSingle()
      .then(({ data }) => setExisting(data));
  }, [user]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { navigate({ to: "/login" }); return; }
    const parsed = schema.safeParse(form);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setLoading(true);
    const { error } = await supabase.from("driver_profiles").insert({
      user_id: user.id,
      cnic: parsed.data.cnic,
      cnic_url: parsed.data.cnic_url || null,
      license_no: parsed.data.license_no,
      license_url: parsed.data.license_url || null,
      vehicle_make: parsed.data.vehicle_make || null,
      vehicle_model: parsed.data.vehicle_model || null,
      vehicle_plate: parsed.data.vehicle_plate,
      vehicle_color: parsed.data.vehicle_color || null,
    });
    // Assign driver role
    await supabase.from("user_roles").insert({ user_id: user.id, role: "driver" });
    await refreshRoles();
    setLoading(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Application submitted! We'll review within 24 hours.");
    setExisting({ status: "pending" });
  };

  if (!user) {
    return (
      <PageShell>
        <PageHeader title="Driver Registration" description="Sign in first to apply as a driver." />
        <div className="container mx-auto px-4 py-12 text-center">
          <Button variant="hero" onClick={() => navigate({ to: "/login" })}>Sign in to continue</Button>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <PageHeader eyebrow="Join the fleet" title="Become a RideQuetta driver"
        description="Tell us about you and your rickshaw. We'll verify your documents and approve within 24 hours." />
      <div className="container mx-auto grid gap-8 px-4 py-12 lg:grid-cols-[2fr_1fr]">
        {existing ? (
          <div className="rounded-2xl border border-border bg-card p-8 shadow-elegant">
            <ShieldCheck className="size-10 text-primary" />
            <h2 className="mt-3 font-display text-2xl font-bold">Application status</h2>
            <p className="mt-1 text-muted-foreground">Your driver profile is currently <span className="font-semibold capitalize text-foreground">{existing.status}</span>.</p>
            <Button variant="hero" className="mt-6" onClick={() => navigate({ to: "/driver-dashboard" })}>Go to driver dashboard</Button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-elegant">
            <Section title="Identity">
              <Field label="CNIC number" value={form.cnic} onChange={set("cnic")} placeholder="35202-XXXXXXX-X" required />
              <Field label="CNIC image URL (optional)" value={form.cnic_url} onChange={set("cnic_url")} placeholder="https://…" />
            </Section>
            <Section title="License">
              <Field label="License number" value={form.license_no} onChange={set("license_no")} required />
              <Field label="License image URL (optional)" value={form.license_url} onChange={set("license_url")} placeholder="https://…" />
            </Section>
            <Section title="Vehicle">
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Make" value={form.vehicle_make} onChange={set("vehicle_make")} placeholder="Sazgar" />
                <Field label="Model" value={form.vehicle_model} onChange={set("vehicle_model")} placeholder="2022" />
                <Field label="Plate number" value={form.vehicle_plate} onChange={set("vehicle_plate")} placeholder="QAA-1234" required />
                <Field label="Color" value={form.vehicle_color} onChange={set("vehicle_color")} placeholder="Green & Yellow" />
              </div>
            </Section>
            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
              {loading && <Loader2 className="animate-spin" />} Submit application
            </Button>
          </form>
        )}

        <aside className="space-y-3 rounded-2xl border border-border bg-gradient-soft p-6">
          <h3 className="font-display text-lg font-semibold">Why drive with us?</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Weekly payouts, no commission for first month</li>
            <li>• Steady ride requests across Quetta</li>
            <li>• 24/7 support in Urdu & English</li>
            <li>• Insurance & accident assistance</li>
          </ul>
        </aside>
      </div>
    </PageShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-2 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <Label>{label}</Label>
      <Input className="mt-1 h-11" {...rest} />
    </div>
  );
}
