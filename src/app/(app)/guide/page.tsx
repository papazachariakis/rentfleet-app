import Link from "next/link";
import { getSession } from "@/lib/session";
import { Card, PageHeader } from "@/components/ui";

function H2({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="font-display mt-10 scroll-mt-20 border-b border-border pb-2 text-xl text-foreground first:mt-0"
    >
      {children}
    </h2>
  );
}

function H3({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-5 text-base font-semibold text-foreground">{children}</h3>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-2 text-sm leading-relaxed text-muted">{children}</p>;
}

function Ol({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ol>
  );
}

function Ul({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function Callout({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "warn" | "tip";
  title?: string;
  children: React.ReactNode;
}) {
  const styles =
    tone === "warn"
      ? "border-amber-200 bg-amber-50 text-amber-950"
      : tone === "tip"
        ? "border-emerald-200 bg-emerald-50 text-emerald-950"
        : "border-sky-200 bg-sky-50 text-sky-950";
  return (
    <div className={`mt-4 rounded-lg border px-4 py-3 text-sm leading-relaxed ${styles}`}>
      {title ? <p className="mb-1 font-semibold">{title}</p> : null}
      <div>{children}</div>
    </div>
  );
}

function Table({
  headers,
  rows,
}: {
  headers: string[];
  rows: React.ReactNode[][];
}) {
  return (
    <div className="mt-3 overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-muted">
          <tr>
            {headers.map((h) => (
              <th key={h} className="px-3 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-2 align-top text-muted">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const TOC = [
  { id: "prep", label: "0. Τι να έχεις έτοιμο" },
  { id: "branches-fleet", label: "1. Καταστήματα & Στόλος" },
  { id: "pricing-branding", label: "2. Τιμές, Extras & Εμφάνιση" },
  { id: "tax-aade", label: "3. ΑΑΔΕ, myDATA & Πάροχος" },
  { id: "stripe", label: "4. Πληρωμές Stripe (Αναλυτικά)" },
  { id: "channels-ical", label: "5. Κανάλια & iCal (Booking, Airbnb…)" },
  { id: "online-booking", label: "6. Σελίδα Online Κρατήσεων" },
  { id: "partners-deals", label: "7. Συνεργάτες & Προσφορές" },
  { id: "desk-booking", label: "8. Κράτηση στο γραφείο, Σύμβαση & GDPR" },
  { id: "daily-tools", label: "9. Ημερολόγιο, Χάρτης, Συντήρηση & Ομάδα" },
  { id: "daily-routine", label: "10. Καθημερινή ρουτίνα & Λίστα Live" },
  { id: "troubleshooting", label: "11. Συχνά προβλήματα & Λύσεις" },
];

export default async function GuidePage() {
  const session = await getSession();
  if (!session) return null;

  return (
    <div>
      <PageHeader
        title="Οδηγός Χρήσης (Από το Α έως το Ω)"
        description="Αναλυτικές, απλές οδηγίες βήμα-βήμα για να στήσεις και να δουλεύεις το RentFleet χωρίς τεχνικές γνώσεις"
        actions={
          <Link
            href="/setup"
            className="rounded-lg bg-accent px-3 py-2 text-sm font-medium text-white hover:bg-accent-dark"
          >
            Ζωντανό checklist
          </Link>
        }
      />

      <Card className="prose-rentfleet max-w-4xl space-y-1">
        <P>
          Καλωσόρισες στο <strong>RentFleet</strong>! Αυτός ο οδηγός είναι
          γραμμένος με απλά λόγια ώστε να μπορείς να στήσεις όλη την επιχείρησή
          σου μόνος σου, βήμα προς βήμα. Παράλληλα, μπορείς να έχεις ανοιχτό το{" "}
          <Link href="/setup" className="font-medium text-accent hover:underline">
            Στήσιμο (/setup)
          </Link>{" "}
          για να βλέπεις με πράσινο τικ τι έχεις ήδη ολοκληρώσει.
        </P>

        {/* Πίνακας Περιεχομένων */}
        <div className="mt-4 rounded-xl border border-border bg-slate-50/80 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Περιεχόμενα — Πάτησε για να πας κατευθείαν
          </p>
          <div className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
            {TOC.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-accent hover:underline"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <Callout tone="warn" title="Χρυσός κανόνας για την 1η μέρα">
          Την πρώτη μέρα άφησε το <strong>myDATA</strong> και το{" "}
          <strong>Ψηφιακό Πελατολόγιο</strong> στη λειτουργία{" "}
          <strong>offline</strong> (δοκιμαστική). Κάνε πρώτα 1–2 δοκιμαστικές
          κρατήσεις (παραλαβή → εκτύπωση σύμβασης → επιστροφή) για να δεις πώς
          δουλεύει, και μετά γύρισέ το σε <strong>live</strong>.
        </Callout>

        {/* ==================== 0 ==================== */}
        <H2 id="prep">0. Τι να έχεις δίπλα σου πριν ξεκινήσεις</H2>
        <P>
          Δεν χρειάζεται να τα έχεις όλα από το πρώτο λεπτό, αλλά αν τα
          μαζέψεις σε ένα χαρτί θα τελειώσεις το στήσιμο σε λιγότερο από 20
          λεπτά:
        </P>
        <Ul
          items={[
            <>
              <strong>Στοιχεία επιχείρησης:</strong> Επωνυμία, ΑΦΜ, ΔΟΥ, άδεια
              ΠΥΤ (αν έχεις).
            </>,
            <>
              <strong>Καταστήματα:</strong> Διεύθυνση, πόλη και τηλέφωνο για
              κάθε γραφείο ή σημείο παραλαβής (π.χ. Κεντρικό, Αεροδρόμιο,
              Λιμάνι).
            </>,
            <>
              <strong>Λίστα οχημάτων:</strong> Πινακίδες, μάρκα/μοντέλο,
              καύσιμο, σασμάν, ημερήσια τιμή, εγγύηση και ημερομηνίες λήξης
              Ασφάλειας / ΚΤΕΟ.
            </>,
            <>
              <strong>Φωτογραφίες οχημάτων:</strong> Καθαρές φωτογραφίες από το
              κινητό ή τον υπολογιστή σου για να φαίνονται όμορφα στο online
              booking.
            </>,
            <>
              <strong>Για online πληρωμές (προαιρετικό):</strong> Τραπεζικός
              λογαριασμός επιχείρησης (IBAN) και ταυτότητα/διαβατήριο για να
              ανοίξεις λογαριασμό Stripe.
            </>,
            <>
              <strong>Για ηλεκτρονική τιμολόγηση (προαιρετικό):</strong> Κωδικοί
              από τον πάροχό σου (π.χ. Elorus, SoftOne, Epsilon, IMPACT) ή
              κωδικοί myDATA από τον λογιστή σου.
            </>,
          ]}
        />

        {/* ==================== 1 ==================== */}
        <H2 id="branches-fleet">1. Καταστήματα &amp; Στόλος</H2>

        <H3>1Α. Καταστήματα &amp; Σημεία Παραλαβής (/branches)</H3>
        <P>
          Πήγαινε στο μενού{" "}
          <Link href="/branches" className="font-medium text-accent hover:underline">
            Καταστήματα
          </Link>
          . Υπάρχει ήδη ένα κατάστημα «Κεντρικό» και μπορείς να προσθέσεις όσα
          σημεία παραλαβής θέλεις.
        </P>
        <Ol
          items={[
            "Πάτησε «Επεξεργασία» στο Κεντρικό και βάλε τη διεύθυνση, την πόλη και τα τηλέφωνα επικοινωνίας (π.χ. σταθερό + κινητό — εμφανίζονται αυτόματα στη σελίδα online κρατήσεων).",
            "Αν παραδίδεις/παραλαμβάνεις στο Αεροδρόμιο ή στο Λιμάνι, πάτησε «Νέο κατάστημα / σημείο παραλαβής» και βάλε στο πεδίο «Έξτρα χρέωση παράδοσης / παραλαβής (€)» το ποσό (π.χ. 25€ για Αεροδρόμιο, 0€ για δωρεάν παραλαβή από το γραφείο).",
            "Στο πεδίο «Κωδικός ΑΑΔΕ εγκατάστασης» άφησε 0 για την έδρα (αν έχεις υποκατάστημα, βάλε τον αριθμό που λέει ο λογιστής σου, π.χ. 1, 2).",
          ]}
        />

        <H3>1Β. Κατηγορίες &amp; Οχήματα (/fleet)</H3>
        <P>
          Πήγαινε στο μενού{" "}
          <Link href="/fleet" className="font-medium text-accent hover:underline">
            Στόλος
          </Link>
          . Πρώτα φτιάχνεις τις <strong>Κατηγορίες</strong> (π.χ. Economy,
          Automatic, SUV, Scooter) και μετά βάζεις τα <strong>Οχήματα</strong>{" "}
          μέσα σε αυτές.
        </P>
        <Ol
          items={[
            <>
              <strong>Δημιουργία Κατηγορίας:</strong> Βάλε όνομα (π.χ. «Group A
              — Mini»), τύπο (Αυτοκίνητο, Μηχανή, Scooter, Van), βασική
              ημερήσια τιμή (π.χ. 35€) και ποσό εγγύησης (π.χ. 300€).
            </>,
            <>
              <strong>Προσθήκη Οχήματος:</strong> Πάτησε «Νέο όχημα», βάλε
              πινακίδα, μάρκα/μοντέλο, κατηγορία, κατάστημα, θέσεις, πόρτες,
              βαλίτσες, καύσιμο και σασμάν.
            </>,
            <>
              <strong>Φωτογραφίες:</strong> Αφού αποθηκεύσεις το όχημα, ανέβασε
              1 ή περισσότερες φωτογραφίες. Η πρώτη φωτογραφία είναι αυτή που
              βλέπει ο πελάτης στη σελίδα κρατήσεων.
            </>,
            <>
              <strong>Κατάσταση (Status):</strong> Για να μπορεί να νοικιαστεί
              ένα όχημα πρέπει να είναι <strong>AVAILABLE (Διαθέσιμο)</strong>.
              Αν είναι στο συνεργείο, άλλαξέ το σε <strong>MAINTENANCE</strong>{" "}
              για να μην το κλείσει κανείς κατά λάθος.
            </>,
          ]}
        />

        {/* ==================== 2 ==================== */}
        <H2 id="pricing-branding">2. Τιμές σεζόν, Extras &amp; Εμφάνιση</H2>

        <H3>2Α. Extras &amp; Κανόνες Σεζόν (/pricing)</H3>
        <P>
          Στο μενού{" "}
          <Link href="/pricing" className="font-medium text-accent hover:underline">
            Τιμολόγηση
          </Link>{" "}
          μπορείς να ρυθμίσεις:
        </P>
        <Ul
          items={[
            <>
              <strong>Extras:</strong> Παιδικό κάθισμα, GPS, επιπλέον οδηγός,
              αλυσίδες κ.λπ. Μπορείς να βάλεις τιμή ανά ημέρα (π.χ. 5€/ημέρα) ή
              σταθερή τιμή ανά ενοικίαση (π.χ. 20€ εφάπαξ).
            </>,
            <>
              <strong>Κανόνες σεζόν (Price Rules):</strong> Θέλεις τον Ιούλιο
              και τον Αύγουστο οι τιμές να ανεβαίνουν +30%; Φτιάξε έναν κανόνα
              με ημερομηνίες 01/07 έως 31/08 και πολλαπλασιαστή{" "}
              <code className="text-foreground">1.30</code> (για -15% έκπτωση
              τον χειμώνα βάλε <code className="text-foreground">0.85</code>).
            </>,
          ]}
        />

        <H3>2Β. Λογότυπο &amp; Χρώματα (/branding)</H3>
        <P>
          Στο μενού{" "}
          <Link href="/branding" className="font-medium text-accent hover:underline">
            Εμφάνιση (/branding)
          </Link>{" "}
          βάλε το <strong>λογότυπο της εταιρείας σου</strong> (URL εικόνας), τα
          χρώματά σου και ένα σύντομο καλωσόρισμα. Το λογότυπο εμφανίζεται
          αυτόματα τόσο στη δημόσια σελίδα online κρατήσεων όσο και{" "}
          <strong>πάνω δεξιά στο Α4 Μισθωτήριο Συμβόλαιο</strong>.
        </P>

        {/* ==================== 3 ==================== */}
        <H2 id="tax-aade">3. ΑΑΔΕ, myDATA, Ψηφιακό Πελατολόγιο &amp; Πάροχος</H2>
        <P>
          Στο μενού{" "}
          <Link href="/tax" className="font-medium text-accent hover:underline">
            Φορολογικά (/tax)
          </Link>{" "}
          ρυθμίζεις τα φορολογικά σου στοιχεία:
        </P>
        <Ol
          items={[
            "Συμπλήρωσε ΑΦΜ, ΔΟΥ, σειρά παραστατικών (π.χ. RF ή ΑΠΥ) και ΦΠΑ 24% (κατηγορία 1).",
            <>
              Επίλεξε <strong>πάροχο ηλεκτρονικής τιμολόγησης</strong> (π.χ.
              Elorus, SoftOne, Epsilon, IMPACT ή άμεσο ΑΑΔΕ myDATA) και βάλε το
              API key που σου δίνει ο πάροχος ή ο λογιστής σου.
            </>,
            <>
              Πάτησε <strong>Αποθήκευση &amp; έλεγχος σύνδεσης</strong> για να
              επιβεβαιώσεις ότι οι κωδικοί δουλεύουν.
            </>,
            <>
              <strong>Τι σημαίνουν τα modes:</strong>
              <ul className="mt-1 list-disc pl-5">
                <li>
                  <strong>offline:</strong> Δεν στέλνει τίποτα στην ΑΑΔΕ — ιδανικό
                  για δοκιμές την 1η μέρα.
                </li>
                <li>
                  <strong>sandbox:</strong> Δοκιμαστικό περιβάλλον ΑΑΔΕ (δεν
                  μετράει φορολογικά).
                </li>
                <li>
                  <strong>live:</strong> Κανονική αποστολή στην ΑΑΔΕ.
                </li>
              </ul>
            </>,
          ]}
        />
        <Table
          headers={["Πότε γίνεται", "Τι κάνει αυτόματα το RentFleet"]}
          rows={[
            [
              "Στο Check-out (Παραλαβή)",
              "Ανοίγει την εγγραφή στο Ψηφιακό Πελατολόγιο ΑΑΔΕ.",
            ],
            [
              "Στο Check-in (Επιστροφή)",
              "Κλείνει το Πελατολόγιο και εκδίδει απόδειξη/τιμολόγιο (τύπος 11.2).",
            ],
            [
              "Αν βγάλει σφάλμα (FAILED)",
              "Δεν χάνεται τίποτα — πατάς απλά το κουμπί «Επανάληψη (Retry)» μέσα από την κράτηση ή από το /tax.",
            ],
          ]}
        />

        {/* ==================== 4 ==================== */}
        <H2 id="stripe">
          4. Πληρωμές με Κάρτα — Πλήρης Οδηγός Stripe (Βήμα-βήμα)
        </H2>
        <P>
          Το <strong>Stripe</strong> είναι η πιο διαδεδομένη πλατφόρμα στον
          κόσμο για πληρωμές με κάρτα (Visa, Mastercard, Apple Pay, Google Pay).
          Τα χρήματα μπαίνουν κατευθείαν στον δικό σου τραπεζικό λογαριασμό. Δεν
          έχει πάγιο — κρατάει μόνο μια μικρή προμήθεια ανά συναλλαγή.
        </P>

        <Callout tone="tip" title="Επιλογή Pay Later, Viva Wallet & Όριο Χιλιομέτρων (/payments)">
          Στη σελίδα{" "}
          <Link href="/payments" className="font-semibold underline">
            Πληρωμές (/payments)
          </Link>{" "}
          μπορείς επιπλέον να:
          <ul className="mt-1 list-disc pl-5">
            <li>
              Ενεργοποιήσεις/απενεργοποιήσεις την επιλογή{" "}
              <strong>«Πληρωμή στην παραλαβή (Pay Later)»</strong> ώστε ο
              πελάτης να διαλέγει αν θα πληρώσει τώρα με κάρτα (χρεωστική/πιστωτική)
              ή στο γραφείο.
            </li>
            <li>
              Διαλέξεις <strong>Viva Wallet (Smart Checkout)</strong> αντί για
              Stripe: βάζεις Client ID, Client Secret και Source Code από το Viva
              Wallet → Settings → API Access → Smart Checkout Credentials.
            </li>
            <li>
              Ορίσεις προεπιλεγμένο <strong>όριο χιλιομέτρων/ημέρα</strong> (π.χ.
              150 km) και <strong>€/επιπλέον km</strong> (π.χ. 0,25€), ώστε στο
              Check-in να υπολογίζεται αυτόματα η έξτρα χρέωση.
            </li>
          </ul>
        </Callout>

        <H3>Βήμα 4.1 — Δημιουργία λογαριασμού Stripe</H3>
        <Ol
          items={[
            <>
              Μπες στο{" "}
              <a
                href="https://dashboard.stripe.com/register"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-accent hover:underline"
              >
                dashboard.stripe.com/register
              </a>{" "}
              και φτιάξε λογαριασμό με το email της επιχείρησής σου.
            </>,
            "Επιβεβαίωσε το email σου από το μήνυμα που θα σου στείλει το Stripe.",
            <>
              Πάτησε <strong>Activate payments</strong> (Ενεργοποίηση πληρωμών)
              και συμπλήρωσε:
              <ul className="mt-1 list-disc pl-5">
                <li>Χώρα: Ελλάδα (Greece)</li>
                <li>Τύπος επιχείρησης (Ατομική, ΙΚΕ, ΟΕ, ΕΕ, ΑΕ κ.λπ.)</li>
                <li>ΑΦΜ και διεύθυνση έδρας</li>
                <li>
                  Στοιχεία διαχειριστή/ιδιοκτήτη (θα ζητήσει φωτογραφία
                  ταυτότητας ή διαβατηρίου)
                </li>
                <li>
                  <strong>IBAN</strong> της επιχείρησης (εκεί θα καταθέτει το
                  Stripe τα χρήματα από τις κρατήσεις)
                </li>
              </ul>
            </>,
            "Μόλις ολοκληρώσεις την ταυτοποίηση (συνήθως εγκρίνεται μέσα σε λίγα λεπτά έως 1–2 ημέρες), ο λογαριασμός σου είναι έτοιμος.",
          ]}
        />

        <H3>Βήμα 4.2 — Πού βρίσκεις τα 2 κλειδιά (API Keys)</H3>
        <P>
          Στο Stripe υπάρχουν δύο περιβάλλοντα: το <strong>Test mode</strong>{" "}
          (για δοκιμές χωρίς πραγματικά χρήματα) και το{" "}
          <strong>Live mode</strong> (πραγματικές χρεώσεις). Πάνω δεξιά στο
          Stripe υπάρχει ένας διακόπτης <strong>Test mode</strong>.
        </P>
        <Ol
          items={[
            "Για αρχή, άνοιξε τον διακόπτη Test mode (ή άφησέ τον κλειστό αν θέλεις κατευθείαν Live).",
            <>
              Πήγαινε πάνω δεξιά στο <strong>Developers</strong> (Προγραμματιστές) →{" "}
              <strong>API keys</strong>.
            </>,
            <>
              Θα δεις δύο κλειδιά:
              <ul className="mt-1 list-disc pl-5">
                <li>
                  <strong>Publishable key:</strong> ξεκινάει με{" "}
                  <code className="text-foreground">pk_test_...</code> (ή{" "}
                  <code className="text-foreground">pk_live_...</code>)
                </li>
                <li>
                  <strong>Secret key:</strong> πάτησε <em>Reveal key</em> —
                  ξεκινάει με{" "}
                  <code className="text-foreground">sk_test_...</code> (ή{" "}
                  <code className="text-foreground">sk_live_...</code>)
                </li>
              </ul>
            </>,
            <>
              Άνοιξε στο RentFleet τη σελίδα{" "}
              <Link href="/payments" className="font-medium text-accent hover:underline">
                Πληρωμές (/payments)
              </Link>{" "}
              και κάνε αντιγραφή–επικόλληση αυτά τα δύο κλειδιά στα αντίστοιχα
              πεδία.
            </>,
          ]}
        />

        <H3>Βήμα 4.3 — Σύνδεση Webhook (για να επιβεβαιώνονται αυτόματα οι πληρωμές)</H3>
        <P>
          Το Webhook είναι απλά μια «ειδοποίηση» που στέλνει το Stripe στο
          RentFleet μόλις ο πελάτης πληρώσει, ώστε η κράτηση να γίνει αυτόματα{" "}
          <strong>ΠΛΗΡΩΜΕΝΗ (PAID)</strong> και να φύγει το email επιβεβαίωσης.
        </P>
        <Ol
          items={[
            <>
              Στη σελίδα{" "}
              <Link href="/payments" className="font-medium text-accent hover:underline">
                /payments
              </Link>{" "}
              του RentFleet, βρες το <strong>Webhook URL</strong> σου (μοιάζει
              με{" "}
              <code className="text-foreground">
                https://.../api/stripe/webhook/...
              </code>
              ) και πάτησε <strong>Αντιγραφή</strong>.
            </>,
            <>
              Πήγαινε στο Stripe → <strong>Developers</strong> →{" "}
              <strong>Webhooks</strong> → πάτησε <strong>Add endpoint</strong>{" "}
              (ή <em>Add destination</em>).
            </>,
            "Στο πεδίο Endpoint URL κάνε επικόλληση το Webhook URL που αντέγραψες από το RentFleet.",
            <>
              Πάτησε <strong>Select events</strong> (Επιλογή συμβάντων), ψάξε
              και τσέκαρε αυτά τα 2:
              <ul className="mt-1 list-disc pl-5">
                <li>
                  <code className="text-foreground">
                    checkout.session.completed
                  </code>
                </li>
                <li>
                  <code className="text-foreground">
                    checkout.session.expired
                  </code>
                </li>
              </ul>
            </>,
            "Πάτησε Add endpoint για να αποθηκευτεί.",
            <>
              Μέσα στη σελίδα του endpoint που μόλις έφτιαξες, βρες το{" "}
              <strong>Signing secret</strong>, πάτησε <em>Reveal</em> και
              αντέγραψε τον κωδικό που ξεκινάει με{" "}
              <code className="text-foreground">whsec_...</code>.
            </>,
            <>
              Γύρνα στο RentFleet →{" "}
              <Link href="/payments" className="font-medium text-accent hover:underline">
                /payments
              </Link>
              , επικόλλησε το <code className="text-foreground">whsec_...</code>{" "}
              στο πεδίο <strong>Webhook Secret</strong>, ενεργοποίησε τις
              πληρωμές και πάτησε <strong>Αποθήκευση</strong>.
            </>,
          ]}
        />

        <Callout tone="info" title="Πώς κάνω δοκιμαστική πληρωμή (Test Mode);">
          Όσο είσαι σε Test Mode, άνοιξε το link του online booking σου και κάνε
          μια δοκιμαστική κράτηση. Στη σελίδα του Stripe βάλε την ψεύτικη κάρτα
          δοκιμών: <code className="font-semibold">4242 4242 4242 4242</code>,
          οποιαδήποτε μελλοντική ημερομηνία (π.χ. 12/29) και CVC{" "}
          <code className="font-semibold">123</code>. Μόλις δεις ότι η κράτηση
          έγινε «Πληρωμένη», κλείσε το Test Mode στο Stripe και επανάλαβε τα
          Βήματα 4.2 &amp; 4.3 με τα <strong>Live keys</strong> (
          <code className="font-semibold">pk_live_</code>,{" "}
          <code className="font-semibold">sk_live_</code>, νέο{" "}
          <code className="font-semibold">whsec_</code>).
        </Callout>

        {/* ==================== 5 ==================== */}
        <H2 id="channels-ical">
          5. Κανάλια &amp; iCal — Πού βρίσκεις τα iCal links (Booking, Airbnb κ.λπ.)
        </H2>
        <P>
          <strong>Τι είναι το iCal με απλά λόγια;</strong> Είναι ένα απλό link
          ημερολογίου (συνήθως τελειώνει σε <code className="text-foreground">.ics</code>)
          που σου δίνουν οι πλατφόρμες κρατήσεων. Όταν το βάλεις στο RentFleet (
          <Link href="/channels" className="font-medium text-accent hover:underline">
            Κανάλια /channels
          </Link>
          ), το RentFleet «διαβάζει» αυτόματα τις κρατήσεις που ήρθαν από
          Booking, Airbnb, Expedia ή Google Calendar, ώστε να μην χρειάζεται να
          τις περνάς με το χέρι και να αποφεύγεις διπλοκρατήσεις.
        </P>

        <H3>Booking.com</H3>
        <Ol
          items={[
            "Μπες στο Booking.com Extranet.",
            "Πήγαινε στο μενού «Τιμές & Διαθεσιμότητα» (Rates & Availability) → «Ημερολόγιο» (Calendar).",
            "Πάτησε «Συγχρονισμός ημερολογίων» (Sync calendars).",
            "Πάτησε «Προσθήκη σύνδεσης ημερολογίου» → «Εξαγωγή ημερολογίου» (Export calendar).",
            "Αντέγραψε το link (.ics) που θα εμφανιστεί.",
          ]}
        />

        <H3>Airbnb</H3>
        <Ol
          items={[
            "Μπες στον λογαριασμό σου στο Airbnb (ως οικοδεσπότης / Host).",
            "Άνοιξε το «Ημερολόγιο» (Calendar) και διάλεξε την καταχώρισή σου.",
            "Πάτησε «Διαθεσιμότητα» (Availability) → κατέβα κάτω στο «Σύνδεση ημερολογίων» (Connect calendars).",
            "Πάτησε «Εξαγωγή ημερολογίου» (Export calendar) και αντέγραψε το link.",
          ]}
        />

        <H3>Expedia / Vrbo</H3>
        <Ol
          items={[
            "Μπες στο Partner Central (Expedia) ή στον πίνακα ελέγχου του Vrbo.",
            "Πήγαινε στο «Ημερολόγιο» (Calendar) → «Εισαγωγή / Εξαγωγή» (Import / Export).",
            "Διάλεξε «Εξαγωγή ημερολογίου» (Export calendar) και αντέγραψε το iCal URL.",
          ]}
        />

        <H3>Google Calendar (αν κρατάς κρατήσεις εκεί)</H3>
        <Ol
          items={[
            "Άνοιξε το Google Calendar από υπολογιστή (calendar.google.com).",
            "Αριστερά, δίπλα στο όνομα του ημερολογίου σου, πάτησε τις 3 τελείες (⋮) → «Ρυθμίσεις και κοινοποίηση».",
            "Κατέβα χαμηλά στην ενότητα «Ενσωμάτωση ημερολογίου» (Integrate calendar).",
            "Αντέγραψε το link που λέει «Μυστική διεύθυνση σε μορφή iCal» (Secret address in iCal format).",
          ]}
        />

        <H3>Brokers / Άλλες πλατφόρμες (DiscoverCars, Rentalcars, Carjet κ.λπ.)</H3>
        <P>
          Αν συνεργάζεσαι με πλατφόρμα που <strong>δεν</strong> δίνει iCal link,
          έχεις 2 εύκολες λύσεις:
        </P>
        <Ul
          items={[
            <>
              Στη σελίδα{" "}
              <Link href="/channels" className="font-medium text-accent hover:underline">
                /channels
              </Link>{" "}
              χρησιμοποίησε το <strong>Εισαγωγή κρατήσεων (Import)</strong> για
              να ανεβάσεις λίστα κρατήσεων.
            </>,
            <>
              Ή φτιάξε έναν <strong>Συνεργάτη (/partners)</strong> με δικό του
              ιδιωτικό link κρατήσεων (δες Βήμα 7 παρακάτω).
            </>,
          ]}
        />

        <H3>Πώς το συνδέεις στο RentFleet</H3>
        <Ol
          items={[
            <>
              Πήγαινε στο{" "}
              <Link href="/channels" className="font-medium text-accent hover:underline">
                Κανάλια (/channels)
              </Link>{" "}
              και πάτησε <strong>Νέα σύνδεση</strong>.
            </>,
            "Διάλεξε πάροχο (Booking, Airbnb, Expedia, iCal ή Custom) και δώσε ένα όνομα (π.χ. «Booking — Κεντρικό»).",
            "Κάνε επικόλληση το iCal URL που αντέγραψες και πάτησε Αποθήκευση.",
            "Πάτησε το κουμπί «Συγχρονισμός» (Sync) — οι κρατήσεις θα εμφανιστούν αμέσως στο Ημερολόγιο!",
          ]}
        />

        {/* ==================== 6 ==================== */}
        <H2 id="online-booking">6. Η Σελίδα Online Κρατήσεων σου</H2>
        <P>
          Το RentFleet σου δίνει έτοιμη, δική σου σελίδα κρατήσεων (με το
          λογότυπο και τα χρώματά σου) στη διεύθυνση{" "}
          <code className="text-foreground">/book/ΤΟ_TOKEN_ΣΟΥ</code>. Το ακριβές
          link θα το βρεις στο{" "}
          <Link href="/dashboard" className="font-medium text-accent hover:underline">
            Dashboard
          </Link>{" "}
          και στο{" "}
          <Link href="/setup" className="font-medium text-accent hover:underline">
            /setup
          </Link>
          .
        </P>
        <Ul
          items={[
            "Βάλε το link ως κουμπί «Κράτηση Online» στην ιστοσελίδα σου.",
            "Βάλε το στο Bio του Instagram / Facebook / Google Maps (Google Business Profile).",
            "Στείλ' το κατευθείαν σε πελάτες στο WhatsApp ή Viber όταν σε ρωτάνε για τιμές και διαθεσιμότητα!",
          ]}
        />
        <P>
          <strong>Τι βλέπει ο πελάτης:</strong> Διαλέγει ημερομηνίες και
          κατηγορία (βλέπει μόνο διαθέσιμα οχήματα), μπορεί να σκανάρει το
          δίπλωμά του με την κάμερα του κινητού (OCR), πληρώνει με κάρτα (αν
          έχεις Stripe) και λαμβάνει αυτόματα email επιβεβαίωσης με το
          μισθωτήριο PDF.
        </P>

        {/* ==================== 7 ==================== */}
        <H2 id="partners-deals">7. Συνεργάτες (Ξενοδοχεία / Brokers) &amp; Προσφορές</H2>
        <Ul
          items={[
            <>
              <strong>
                <Link href="/partners" className="text-accent hover:underline">
                  Συνεργάτες (/partners)
                </Link>
                :
              </strong>{" "}
              Συνεργάζεσαι με ξενοδοχεία ή τουριστικά γραφεία; Φτιάξε μια
              συμφωνία με ειδικές τιμές ανά κατηγορία (ή % έκπτωση). Το σύστημα
              βγάζει ένα <strong>ιδιωτικό link</strong> μόνο για αυτό το
              ξενοδοχείο, ώστε η ρεσεψιόν να κλείνει αυτοκίνητα με τις
              συμφωνημένες τιμές.
            </>,
            <>
              <strong>
                <Link href="/deals" className="text-accent hover:underline">
                  Προσφορές (/deals)
                </Link>
                :
              </strong>{" "}
              Φτιάξε banners προσφορών (π.χ. «5+1 ημέρες δωρεάν», «-15% για
              κρατήσεις άνω των 7 ημερών» ή ειδική ημερήσια τιμή) που
              εμφανίζονται αυτόματα στην κορυφή της σελίδας online κρατήσεων.
            </>,
          ]}
        />

        {/* ==================== 8 ==================== */}
        <H2 id="desk-booking">
          8. Πώς κάνεις μια κράτηση στο γραφείο, Σύμβαση &amp; GDPR
        </H2>
        <Ol
          items={[
            <>
              Πήγαινε στο{" "}
              <Link
                href="/bookings/new"
                className="font-medium text-accent hover:underline"
              >
                Νέα κράτηση
              </Link>
              .
            </>,
            "Διάλεξε ημερομηνίες παραλαβής/επιστροφής και κατηγορία — το σύστημα κρύβει αυτόματα τα ήδη νοικιασμένα οχήματα.",
            <>
              <strong>Σάρωση διπλώματος (OCR):</strong> Πάτησε το κουμπί
              σάρωσης και βγάλε φωτογραφία μπροστά + πίσω όψη του διπλώματος.
              Συμπληρώνονται αυτόματα όνομα, αριθμός διπλώματος, κατηγορίες και
              λήξεις. Έλεγξε τα πεδία και διόρθωσε αν χρειάζεται.
            </>,
            "Έλεγξε την τιμή (μπορείς να την αλλάξεις χειροκίνητα ή να βάλεις έκπτωση) και πάτησε Αποθήκευση.",
            <>
              <strong>Εκτύπωση Σύμβασης Α4 &amp; GDPR:</strong> Μέσα στην κράτηση
              πάτησε <strong>Εκτύπωση για υπογραφή</strong>. Βγαίνει έτοιμο
              κλασικό δίστηλο <strong>Μισθωτήριο Συμβόλαιο Α4 (2 σελίδες, ιδανικό για εκτύπωση μπρος–πίσω)</strong>:
              <ul className="mt-1 list-disc pl-5">
                <li>
                  <strong>Σελίδα 1 (Μπροστινή όψη):</strong> Λογότυπο εταιρείας,
                  στοιχεία οδηγού, 2 διαγράμματα αυτοκινήτου (Παράδοση /
                  Παραλαβή), 2 δείκτες καυσίμου (Fuel Tank Out / In), καλύψεις
                  (CDW/FDW/PAI/TP), προκαταβολή, υπόλοιπο (ΟΦΕΙΛΗ) και υπογραφές.
                </li>
                <li>
                  <strong>Σελίδα 2 (Πίσω όψη):</strong> Αναλυτικοί Όροι Μίσθωσης
                  (10 άρθρα) στα Ελληνικά &amp; Αγγλικά (πολιτική καυσίμου «Ίδιο
                  με ίδιο / Γεμάτο με γεμάτο», εξαίρεση ελαστικών/εσωτερικού/κάτω
                  μέρους, πρόστιμα Κ.Ο.Κ., εγγύηση) + υπογραφή αποδοχής.
                </li>
                <li>
                  <strong>Σελίδα 3:</strong> Έντυπο ενημέρωσης GDPR (άρ. 13).
                </li>
              </ul>
            </>,
            <>
              <strong>Προκαταβολή / Μερικές πληρωμές &amp; Υπόλοιπο:</strong>{" "}
              Στην κάρτα «Πληρωμή &amp; Υπόλοιπο» μέσα στην κράτηση καταγράφεις
              προκαταβολές (Μετρητά, Κάρτα POS ή Τράπεζα) και βλέπεις αμέσως το
              ακριβές υπόλοιπο προς είσπραξη.
            </>,
            <>
              <strong>Check-out (Παραλαβή):</strong> Όταν δίνεις τα κλειδιά,
              πάτησε Check-out, βάλε χιλιόμετρα, στάθμη καυσίμου και φωτογραφίες
              κατάστασης. Αν έχεις ενεργό ΑΑΔΕ, φεύγει αυτόματα το Ψηφιακό
              Πελατολόγιο.
            </>,
            <>
              <strong>Check-in (Επιστροφή):</strong> Όταν επιστρέφει το όχημα,
              πάτησε Check-in, βάλε τελικά χιλιόμετρα/καύσιμο. Κλείνει το
              πελατολόγιο, εκδίδεται το παραστατικό και διαγράφεται αυτόματα η
              σάρωση διπλώματος (για συμμόρφωση GDPR).
            </>,
          ]}
        />

        {/* ==================== 9 ==================== */}
        <H2 id="daily-tools">
          9. Ημερολόγιο, Χάρτης, Συντήρηση, Ομάδα &amp; Αναφορές
        </H2>
        <Table
          headers={["Σελίδα", "Τι κάνεις εκεί"]}
          rows={[
            [
              <Link key="c" href="/calendar" className="font-medium text-accent hover:underline">
                Ημερολόγιο (/calendar)
              </Link>,
              "Μηνιαία προβολή με χρωματιστές μπάρες ανά όχημα + εναλλαγή σε Χρονοδιάγραμμα στόλου.",
            ],
            [
              <Link key="m" href="/map" className="font-medium text-accent hover:underline">
                Χάρτης (/map)
              </Link>,
              "Βλέπεις πού βρίσκεται κάθε όχημα (χειροκίνητη θέση ή ζωντανά από GPS tracker).",
            ],
            [
              <Link key="maint" href="/maintenance" className="font-medium text-accent hover:underline">
                Συντήρηση (/maintenance)
              </Link>,
              "Καταγράφεις service/επισκευές και βλέπεις ειδοποιήσεις πριν λήξει ασφάλεια, ΚΤΕΟ ή μηχανολογικός έλεγχος.",
            ],
            [
              <Link key="t" href="/team" className="font-medium text-accent hover:underline">
                Ομάδα (/team)
              </Link>,
              "Προσθέτεις υπαλλήλους με 3 ρόλους: Διαχειριστής (όλα), Γκισέ (κρατήσεις/στόλος χωρίς ρυθμίσεις), Μόνο ανάγνωση (π.χ. λογιστής).",
            ],
            [
              <Link key="r" href="/reports" className="font-medium text-accent hover:underline">
                Αναφορές (/reports)
              </Link>,
              "Έσοδα, πληρότητα στόλου, κανάλια και πίνακας «Κέρδος ανά όχημα» (Έσοδα − Έξοδα Συντήρησης).",
            ],
            [
              <Link key="tel" href="/telematics" className="font-medium text-accent hover:underline">
                Τηλεματική (/telematics)
              </Link>,
              "Προαιρετική σύνδεση GPS/OBD2 tracker ανά όχημα για ζωντανή θέση, χιλιόμετρα και καύσιμο.",
            ],
          ]}
        />

        {/* ==================== 10 ==================== */}
        <H2 id="daily-routine">10. Καθημερινή ρουτίνα (3 λεπτά) &amp; Λίστα «Είμαι Live»</H2>
        <H3>Τι κάνεις κάθε μέρα</H3>
        <Ol
          items={[
            "Πρωί: Άνοιξε Dashboard & Ημερολόγιο για να δεις τις σημερινές παραλαβές και επιστροφές.",
            "Παραλαβή: Σάρωση διπλώματος → Εκτύπωση για υπογραφή (Σύμβαση + GDPR) → Check-out.",
            "Επιστροφή: Έλεγχος οχήματος → Check-in → επιβεβαίωση ότι εκδόθηκε το παραστατικό.",
            "Μία φορά την εβδομάδα: Ρίξε μια ματιά σε Συντήρηση (λήξεις ΚΤΕΟ/ασφάλειας) και Αναφορές.",
          ]}
        />

        <H3>Λίστα ελέγχου πριν βγεις Live</H3>
        <Ul
          items={[
            "Όλα τα υποχρεωτικά στο /setup είναι πράσινα.",
            "Έχεις βάλει ΑΦΜ, κατάστημα, κατηγορίες και τουλάχιστον 1 διαθέσιμο όχημα με φωτογραφία.",
            "Έκανες 1 δοκιμαστική κράτηση στο γραφείο (Εκτύπωση → Check-out → Check-in).",
            "Έκανες 1 δοκιμή το online link σου από το κινητό (σε ιδιωτική περιήγηση).",
            "(Αν δέχεσαι κάρτες) Έβαλες Live Stripe keys + Webhook και έλεγξες ότι δουλεύουν.",
            "(Αν έχεις Booking/Airbnb) Σύνδεσες τα iCal links στο /channels και πάτησες Συγχρονισμός.",
          ]}
        />

        {/* ==================== 11 ==================== */}
        <H2 id="troubleshooting">11. Συχνά προβλήματα &amp; άμεση λύση</H2>
        <Table
          headers={["Πρόβλημα", "Τι να κάνεις"]}
          rows={[
            [
              "Ένα όχημα δεν φαίνεται διαθέσιμο",
              "Έλεγξε στο /fleet ότι είναι «AVAILABLE» και ενεργό, και στο /calendar ότι δεν έχει άλλη κράτηση στις ίδιες ώρες.",
            ],
            [
              "Η σελίδα online κρατήσεων (/book) είναι άδεια",
              "Πρέπει να υπάρχει τουλάχιστον 1 ενεργή κατηγορία με τουλάχιστον 1 όχημα σε κατάσταση AVAILABLE.",
            ],
            [
              "Η πληρωμή Stripe δεν επιβεβαιώνει την κράτηση",
              "Έλεγξε στο /payments ότι έχεις βάλει το σωστό Webhook Secret (whsec_...) και στο Stripe ότι έχεις επιλέξει το event checkout.session.completed.",
            ],
            [
              "Αποτυχία αποστολής ΑΑΔΕ / παρόχου (FAILED)",
              "Πήγαινε στο /tax → «Έλεγχος σύνδεσης» για να δεις το μήνυμα λάθους, διόρθωσε τα στοιχεία και πάτα «Retry» στην κράτηση.",
            ],
            [
              "Το OCR διάβασε λάθος ημερομηνία ή όνομα",
              "Διόρθωσε χειροκίνητα το πεδίο πριν πατήσεις αποθήκευση (οι ημερομηνίες είναι σε μορφή ΕΕΕΕ-ΜΜ-ΗΗ). Φρόντισε να έχει καλό φωτισμό χωρίς γυαλάδες.",
            ],
            [
              "Μπλοκάρει η κράτηση λόγω κατηγορίας διπλώματος",
              "Έλεγξε στο πίσω μέρος του διπλώματος (στήλη 11) αν έχει λήξει η κατηγορία (π.χ. B ή A1) ή αν έχει κωδικό 78 (μόνο αυτόματο).",
            ],
            [
              "Δεν έρχονται κρατήσεις από Booking/Airbnb",
              "Έλεγξε στο /channels ότι το iCal link είναι σωστό και πάτα «Συγχρονισμός» για να δεις αν βγάζει κάποιο σφάλμα.",
            ],
            [
              "Βγάζει «Μόνο διαχειριστής» ή «Forbidden»",
              "Ο λογαριασμός σου έχει ρόλο Γκισέ ή Μόνο ανάγνωση. Ζήτησε από τον διαχειριστή να σου αλλάξει ρόλο στο /team.",
            ],
          ]}
        />

        <div className="mt-10 flex flex-wrap gap-3 border-t border-border pt-6">
          <Link
            href="/setup"
            className="rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-dark"
          >
            Άνοιγμα checklist
          </Link>
          <Link
            href="/payments"
            className="rounded-lg border border-border px-4 py-2.5 text-sm hover:bg-slate-50"
          >
            Ρύθμιση Stripe
          </Link>
          <Link
            href="/channels"
            className="rounded-lg border border-border px-4 py-2.5 text-sm hover:bg-slate-50"
          >
            Κανάλια &amp; iCal
          </Link>
          <Link
            href="/tax"
            className="rounded-lg border border-border px-4 py-2.5 text-sm hover:bg-slate-50"
          >
            ΑΑΔΕ &amp; πάροχος
          </Link>
          <Link
            href="/bookings/new"
            className="rounded-lg border border-border px-4 py-2.5 text-sm hover:bg-slate-50"
          >
            Νέα κράτηση
          </Link>
        </div>
      </Card>
    </div>
  );
}
