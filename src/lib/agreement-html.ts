import { formatCurrency, formatDateTime, vehicleTypeLabel } from "@/lib/utils";
import type { BookingDocPayload } from "@/lib/booking-documents";

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const CAR_DIAGRAM_SVG = `<svg viewBox="0 0 180 78" width="100%" height="84" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto">
  <rect x="20" y="14" width="140" height="50" rx="18" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
  <path d="M52 16 L64 22 L116 22 L130 16" fill="none" stroke="#1e293b" stroke-width="1.2"/>
  <path d="M52 62 L64 56 L116 56 L130 62" fill="none" stroke="#1e293b" stroke-width="1.2"/>
  <rect x="64" y="23" width="52" height="32" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="1.2"/>
  <line x1="90" y1="23" x2="90" y2="55" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
  <rect x="34" y="8" width="22" height="6" rx="2" fill="#334155"/>
  <rect x="124" y="8" width="22" height="6" rx="2" fill="#334155"/>
  <rect x="34" y="64" width="22" height="6" rx="2" fill="#334155"/>
  <rect x="124" y="64" width="22" height="6" rx="2" fill="#334155"/>
  <path d="M26 28 Q30 39 26 50" fill="none" stroke="#64748b" stroke-width="1.2"/>
  <path d="M154 28 Q150 39 154 50" fill="none" stroke="#64748b" stroke-width="1.2"/>
</svg>`;

const FUEL_GAUGE_SVG = `<svg viewBox="0 0 120 44" width="100%" height="50" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto">
  <path d="M16 36 A44 44 0 0 1 104 36" fill="none" stroke="#1e293b" stroke-width="2"/>
  <line x1="16" y1="36" x2="22" y2="36" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="29" y1="15" x2="34" y2="19" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="60" y1="4" x2="60" y2="11" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="91" y1="15" x2="86" y2="19" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="104" y1="36" x2="98" y2="36" stroke="#1e293b" stroke-width="1.5"/>
  <text x="8" y="42" font-size="8" font-weight="700" fill="#1e293b">E</text>
  <text x="27" y="13" font-size="7" fill="#475569">1/4</text>
  <text x="54" y="21" font-size="7" fill="#475569">1/2</text>
  <text x="82" y="13" font-size="7" fill="#475569">3/4</text>
  <text x="106" y="42" font-size="8" font-weight="700" fill="#1e293b">F</text>
  <circle cx="60" cy="36" r="2.5" fill="#1e293b"/>
</svg>`;

