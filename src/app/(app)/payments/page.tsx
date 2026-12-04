"use client";

import { useEffect, useState } from "react";
import { Badge, Button, Card, Input, Label, PageHeader } from "@/components/ui";

type Settings = {
  organizationId?: string;
  publicToken?: string | null;
  publicBookUrl?: string | null;
  webhookUrl?: string | null;
  publishableKeyMasked: string | null;
  secretKeyMasked: string | null;
  chargesEnabled: boolean;
  hasWebhookSecret: boolean;
  allowPayLater: boolean;
  paymentProvider: "STRIPE" | "VIVA";
  vivaClientId: string;
  vivaClientSecretMasked: string | null;
  vivaSourceCode: string;
  vivaSandbox: boolean;
  defaultDailyKmLimit: number | null;
  defaultExtraKmRate: number | null;
};

export default function PaymentsPage() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [publishableKey, setPublishableKey] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [webhookSecret, setWebhookSecret] = useState("");
  const [allowPayLater, setAllowPayLater] = useState(true);
  const [paymentProvider, setPaymentProvider] = useState<"STRIPE" | "VIVA">("STRIPE");
  const [vivaClientId, setVivaClientId] = useState("");
  const [vivaClientSecret, setVivaClientSecret] = useState("");
  const [vivaSourceCode, setVivaSourceCode] = useState("Default");
  const [vivaSandbox, setVivaSandbox] = useState(true);
  const [defaultDailyKmLimit, setDefaultDailyKmLimit] = useState("");
  const [defaultExtraKmRate, setDefaultExtraKmRate] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    const res = await fetch("/api/stripe/settings");
    if (res.ok) {
      const data: Settings = await res.json();
      setSettings(data);
      setAllowPayLater(data.allowPayLater ?? true);
      setPaymentProvider(data.paymentProvider === "VIVA" ? "VIVA" : "STRIPE");
      setVivaClientId(data.vivaClientId || "");
      setVivaSourceCode(data.vivaSourceCode || "Default");
      setVivaSandbox(data.vivaSandbox ?? true);
      setDefaultDailyKmLimit(
        data.defaultDailyKmLimit ? String(data.defaultDailyKmLimit) : ""
      );
      setDefaultExtraKmRate(
        data.defaultExtraKmRate ? String(data.defaultExtraKmRate) : ""
      );
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    const res = await fetch("/api/stripe/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        publishableKey,
        secretKey,
        webhookSecret,
        allowPayLater,
        paymentProvider,
        vivaClientId,
        vivaClientSecret,
        vivaSourceCode,
        vivaSandbox,
        defaultDailyKmLimit: defaultDailyKmLimit
          ? Number(defaultDailyKmLimit)
          : null,
        defaultExtraKmRate: defaultExtraKmRate
          ? Number(defaultExtraKmRate)
          : null,
      }),
    });
    setLoading(false);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMsg(data.error || "Αποτυχία αποθήκευσης");
      return;
    }
    setMsg("Αποθηκεύτηκε.");
    setPublishableKey("");
    setSecretKey("");
    setWebhookSecret("");
    setVivaClientSecret("");
    void load();
  }

  return (
    <div>
      <PageHeader
        title="Πληρωμές & Όροι Κράτησης"
        description="Stripe, Viva Wallet, επιλογή «Πληρωμή στην παραλαβή (Pay Later)» και όριο χιλιομέτρων"
      />

      <form onSubmit={save} className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Κατάσταση & Γενικές επιλογές */}
          <Card>
            <h2 className="font-display text-lg">Επιλογές Online Κρατήσεων</h2>
            <div className="mt-4 space-y-4 text-sm">
              <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 hover:bg-slate-50">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 accent-accent"
                  checked={allowPayLater}
                  onChange={(e) => setAllowPayLater(e.target.checked)}
                />
                <div>
                  <p className="font-medium text-foreground">
                    Επιτρέπεται «Πληρωμή στην παραλαβή (Pay Later)»
                  </p>
                  <p className="text-xs text-muted">
                    Ο πελάτης μπορεί να επιλέξει αν θα πληρώσει τώρα με κάρτα
                    (χρεωστική/πιστωτική) ή στο γραφείο κατά την παραλαβή.
                  </p>
                </div>
              </label>

              <div>
                <Label>Ενεργή πύλη online πληρωμών με κάρτα</Label>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentProvider("STRIPE")}
                    className={`rounded-lg border px-3 py-2 text-left text-sm font-medium transition ${
                      paymentProvider === "STRIPE"
                        ? "border-accent bg-accent/10 text-accent"
                        : "border-border hover:bg-slate-50"
                    }`}
                  >
                    Stripe
                    <span className="block text-xs font-normal text-muted">
                      Visa, Mastercard, Apple/Google Pay
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentProvider("VIVA")}
                    className={`rounded-lg border px-3 py-2 text-left text-sm font-medium transition ${
                      paymentProvider === "VIVA"
                        ? "border-accent bg-accent/10 text-accent"
                        : "border-border hover:bg-slate-50"
                    }`}
                  >
                    Viva Wallet
                    <span className="block text-xs font-normal text-muted">
                      Smart Checkout (Ελληνική πύλη)
                    </span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-border pt-3">
                <div>
                  <Label>Όριο km / ημέρα (προαιρ.)</Label>
                  <Input
                    type="number"
                    min={0}
                    value={defaultDailyKmLimit}
                    onChange={(e) => setDefaultDailyKmLimit(e.target.value)}
                    placeholder="π.χ. 150 (κενό = απεριόριστα)"
                  />
                </div>
                <div>
                  <Label>Χρέωση € / επιπλέον km</Label>
                  <Input
                    type="number"
                    min={0}
                    step="0.01"
                    value={defaultExtraKmRate}
                    onChange={(e) => setDefaultExtraKmRate(e.target.value)}
                    placeholder="π.χ. 0.25"
                  />
                </div>
              </div>

              {settings?.publicBookUrl ? (
                <p className="border-t border-border pt-3">
                  Δημόσιο booking:{" "}
                  <a
                    href={settings.publicBookUrl}
                    className="break-all text-accent hover:underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {settings.publicBookUrl}
                  </a>
                </p>
              ) : null}
            </div>
          </Card>

          {/* Stripe Keys */}
          <Card>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg">Stripe</h2>
              <Badge tone={settings?.chargesEnabled ? "success" : "warning"}>
                {settings?.chargesEnabled ? "Ενεργό" : "Χωρίς keys"}
              </Badge>
            </div>
            <div className="mt-3 space-y-3 text-sm">
              <p className="text-xs text-muted">
                Secret: <code>{settings?.secretKeyMasked || "—"}</code> ·
                Publishable: <code>{settings?.publishableKeyMasked || "—"}</code>
              </p>
              <div>
                <Label>Publishable key (pk_)</Label>
                <Input
                  value={publishableKey}
                  onChange={(e) => setPublishableKey(e.target.value)}
                  placeholder="pk_test_… ή pk_live_…"
                />
              </div>
              <div>
                <Label>Secret key (sk_)</Label>
                <Input
                  type="password"
                  value={secretKey}
                  onChange={(e) => setSecretKey(e.target.value)}
                  placeholder="sk_test_… ή sk_live_…"
                />
              </div>
              <div>
                <Label>Webhook secret (whsec_)</Label>
                <Input
                  type="password"
                  value={webhookSecret}
                  onChange={(e) => setWebhookSecret(e.target.value)}
                  placeholder={
                    settings?.hasWebhookSecret
                      ? "Αποθηκευμένο (βάλε νέο για αλλαγή)"
                      : "whsec_…"
                  }
                />
              </div>
              {settings?.webhookUrl ? (
                <div className="rounded bg-slate-50 p-2 text-xs">
                  <p className="text-muted">Stripe webhook endpoint:</p>
                  <code className="mt-0.5 block break-all">
                    {settings.webhookUrl}
                  </code>
                </div>
              ) : null}
            </div>
          </Card>
        </div>

        {/* Viva Wallet Smart Checkout */}
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg">
                Viva Wallet (Smart Checkout)
              </h2>
              <p className="text-xs text-muted">
                Συνδέεται με OAuth2 Client ID &amp; Secret από το Viva Wallet →
                Settings → API Access → Smart Checkout Credentials
              </p>
            </div>
            <Badge
              tone={
                settings?.vivaClientId && settings?.vivaClientSecretMasked
                  ? "success"
                  : "neutral"
              }
            >
              {settings?.vivaClientId && settings?.vivaClientSecretMasked
                ? settings.vivaSandbox
                  ? "Sandbox (Δοκιμαστικό)"
                  : "Live"
                : "Μη ρυθμισμένο"}
            </Badge>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div>
              <Label>Client ID</Label>
              <Input
                value={vivaClientId}
                onChange={(e) => setVivaClientId(e.target.value)}
                placeholder="xxxxxxxx.apps.vivapayments.com"
              />
            </div>
            <div>
              <Label>Client Secret</Label>
              <Input
                type="password"
                value={vivaClientSecret}
                onChange={(e) => setVivaClientSecret(e.target.value)}
                placeholder={
                  settings?.vivaClientSecretMasked
                    ? `Αποθηκευμένο (${settings.vivaClientSecretMasked})`
                    : "Client Secret"
                }
              />
            </div>
            <div>
              <Label>Source Code</Label>
              <Input
                value={vivaSourceCode}
                onChange={(e) => setVivaSourceCode(e.target.value)}
                placeholder="Default ή 4-ψήφιος κωδικός"
              />
            </div>
          </div>
          <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="h-4 w-4 accent-accent"
              checked={vivaSandbox}
              onChange={(e) => setVivaSandbox(e.target.checked)}
            />
            <span>Λειτουργία Sandbox (demo.vivapayments.com)</span>
          </label>
        </Card>

        <div className="flex items-center gap-3">
          <Button type="submit" disabled={loading}>
            {loading ? "Αποθήκευση…" : "Αποθήκευση ρυθμίσεων"}
          </Button>
          {msg ? <p className="text-sm text-accent">{msg}</p> : null}
        </div>
      </form>
    </div>
  );
}
