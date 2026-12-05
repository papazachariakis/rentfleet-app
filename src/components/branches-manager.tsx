"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge, Button, Card, Input, Label } from "@/components/ui";

type Branch = {
  id: string;
  name: string;
  code: string | null;
  address: string | null;
  city: string | null;
  phone: string | null;
  aadeBranchCode: number;
  deliveryFee?: number;
  active: boolean;
  _count?: { vehicles: number };
};

export function BranchesManager({
  initialBranches,
}: {
  initialBranches: Branch[];
}) {
  const router = useRouter();
  const [branches, setBranches] = useState(initialBranches);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    code: "",
    address: "",
    city: "",
    phone: "",
    aadeBranchCode: "0",
    deliveryFee: "0",
  });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  function resetForm() {
    setEditingId(null);
    setForm({
      name: "",
      code: "",
      address: "",
      city: "",
      phone: "",
      aadeBranchCode: "0",
      deliveryFee: "0",
    });
  }

  function startEdit(b: Branch) {
    setEditingId(b.id);
    setMsg("");
    setForm({
      name: b.name,
      code: b.code || "",
      address: b.address || "",
      city: b.city || "",
      phone: b.phone || "",
      aadeBranchCode: String(b.aadeBranchCode ?? 0),
      deliveryFee: String(b.deliveryFee ?? 0),
    });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    const payload = {
      ...form,
      aadeBranchCode: Number(form.aadeBranchCode) || 0,
      deliveryFee: Math.max(0, Number(form.deliveryFee) || 0),
    };
    const res = await fetch(
      editingId ? `/api/branches/${editingId}` : "/api/branches",
      {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    setLoading(false);
    if (!res.ok) {
      setMsg("Αποτυχία αποθήκευσης");
      return;
    }
    resetForm();
    const list = await fetch("/api/branches").then((r) => r.json());
    setBranches(list.branches || []);
    router.refresh();
    setMsg(
      editingId
        ? "Το σημείο παραλαβής ενημερώθηκε"
        : "Το σημείο παραλαβής προστέθηκε"
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg">
            {editingId
              ? "Επεξεργασία καταστήματος / σημείου παραλαβής"
              : "Νέο κατάστημα / σημείο παραλαβής"}
          </h2>
          {editingId ? (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-accent hover:underline"
            >
              Ακύρωση
            </button>
          ) : null}
        </div>
        <form onSubmit={save} className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <Label>Όνομα σημείου παραλαβής</Label>
            <Input
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="π.χ. Κεντρικό, Αεροδρόμιο, Λιμάνι"
            />
          </div>
          <div>
            <Label>Κωδικός</Label>
            <Input
              value={form.code}
              onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))}
              placeholder="π.χ. HQ, HER, AIRPORT"
            />
          </div>
          <div>
            <Label>Διεύθυνση</Label>
            <Input
              value={form.address}
              onChange={(e) =>
                setForm((f) => ({ ...f, address: e.target.value }))
              }
            />
          </div>
          <div>
            <Label>Πόλη</Label>
            <Input
              value={form.city}
              onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
            />
          </div>
          <div>
            <Label>Τηλέφωνα επικοινωνίας</Label>
            <Input
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              placeholder="π.χ. 2810 123456, 6970 123456"
            />
          </div>
          <div>
            <Label>Έξτρα χρέωση παράδοσης / παραλαβής (€)</Label>
            <Input
              type="number"
              min={0}
              step="0.5"
              value={form.deliveryFee}
              onChange={(e) =>
                setForm((f) => ({ ...f, deliveryFee: e.target.value }))
              }
              placeholder="0 (π.χ. 25 για Αεροδρόμιο)"
            />
          </div>
          <div>
            <Label>ΑΑΔΕ κωδ. εγκατάστασης</Label>
            <Input
              type="number"
              min={0}
              value={form.aadeBranchCode}
              onChange={(e) =>
                setForm((f) => ({ ...f, aadeBranchCode: e.target.value }))
              }
            />
          </div>
          <div className="flex items-end gap-3">
            <Button type="submit" disabled={loading}>
              {loading
                ? "Αποθήκευση…"
                : editingId
                  ? "Ενημέρωση"
                  : "Προσθήκη σημείου"}
            </Button>
            {msg ? <p className="text-sm text-accent">{msg}</p> : null}
          </div>
        </form>
      </Card>

      <Card>
        <h2 className="font-display text-lg">
          Καταστήματα &amp; Σημεία Παραλαβής ({branches.length})
        </h2>
        <ul className="mt-3 divide-y divide-border text-sm">
          {branches.map((b) => (
            <li
              key={b.id}
              className="flex flex-wrap items-center justify-between gap-2 py-3"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-foreground">{b.name}</p>
                  {b.code ? <Badge tone="neutral">{b.code}</Badge> : null}
                  {b.deliveryFee && b.deliveryFee > 0 ? (
                    <Badge tone="warning">
                      +{b.deliveryFee.toFixed(2)}€ παράδοση/παραλαβή
                    </Badge>
                  ) : (
                    <Badge tone="success">Δωρεάν παραλαβή</Badge>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-muted">
                  {[b.address, b.city].filter(Boolean).join(", ") || "—"}
                  {b.phone ? ` · Τηλ: ${b.phone}` : ""}
                  {` · ΑΑΔΕ #${b.aadeBranchCode}`}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted">
                  {b._count?.vehicles ?? 0} οχήματα
                </span>
                <button
                  type="button"
                  onClick={() => startEdit(b)}
                  className="rounded-md border border-border px-2.5 py-1 text-xs font-medium hover:bg-slate-50"
                >
                  Επεξεργασία
                </button>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
