"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button, Card } from "@/components/ui";

function sanitizeRedirectPath(raw: string | null): string {
  if (!raw) return "/";
  const trimmed = raw.trim();
  // Only allow safe relative paths (prevent open redirects and javascript: URLs)
  if (trimmed.startsWith("/") && !trimmed.startsWith("//") && !trimmed.startsWith("/\\")) {
    return trimmed;
  }
  return "/";
}

function DemoPayInner() {
  const sp = useSearchParams();
  const bookingId = sp.get("booking") || "";
  const token = sp.get("token") || "";
  const success = sanitizeRedirectPath(sp.get("success"));
  const cancel = sanitizeRedirectPath(sp.get("cancel"));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const ready = useMemo(
    () => Boolean(bookingId && token),
    [bookingId, token]
  );

  async function payDemo() {
    if (!ready) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/public/demo-pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, bookingId }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || `Σφάλμα ${res.status}`);
        return;
      }
      const url = new URL(success, window.location.origin);
      url.searchParams.set("session_id", `demo_${bookingId}`);
      window.location.href = url.toString();
    } catch {
      setError("Σφάλμα δικτύου");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-4 py-10">
      <Card className="space-y-4 p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
          Demo πληρωμή · Stripe test
        </p>
        <h1 className="font-display text-2xl text-ink">Ολοκλήρωση κράτησης</h1>
        <p className="text-sm leading-relaxed text-muted">
          Δεν έχουν οριστεί ακόμα κανονικά Stripe keys. Αυτή είναι προσωρινή{" "}
          <strong>demo</strong> πληρωμή — δεν χρεώνεται κάρτα. Όταν βάλετε
          πραγματικά keys στο RentFleet → Πληρωμές, οι κρατήσεις θα περνούν από
          κανονικό Stripe Checkout.
        </p>
        <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">
          Demo card (όταν έχετε πραγματικά test keys):{" "}
          <code className="font-mono">4242 4242 4242 4242</code> · οποιαδήποτε
          μελλοντική ημερομηνία · CVC 123
        </p>
        {!ready ? (
          <p className="text-sm text-danger">Λείπουν στοιχεία κράτησης.</p>
        ) : null}
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <div className="flex flex-col gap-2 pt-2 sm:flex-row">
          <Button
            type="button"
            className="flex-1"
            disabled={!ready || loading}
            onClick={() => void payDemo()}
          >
            {loading ? "Επιβεβαίωση…" : "Πληρωμή demo · επιβεβαίωση"}
          </Button>
          <Button
            type="button"
            variant="secondary"
            className="flex-1"
            disabled={loading}
            onClick={() => {
              window.location.href = cancel;
            }}
          >
            Ακύρωση
          </Button>
        </div>
      </Card>
    </main>
  );
}

export default function DemoPayPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-lg px-4 py-16 text-sm text-muted">
          Φόρτωση…
        </main>
      }
    >
      <DemoPayInner />
    </Suspense>
  );
}