/** Κλασικό δίστηλο Α4 Μισθωτήριο Συμβόλαιο (Rental Agreement R/A). */
export function buildAgreementHtml(data: BookingDocPayload) {
  const driver = `${data.customer.firstName} ${data.customer.lastName}`;
  const carModel = data.vehicle
    ? `${data.vehicle.make} ${data.vehicle.model}${data.vehicle.year ? ` (${data.vehicle.year})` : ""}`
    : "—";
  const carPlate = data.vehicle?.plateNumber || "—";
  const carType = data.vehicle ? vehicleTypeLabel(data.vehicle.vehicleType) : "";
  const coveragesUpper = data.coverages.map((c) => c.toUpperCase());
  const hasCdw = coveragesUpper.includes("CDW");
  const hasFdw = coveragesUpper.includes("SCDW") || coveragesUpper.includes("FDW");
  const hasPai = coveragesUpper.includes("PAI");
  const hasTp = coveragesUpper.includes("TP");
  const netSubtotal = Math.max(0, data.totalAmount - data.vatAmount);
  const paidAmt = data.paidAmount ?? 0;
  const balanceDue = Math.max(0, Math.round((data.totalAmount - paidAmt) * 100) / 100);
  const logoHtml = data.orgLogoUrl
    ? `<img src="${esc(data.orgLogoUrl)}" alt="${esc(data.orgName)}" style="max-height:46px;max-width:155px;object-fit:contain;margin-left:auto;display:block;margin-bottom:3px" />`
    : "";

  return `<!DOCTYPE html>
<html lang="el">
<head>
  <meta charset="utf-8" />
  <title>Μισθωτήριο Συμβόλαιο ${esc(data.code || "")}</title>
</head>
<body>
<div class="ra-sheet">
  <style>
    @page { size: A4 portrait; margin: 8mm; }
    .ra-sheet { font-family: Arial, Helvetica, sans-serif; color: #0f172a; font-size: 10.8px; line-height: 1.32; width: 194mm; margin: 0 auto; }
    .ra-page { height: 277mm; display: flex; flex-direction: column; }
    .ra-page-2 { page-break-before: always; break-before: page; margin-top: 16px; padding-top: 10px; border-top: 1px dashed #94a3b8; }
    .ra-terms-grid { display: flex; gap: 14px; flex: 1; margin-top: 6px; }
    .ra-terms-col { flex: 1; font-size: 10.2px; line-height: 1.5; text-align: justify; }
    .ra-terms-col h3 { font-size: 11px; font-weight: 800; margin: 0 0 8px; padding-bottom: 4px; border-bottom: 1.5px solid #334155; text-transform: uppercase; }
    .ra-terms-col p { margin: 0 0 7px; }
    @media print { .ra-page-2 { margin-top: 0; padding-top: 0; border-top: 0; } }
    .ra-sheet * { box-sizing: border-box; }
    .ra-no-print { margin: 8px 0 12px; }
    .ra-hdr { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 8px; }
    .ra-hdr-col { flex: 1; }
    .ra-hdr-title { font-size: 12.5px; font-weight: 700; text-transform: uppercase; }
    .ra-hdr-sub { font-size: 9.5px; color: #334155; line-height: 1.35; }
    .ra-ra-num { font-size: 16px; font-weight: 800; color: #dc2626; letter-spacing: 0.5px; margin-top: 4px; }
    .ra-banner { background: #cbd5e1; border: 1.2px solid #334155; text-align: center; font-weight: 800; font-size: 13px; letter-spacing: 0.6px; padding: 6px 8px; margin-bottom: 7px; }
    .ra-grid { display: flex; gap: 7px; align-items: stretch; flex: 1; }
    .ra-col { flex: 1; display: flex; flex-direction: column; gap: 6px; }
    .ra-box { border: 1px solid #334155; display: flex; flex-direction: column; }
    .ra-row { display: flex; border-bottom: 1px solid #64748b; flex: 1; }
    .ra-row:last-child { border-bottom: 0; }
    .ra-cell { flex: 1; padding: 5px 6px; border-right: 1px solid #64748b; min-height: 34px; background: #fefce8; display: flex; flex-direction: column; justify-content: center; }
    .ra-cell.w { background: #ffffff; }
    .ra-cell:last-child { border-right: 0; }
    .ra-lbl { display: block; font-size: 8px; color: #334155; font-weight: 700; margin-bottom: 2px; }
    .ra-val { display: block; font-size: 10.8px; font-weight: 600; color: #0f172a; min-height: 13px; }
    .ra-sec-hdr { background: #cbd5e1; border-bottom: 1px solid #334155; text-align: center; font-weight: 800; font-size: 9.5px; padding: 4px 6px; letter-spacing: 0.4px; }
    .ra-diagrams { display: flex; gap: 6px; }
    .ra-diag-box { flex: 1; border: 1px solid #334155; padding: 5px; background: #fefce8; text-align: center; }
    .ra-diag-title { font-size: 8.8px; font-weight: 700; margin-bottom: 4px; }
    .ra-terms { font-size: 8.4px; line-height: 1.38; text-align: justify; border: 1px solid #334155; padding: 7px 8px; background: #ffffff; flex: 1; display: flex; flex-direction: column; justify-content: center; }
    .ra-terms p { margin: 0 0 5px; }
    .ra-terms p:last-child { margin-bottom: 0; }
    .ra-chk { display: inline-block; width: 11px; height: 11px; border: 1px solid #0f172a; text-align: center; line-height: 10px; font-size: 9px; font-weight: 700; margin-right: 3px; vertical-align: middle; background: #fff; }
    .ra-signs { display: flex; gap: 8px; margin-top: 2px; }
    .ra-sign-box { flex: 1; border: 1px solid #334155; padding: 6px 8px; min-height: 64px; background: #fefce8; display: flex; flex-direction: column; justify-content: space-between; }
    .ra-footer { text-align: right; font-size: 8.5px; font-weight: 700; color: #334155; margin-top: 5px; }
    .ra-total-val { font-size: 13px; font-weight: 800; color: #0f172a; }
    @media print {
      .ra-no-print { display: none !important; }
      .ra-sheet { max-width: 100%; }
    }
  </style>

  <div class="ra-no-print no-print">
    <button onclick="window.print()" style="padding:8px 14px;background:#1b6ca8;color:#fff;border:0;border-radius:6px;cursor:pointer;font-size:13px">
      Εκτύπωση / Αποθήκευση PDF
    </button>
  </div>

  <div class="ra-page">
  <!-- HEADER -->
  <div class="ra-hdr">
    <div class="ra-hdr-col">
      <div class="ra-hdr-title">${esc(data.orgName)}</div>
      <div class="ra-hdr-sub">
        ${data.orgAfm ? `Α.Φ.Μ.: ${esc(data.orgAfm)}` : ""}${data.orgDoy ? ` · Δ.Ο.Υ.: ${esc(data.orgDoy)}` : ""}<br/>
        ${data.pytLicense ? `Άδεια Π.Υ.Τ.: ${esc(data.pytLicense)}<br/>` : ""}
        Ενοικιάσεις Αυτοκινήτων — Rent a Car
      </div>
    </div>
    <div class="ra-hdr-col" style="text-align:center">
      <div class="ra-hdr-sub" style="font-weight:700">
        ΑΠΟΔΕΙΞΗ / ΤΙΜΟΛΟΓΙΟ ΠΑΡΟΧΗΣ ΥΠΗΡΕΣΙΩΝ<br/>
        RENTAL AGREEMENT R/A<br/>
        ΜΙΣΘΩΤΗΡΙΟ ΣΥΜΒΟΛΑΙΟ Μ/Σ
      </div>
      <div class="ra-ra-num">No: ${esc(data.code || "—")}</div>
    </div>
    <div class="ra-hdr-col" style="text-align:right">
      ${logoHtml}
      <div class="ra-hdr-sub">
        <strong>Ημ/νία έκδοσης / Date:</strong> ${formatDateTime(new Date())}<br/>
        <strong>Καύσιμο:</strong> Ίδιο με ίδιο / Γεμάτο με γεμάτο
      </div>
    </div>
  </div>

  <div class="ra-banner">RENTAL AGREEMENT — ΜΙΣΘΩΤΗΡΙΟ ΣΥΜΒΟΛΑΙΟ</div>

  <div class="ra-grid">
    <!-- LEFT COLUMN: RENTER, DRIVER, INSPECTION, FUEL, TERMS -->
    <div class="ra-col">
      <div class="ra-box">
        <div class="ra-row">
          <div class="ra-cell w">
            <span class="ra-lbl">Paid by / Πληρωτέο από</span>
            <span class="ra-val">${esc(driver)}</span>
          </div>
          <div class="ra-cell w">
            <span class="ra-lbl">Renter / Μισθωτής</span>
            <span class="ra-val">${esc(driver)}</span>
          </div>
        </div>
        <div class="ra-row">
          <div class="ra-cell" style="flex:1.5">
            <span class="ra-lbl">Driver&apos;s full name / Ονοματεπώνυμο Οδηγού</span>
            <span class="ra-val">${esc(driver)}</span>
          </div>
          <div class="ra-cell">
            <span class="ra-lbl">Α.Φ.Μ. / Tax ID</span>
            <span class="ra-val">${data.customer.isForeign ? "Foreign" : esc(data.customer.afm || "—")}</span>
          </div>
        </div>
        <div class="ra-row">
          <div class="ra-cell">
            <span class="ra-lbl">Tel / Τηλέφωνο</span>
            <span class="ra-val">${esc(data.customer.phone || "—")}</span>
          </div>
          <div class="ra-cell">
            <span class="ra-lbl">Email</span>
            <span class="ra-val">${esc(data.customer.email || "—")}</span>
          </div>
        </div>
        <div class="ra-row">
          <div class="ra-cell">
            <span class="ra-lbl">Pass / ID No — Αρ. Διαβατηρίου / Ταυτότητας</span>
            <span class="ra-val">${esc(data.customer.idDocumentNo || "—")}</span>
          </div>
          <div class="ra-cell">
            <span class="ra-lbl">Driver&apos;s Lic. No / Αρ. Άδειας Οδήγησης</span>
            <span class="ra-val">${esc(data.customer.licenseNumber || "—")}</span>
          </div>
        </div>
        <div class="ra-row">
          <div class="ra-cell">
            <span class="ra-lbl">1st Additional Driver / Επιπλέον Οδηγός 1</span>
            <span class="ra-val">&nbsp;</span>
          </div>
          <div class="ra-cell">
            <span class="ra-lbl">Lic. No / Αρ. Άδειας</span>
            <span class="ra-val">&nbsp;</span>
          </div>
        </div>
      </div>

      <!-- CAR DIAGRAMS -->
      <div class="ra-diagrams">
        <div class="ra-diag-box">
          <div class="ra-diag-title">Παράδοση / Out</div>
          ${CAR_DIAGRAM_SVG}
        </div>
        <div class="ra-diag-box">
          <div class="ra-diag-title">Παραλαβή / In</div>
          ${CAR_DIAGRAM_SVG}
        </div>
      </div>

      <!-- FUEL GAUGES -->
      <div class="ra-diagrams">
        <div class="ra-diag-box">
          <div class="ra-diag-title">FUEL TANK OUT · ΒΕΝΖΙΝΗ ΑΝΑΧΩΡΗΣΗΣ</div>
          ${FUEL_GAUGE_SVG}
        </div>
        <div class="ra-diag-box">
          <div class="ra-diag-title">FUEL TANK IN · ΒΕΝΖΙΝΗ ΕΠΙΣΤΡΟΦΗΣ</div>
          ${FUEL_GAUGE_SVG}
        </div>
      </div>

      <!-- TERMS GR & EN -->
      <div class="ra-terms">
        <p><strong>ΔΙΑΒΑΣΑ ΤΟΥΣ ΟΡΟΥΣ ΠΟΥ ΑΝΑΦΕΡΟΝΤΑΙ ΣΤΟ ΠΑΡΟΝ ΜΙΣΘΩΤΗΡΙΟ ΣΥΜΒΟΛΑΙΟ ΚΑΙ ΣΥΜΦΩΝΩ ΑΠΟΛΥΤΩΣ.</strong> ΣΕ ΠΕΡΙΠΤΩΣΗ ΠΟΥ Η ΠΛΗΡΩΜΗ ΠΡΑΓΜΑΤΟΠΟΙΗΘΕΙ ΜΕ ΠΙΣΤΩΤΙΚΗ/ΧΡΕΩΣΤΙΚΗ ΚΑΡΤΑ, Η ΚΑΤΩΘΙ ΥΠΟΓΡΑΦΗ ΜΟΥ ΙΣΧΥΕΙ ΓΙΑ ΚΑΘΕ ΑΠΑΙΤΗΣΗ ΤΗΣ ΕΚΜΙΣΘΩΤΡΙΑΣ ΠΟΥ ΑΠΟΡΡΕΕΙ ΑΠΟ ΤΟ ΠΑΡΟΝ ΣΥΜΒΟΛΑΙΟ. <strong>ΚΑΜΙΑ ΑΣΦΑΛΕΙΑ ΔΕΝ ΚΑΛΥΠΤΕΙ ΖΗΜΙΕΣ ΣΤΑ ΕΛΑΣΤΙΚΑ, ΣΤΟ ΕΣΩΤΕΡΙΚΟ ΚΑΙ ΣΤΟ ΚΑΤΩ ΜΕΡΟΣ ΤΟΥ ΑΥΤΟΚΙΝΗΤΟΥ.</strong> ΟΛΕΣ ΟΙ ΠΑΡΑΒΑΣΕΙΣ Κ.Ο.Κ. ΠΛΗΡΩΝΟΝΤΑΙ ΑΠΟ ΤΟΝ ΕΝΟΙΚΙΑΣΤΗ. ΠΟΛΙΤΙΚΗ ΚΑΥΣΙΜΟΥ: ΙΔΙΟ ΜΕ ΙΔΙΟ / ΓΕΜΑΤΟ ΜΕ ΓΕΜΑΤΟ.</p>
        <p><strong>I HAVE READ AND AGREE WITH THE TERMS AND CONDITIONS OF THIS RENTAL AGREEMENT.</strong> IN CASE CHARGES ARE PAID BY CARD, MY SIGNATURE BELOW APPLIES TO ALL OBLIGATIONS ARISING FROM THIS AGREEMENT. <strong>NO INSURANCE COVERS DAMAGES ON TYRES, THE INTERIOR OR THE UNDERSIDE OF THE CAR.</strong> ALL TRAFFIC VIOLATIONS ARE PAID BY THE RENTER. FUEL POLICY: SAME TO SAME / FULL TO FULL.</p>
        ${data.notes ? `<p><strong>Σημειώσεις / Notes:</strong> ${esc(data.notes)}</p>` : ""}
      </div>

      <!-- SIGNATURES -->
      <div class="ra-signs">
        <div class="ra-sign-box">
          <span class="ra-lbl">Agent&apos;s Signature / Υπογραφή Υπαλλήλου</span>
          <span class="ra-val" style="margin-top:16px">${esc(data.orgName)}</span>
        </div>
        <div class="ra-sign-box">
          <span class="ra-lbl">Renter&apos;s Signature / Υπογραφή Μισθωτή</span>
          <span class="ra-val" style="margin-top:16px">
            ${
              data.agreement?.signedAt
                ? `Ηλ. υπογραφή: ${esc(data.agreement.signerName || driver)} (${formatDateTime(data.agreement.signedAt)})`
                : "&nbsp;"
            }
          </span>
        </div>
      </div>
    </div>

    <!-- RIGHT COLUMN: VEHICLE, DATES, KMS, CHARGES, TOTALS -->
    <div class="ra-col">
      <div class="ra-box">
        <div class="ra-row">
          <div class="ra-cell">
            <span class="ra-lbl">Type of car / Τύπος Αυτοκινήτου</span>
            <span class="ra-val">${esc(carModel)}${carType ? ` (${esc(carType)})` : ""}</span>
          </div>
          <div class="ra-cell" style="flex:0.7">
            <span class="ra-lbl">Registration No / Αρ. Κυκλοφορίας</span>
            <span class="ra-val" style="font-size:11px">${esc(carPlate)}</span>
          </div>
        </div>
        <div class="ra-row">
          <div class="ra-cell">
            <span class="ra-lbl">Delivered at / Σημείο Παράδοσης</span>
            <span class="ra-val">${esc(data.pickupBranch || "Γραφείο / Office")}</span>
          </div>
          <div class="ra-cell">
            <span class="ra-lbl">Collected from / Σημείο Παραλαβής</span>
            <span class="ra-val">${esc(data.pickupBranch || "Γραφείο / Office")}</span>
          </div>
        </div>
        <div class="ra-row">
          <div class="ra-cell">
            <span class="ra-lbl">Date/time out — Ημ/νία &amp; Ώρα Αναχώρησης</span>
            <span class="ra-val">${formatDateTime(data.pickupAt)}</span>
          </div>
          <div class="ra-cell">
            <span class="ra-lbl">Date/time in — Ημ/νία &amp; Ώρα Επιστροφής</span>
            <span class="ra-val">${formatDateTime(data.returnAt)}</span>
          </div>
        </div>
        <div class="ra-row">
          <div class="ra-cell">
            <span class="ra-lbl">Extension to / Παράταση για</span>
            <span class="ra-val">&nbsp;</span>
          </div>
          <div class="ra-cell">
            <span class="ra-lbl">Substitution / Αντικατάσταση</span>
            <span class="ra-val">&nbsp;</span>
          </div>
        </div>
        <div class="ra-row">
          <div class="ra-cell w">
            <span class="ra-lbl">KMS Out / Χλμ Αναχ.</span>
            <span class="ra-val">&nbsp;</span>
          </div>
          <div class="ra-cell w">
            <span class="ra-lbl">KMS In / Χλμ Επιστρ.</span>
            <span class="ra-val">&nbsp;</span>
          </div>
          <div class="ra-cell w">
            <span class="ra-lbl">KMS Driven / Διανυθ.</span>
            <span class="ra-val">&nbsp;</span>
          </div>
        </div>
      </div>

      <!-- CHARGES -->
      <div class="ra-box">
        <div class="ra-sec-hdr">CHARGES — ΧΡΕΩΣΕΙΣ &amp; ΑΣΦΑΛΕΙΕΣ</div>
        <div class="ra-row">
          <div class="ra-cell">
            <span class="ra-lbl">Days / Ημέρες</span>
            <span class="ra-val">${data.days}</span>
          </div>
          <div class="ra-cell">
            <span class="ra-lbl">Daily Rate / Ημερήσια Τιμή</span>
            <span class="ra-val">${formatCurrency(data.dailyRate)}</span>
          </div>
          <div class="ra-cell w" style="flex:0.8;text-align:right">
            <span class="ra-lbl">Μίσθωμα / Rental</span>
            <span class="ra-val">${formatCurrency(data.dailyRate * data.days)}</span>
          </div>
        </div>

        <div class="ra-row">
          <div class="ra-cell" style="flex:2">
            <span class="ra-lbl">C.D.W. — ΜΙΚΤΗ ΑΣΦΑΛΕΙΑ</span>
            <span class="ra-chk">${hasCdw ? "✓" : ""}</span>Accept/Αποδοχή &nbsp;
            <span class="ra-chk">${!hasCdw ? "✓" : ""}</span>Decline/Απόρριψη
          </div>
          <div class="ra-cell w" style="flex:0.8;text-align:right">
            <span class="ra-lbl">€</span>
            <span class="ra-val">&nbsp;</span>
          </div>
        </div>

        <div class="ra-row">
          <div class="ra-cell" style="flex:2">
            <span class="ra-lbl">F.D.W. — ΠΛΗΡΗΣ ΑΠΑΛΛΑΓΗ ΜΙΚΤΗΣ</span>
            <span class="ra-chk">${hasFdw ? "✓" : ""}</span>Accept/Αποδοχή &nbsp;
            <span class="ra-chk">${!hasFdw ? "✓" : ""}</span>Decline/Απόρριψη
          </div>
          <div class="ra-cell w" style="flex:0.8;text-align:right">
            <span class="ra-lbl">€</span>
            <span class="ra-val">&nbsp;</span>
          </div>
        </div>

        <div class="ra-row">
          <div class="ra-cell" style="flex:2">
            <span class="ra-lbl">P.A.I. — ΠΡΟΣΩΠΙΚΗ ΑΣΦΑΛΕΙΑ &nbsp;|&nbsp; T.P. — ΚΑΛΥΨΗ ΚΛΟΠΗΣ</span>
            <span class="ra-chk">${hasPai ? "✓" : ""}</span>PAI &nbsp;
            <span class="ra-chk">${hasTp ? "✓" : ""}</span>TP
          </div>
          <div class="ra-cell w" style="flex:0.8;text-align:right">
            <span class="ra-lbl">€</span>
            <span class="ra-val">&nbsp;</span>
          </div>
        </div>

        <div class="ra-row">
          <div class="ra-cell w" style="flex:2">
            <span class="ra-lbl">Misc / Extras (Παιδικά καθίσματα και BOOSTERS για την ασφάλεια των παιδιών σας)</span>
            <span class="ra-chk"></span>Baby seat / Booster &nbsp;
            <span class="ra-chk"></span>Add. driver &nbsp;
            <span class="ra-chk"></span>Delivery / Airport fee
          </div>
          <div class="ra-cell w" style="flex:0.8;text-align:right">
            <span class="ra-lbl">€</span>
            <span class="ra-val">&nbsp;</span>
          </div>
        </div>
      </div>

      <!-- DOWN PAYMENTS & TOTALS -->
      <div class="ra-box" style="flex:1">
        <div class="ra-sec-hdr">DOWN PAYMENTS — ΠΡΟΚΑΤΑΒΟΛΕΣ &amp; ΣΥΝΟΛΑ</div>
        <div class="ra-row">
          <div class="ra-cell w">
            <span class="ra-lbl">Cash / Μετρητά</span>
            <span class="ra-val">&nbsp;</span>
          </div>
          <div class="ra-cell w" style="text-align:right">
            <span class="ra-lbl">SUB TOTAL / ΚΑΘΑΡΗ ΑΞΙΑ</span>
            <span class="ra-val">${formatCurrency(netSubtotal)}</span>
          </div>
        </div>
        <div class="ra-row">
          <div class="ra-cell w">
            <span class="ra-lbl">Credit / Debit Card — Κάρτα</span>
            <span class="ra-val">&nbsp;</span>
          </div>
          <div class="ra-cell w" style="text-align:right">
            <span class="ra-lbl">V.A.T. / Φ.Π.Α. (24%)</span>
            <span class="ra-val">${formatCurrency(data.vatAmount)}</span>
          </div>
        </div>
        <div class="ra-row">
          <div class="ra-cell w">
            <span class="ra-lbl">Deposit / Εγγύηση</span>
            <span class="ra-val">${formatCurrency(data.depositAmount)}</span>
          </div>
          <div class="ra-cell" style="text-align:right">
            <span class="ra-lbl">TOTAL CHARGE / ΣΥΝΟΛΙΚΗ ΧΡΕΩΣΗ</span>
            <span class="ra-total-val">${formatCurrency(data.totalAmount)}</span>
          </div>
        </div>
        <div class="ra-row">
          <div class="ra-cell w">
            <span class="ra-lbl">Paid / Πληρωμένο</span>
            <span class="ra-val">${paidAmt > 0 ? formatCurrency(paidAmt) : "&nbsp;"}</span>
          </div>
          <div class="ra-cell w" style="text-align:right">
            <span class="ra-lbl">Amount due / ΟΦΕΙΛΗ</span>
            <span class="ra-val">${formatCurrency(balanceDue)}</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="ra-footer">1. ΛΕΥΚΟ: ΠΕΛΑΤΗΣ · 2. ΡΟΖ: ΛΟΓΙΣΤΗΡΙΟ · 3. ΚΙΤΡΙΝΟ: ΣΤΕΛΕΧΟΣ</div>
  </div>

  <!-- PAGE 2: FULL TERMS & CONDITIONS (GR & EN) -->
  <div class="ra-page ra-page-2">
    <div class="ra-banner">ΟΡΟΙ ΜΙΣΘΩΣΗΣ — TERMS &amp; CONDITIONS OF RENTAL</div>
    <div class="ra-terms-grid">
      <div class="ra-terms-col">
        <h3>ΟΡΟΙ ΜΙΣΘΩΣΗΣ ΟΧΗΜΑΤΟΣ (ΧΩΡΙΣ ΟΔΗΓΟ)</h3>
        <p><strong>1. Παράδοση &amp; Παραλαβή:</strong> Ο μισθωτής παρέλαβε το όχημα σε άριστη κατάσταση, πλήρως λειτουργικό και κατάλληλο για τη χρήση που προορίζεται, όπως καταγράφεται στο διάγραμμα ελέγχου της 1ης σελίδας. Υποχρεούται να το επιστρέψει στην ίδια κατάσταση, στον συμφωνημένο τόπο και χρόνο, μαζί με όλα τα έγγραφα, κλειδιά και εξαρτήματα.</p>
        <p><strong>2. Οδηγοί &amp; Άδεια Οδήγησης:</strong> Το όχημα επιτρέπεται να οδηγείται αποκλειστικά από τον μισθωτή και τους δηλωμένους επιπλέον οδηγούς που αναγράφονται στο παρόν συμβόλαιο, οι οποίοι διαθέτουν έγκυρη άδεια οδήγησης για την αντίστοιχη κατηγορία οχήματος.</p>
        <p><strong>3. Πολιτική Καυσίμου:</strong> Ισχύει πολιτική <strong>«Ίδιο με ίδιο / Γεμάτο με γεμάτο»</strong>. Ο μισθωτής οφείλει να επιστρέψει το όχημα με την ίδια ποσότητα καυσίμου που το παρέλαβε. Σε περίπτωση διαφοράς χρεώνεται το κόστος του καυσίμου που λείπει.</p>
        <p><strong>4. Όροι Χρήσης — Απαγορεύσεις:</strong> Απαγορεύεται ρητά: (α) η υπεκμίσθωση ή παραχώρηση σε τρίτους, (β) η μεταφορά επιβατών ή εμπορευμάτων έναντι αμοιβής, (γ) η οδήγηση υπό την επήρεια αλκοόλ, ναρκωτικών ή φαρμάκων, (δ) η συμμετοχή σε αγώνες ή η οδήγηση εκτός ασφαλτοστρωμένων δρόμων (χωματόδρομοι/παραλίες), (ε) η ρυμούλκηση άλλων οχημάτων και (στ) η μεταφορά του οχήματος εκτός συνόρων ή με πλοίο χωρίς προηγούμενη έγγραφη έγκριση της εκμισθώτριας.</p>
        <p><strong>5. Ασφαλιστικές Καλύψεις &amp; Εξαιρέσεις:</strong> Το όχημα καλύπτεται από υποχρεωτική αστική ευθύνη προς τρίτους και τις επιπλέον καλύψεις (CDW / FDW / PAI / TP) που έχουν επιλεγεί και υπογραφεί στην 1η σελίδα. <strong>Καμία ασφάλεια δεν καλύπτει:</strong> ζημιές στα ελαστικά, ζάντες, κρύσταλλα/καθρέπτες (εκτός ειδικής κάλυψης), στο εσωτερικό της καμπίνας, στο κάτω μέρος του αυτοκινήτου, απώλεια κλειδιών, λάθος καύσιμο, καθώς και ζημιές από παράβαση του Κ.Ο.Κ. ή αμέλεια του οδηγού.</p>
        <p><strong>6. Ατύχημα ή Βλάβη:</strong> Σε περίπτωση ατυχήματος, κλοπής ή βλάβης, ο μισθωτής υποχρεούται να ειδοποιήσει άμεσα την εκμισθώτρια εταιρεία και την Τροχαία, να μην εγκαταλείψει τον τόπο του συμβάντος και να συμπληρώσει δήλωση ατυχήματος. Απαγορεύεται οποιαδήποτε επισκευή χωρίς έγκριση.</p>
        <p><strong>7. Παραβάσεις Κ.Ο.Κ. &amp; Πρόστιμα:</strong> Όλες οι τροχαίες παραβάσεις, πρόστιμα στάθμευσης, διόδια και διοικητικές κυρώσεις κατά τη διάρκεια της μίσθωσης βαρύνουν αποκλειστικά τον μισθωτή, ακόμα και αν κοινοποιηθούν μεταγενέστερα.</p>
        <p><strong>8. Πληρωμές, Εγγύηση &amp; Χιλιόμετρα:</strong> Ο μισθωτής εξοφλεί το συμφωνημένο μίσθωμα, τυχόν έξτρα παροχές (παιδικά καθίσματα/boosters, παράδοση/παραλαβή αεροδρομίου), επιπλέον χιλιόμετρα πέραν του συμφωνημένου ορίου και τυχόν ζημιές. Η εγγύηση επιστρέφεται μετά τον έλεγχο επιστροφής, εφόσον δεν υπάρχουν εκκρεμότητες.</p>
        <p><strong>9. Παράταση Μίσθωσης:</strong> Για οποιαδήποτε παράταση απαιτείται έγκαιρη ενημέρωση και έγκριση της εκμισθώτριας τουλάχιστον 24 ώρες πριν τη λήξη. Καθυστέρηση άνω της 1 ώρας δύναται να χρεωθεί ως επιπλέον ημέρα.</p>
        <p><strong>10. Εφαρμοστέο Δίκαιο &amp; Προσωπικά Δεδομένα:</strong> Για κάθε διαφορά αρμόδια είναι τα Δικαστήρια της έδρας της εκμισθώτριας. Τα προσωπικά δεδομένα τηρούνται σύμφωνα με τον GDPR και τη φορολογική νομοθεσία (Ψηφιακό Πελατολόγιο ΑΑΔΕ / myDATA).</p>
      </div>

      <div class="ra-terms-col">
        <h3>TERMS &amp; CONDITIONS OF CAR RENTAL (SELF-DRIVE)</h3>
        <p><strong>1. Delivery &amp; Return:</strong> The renter received the vehicle in excellent working condition, suitable for its intended use, as recorded in the inspection diagram on Page 1. The renter agrees to return the vehicle in the same condition at the agreed location and time, along with all documents, keys and accessories.</p>
        <p><strong>2. Drivers &amp; Driving License:</strong> The vehicle may only be driven by the renter and any additional drivers named in this agreement who hold a valid driving license for the corresponding vehicle category.</p>
        <p><strong>3. Fuel Policy:</strong> The fuel policy is <strong>“Same to Same / Full to Full”</strong>. The vehicle must be returned with the same fuel level as at pickup. Any missing fuel will be charged to the renter.</p>
        <p><strong>4. Use Restrictions:</strong> It is strictly prohibited to: (a) sub-rent or transfer the vehicle to third parties, (b) carry passengers or goods for hire, (c) drive under the influence of alcohol, drugs or medication, (d) participate in races or drive off-road (unpaved roads/beaches), (e) tow other vehicles, or (f) take the vehicle abroad or onto a ferry without prior written consent from the rental company.</p>
        <p><strong>5. Insurance &amp; Exclusions:</strong> The vehicle is covered by mandatory third-party liability insurance and any optional coverages (CDW / FDW / PAI / TP) accepted on Page 1. <strong>No insurance covers:</strong> damages to tyres, wheels, interior cabin, underside of the vehicle, lost keys, wrong fuel, or damages caused by traffic law violations or driver negligence.</p>
        <p><strong>6. Accident or Breakdown:</strong> In the event of an accident, theft or breakdown, the renter must immediately notify the rental company and the Police, remain at the scene, and complete an accident report. No repairs may be carried out without prior authorization.</p>
        <p><strong>7. Traffic Violations &amp; Fines:</strong> All traffic violations, parking tickets, tolls and administrative fines incurred during the rental period are the sole responsibility of the renter, even if notified after return.</p>
        <p><strong>8. Payments, Deposit &amp; Mileage:</strong> The renter agrees to pay the rental charges, selected extras (child seats/boosters, airport delivery/collection fee), any excess mileage charges beyond the agreed limit, and any uncovered damages. The security deposit is refunded upon inspection if no charges apply.</p>
        <p><strong>9. Extensions:</strong> Any extension requires prior approval from the rental company at least 24 hours before the scheduled return. Delays exceeding 1 hour may be charged as an extra rental day.</p>
        <p><strong>10. Jurisdiction &amp; Privacy:</strong> Any dispute shall be subject to the exclusive jurisdiction of the Courts of the rental company&apos;s registered seat in Greece. Personal data is processed in accordance with GDPR and Greek tax regulations (AADE Digital Client Registry / myDATA).</p>
      </div>
    </div>
    <div class="ra-signs" style="margin-top:auto;padding-top:8px">
      <div class="ra-sign-box">
        <span class="ra-lbl">Μισθωτήριο / Agreement No: ${esc(data.code || "—")}</span>
        <span class="ra-val">${esc(data.orgName)}</span>
      </div>
      <div class="ra-sign-box">
        <span class="ra-lbl">Υπογραφή Μισθωτή (Αποδοχή Όρων) / Renter&apos;s Signature</span>
        <span class="ra-val">&nbsp;</span>
      </div>
    </div>
  </div>
</div>
</body>
</html>`;
}
