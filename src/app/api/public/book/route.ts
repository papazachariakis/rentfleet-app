import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createOnlineBookingDraft } from "@/lib/public-booking";
import { ensureAgreement } from "@/lib/bookings";
import { sendBookingConfirmationEmail } from "@/lib/booking-email";
import {
  appOrigin,
  getOrgStripe,
  orgCanAcceptPayments,
  orgUsesDemoStripe,
} from "@/lib/stripe";
import { createVivaSmartCheckoutOrder, orgCanAcceptViva } from "@/lib/viva";
import {
  isAllowedPublicOrigin,
  publicOptions,
  withPublicCors,
} from "@/lib/public-cors";
import { loadPartnerByPublicToken } from "@/lib/partners";

const schema = z.object({
  token: z.string().min(4),
  categoryId: z.string().min(1),
  vehicleId: z.string().optional().nullable(),
  pickupAt: z.string().min(1),
  returnAt: z.string().min(1),
  pickupBranchId: z.string().optional().nullable(),
  returnBranchId: z.string().optional().nullable(),
  firstName: z.string().min(1).max(80),
  lastName: z.string().min(1).max(80),
  email: z.string().email(),
  phone: z.string().min(8).max(30).optional().or(z.literal("")),
  afm: z.string().max(20).optional().nullable().or(z.literal("")),
  licenseNumber: z.string().max(40).optional().or(z.literal("")),
  licenseCategories: z.string().max(300).optional().or(z.literal("")),
  idDocumentNo: z.string().min(3).max(40),
  coverages: z.array(z.string()).optional(),
  extraIds: z.array(z.string()).optional(),
  notes: z.string().max(500).optional(),
  licenseFrontImage: z.string().max(8_000_000).optional().nullable(),
  licenseBackImage: z.string().max(8_000_000).optional().nullable(),
  /** External marketing site base, e.g. https://reliable.drivemanager.gr */
  returnBaseUrl: z.string().url().optional().nullable(),
  /** Ιδιωτικό token συμφωνίας broker/ξενοδοχείου */
  partnerToken: z.string().optional().nullable(),
  /** Επιλογή «Πληρωμή στην παραλαβή (Pay Later)» */
  payLater: z.boolean().optional(),
  /** Γλώσσα κράτησης (36 γλώσσες) */
  bookingLocale: z.string().max(10).optional(),
});

export async function OPTIONS(req: Request) {
  return publicOptions(req);
}

function resolveExternalBase(returnBaseUrl?: string | null) {
  const cleaned = (returnBaseUrl || "").replace(/\/$/, "");
  if (cleaned && isAllowedPublicOrigin(cleaned)) return cleaned;
  return null;
}

export async function POST(req: Request) {
  try {
    const body = schema.parse(await req.json());
    const org = await prisma.organization.findUnique({
      where: { publicToken: body.token },
      select: {
        id: true,
        name: true,
        vatCategory: true,
        publicToken: true,
        stripeSecretKey: true,
        stripeChargesEnabled: true,
        allowPayLater: true,
        paymentProvider: true,
        vivaClientId: true,
        vivaClientSecret: true,
        vivaSourceCode: true,
        vivaSandbox: true,
      },
    });
    if (!org) {
      return withPublicCors(
        req,
        NextResponse.json({ error: "Δεν βρέθηκε" }, { status: 404 })
      );
    }

    const pickupAt = new Date(body.pickupAt);
    const returnAt = new Date(body.returnAt);
    if (Number.isNaN(pickupAt.getTime()) || Number.isNaN(returnAt.getTime())) {
      return withPublicCors(
        req,
        NextResponse.json({ error: "Μη έγκυρες ημερομηνίες" }, { status: 400 })
      );
    }
    if (!(returnAt > pickupAt)) {
      return withPublicCors(
        req,
        NextResponse.json(
          {
            error:
              "Η ημερομηνία και ώρα επιστροφής πρέπει να είναι μεταγενέστερη της παραλαβής",
          },
          { status: 400 }
        )
      );
    }

    const category = await prisma.vehicleCategory.findFirst({
      where: {
        id: body.categoryId,
        organizationId: org.id,
        active: true,
      },
    });
    if (!category) {
      return withPublicCors(
        req,
        NextResponse.json({ error: "Κατηγορία δεν βρέθηκε" }, { status: 404 })
      );
    }

    const partner = body.partnerToken
      ? await loadPartnerByPublicToken(body.partnerToken)
      : null;
    if (
      body.partnerToken &&
      (!partner || partner.organizationId !== org.id)
    ) {
      return withPublicCors(
        req,
        NextResponse.json({ error: "Μη έγκυρη συμφωνία partner" }, { status: 400 })
      );
    }

    const useViva =
      org.paymentProvider === "VIVA" && orgCanAcceptViva(org);
    const canPayOnline = useViva || orgCanAcceptPayments(org);
    const wantsPayLater = Boolean(body.payLater) && org.allowPayLater !== false;
    const takePayment = canPayOnline && !wantsPayLater;
    const created = await createOnlineBookingDraft({
      org,
      categoryId: body.categoryId,
      vehicleId: body.vehicleId || null,
      pickupAt,
      returnAt,
      pickupBranchId: body.pickupBranchId,
      returnBranchId: body.returnBranchId || body.pickupBranchId,
      coverages: body.coverages,
      extraIds: body.extraIds,
      notes: body.notes,
      pendingPayment: takePayment,
      partnerAgreementId: partner?.id || null,
      partnerAgreement: partner || null,
      customer: {
        firstName: body.firstName.trim(),
        lastName: body.lastName.trim(),
        email: body.email.trim(),
        phone: body.phone?.trim() || undefined,
        afm: body.afm?.trim() || null,
        licenseNumber: body.licenseNumber?.trim() || undefined,
        licenseCategories: body.licenseCategories?.trim() || undefined,
        idDocumentNo: body.idDocumentNo.trim(),
      },
      licenseFrontImage: body.licenseFrontImage || null,
      licenseBackImage: body.licenseBackImage || null,
    });

    if ("error" in created) {
      if (created.error === "LICENSE_INVALID") {
        return withPublicCors(
          req,
          NextResponse.json(
            {
              error:
                "message" in created
                  ? created.message
                  : "Το δίπλωμα δεν επιτρέπει αυτή την κατηγορία οχήματος",
            },
            { status: 400 }
          )
        );
      }
      return withPublicCors(
        req,
        NextResponse.json(
          {
            error:
              "Δεν υπάρχει διαθέσιμο όχημα σε αυτή την κατηγορία για τις ημερομηνίες.",
          },
          { status: 409 }
        )
      );
    }

    const { booking, priced } = created;
    if (body.bookingLocale) {
      await prisma.booking.update({
        where: { id: booking.id },
        data: { bookingLocale: body.bookingLocale.toLowerCase().slice(0, 5) },
      });
    }
    await ensureAgreement(booking.id);
    const externalBase = resolveExternalBase(body.returnBaseUrl);
    const origin = appOrigin(req);
    const partnerTok = partner?.publicToken || body.partnerToken || null;
    const localSuccess = partnerTok
      ? `/book/partner/${partnerTok}/success?booking=${booking.id}`
      : `/book/${body.token}/success?booking=${booking.id}`;
    const localCancel = partnerTok
      ? `/book/partner/${partnerTok}?cancelled=1`
      : `/book/${body.token}?cancelled=1`;
    const successPath = externalBase
      ? `${externalBase}/book/success?booking=${booking.id}&code=${encodeURIComponent(booking.code || "")}`
      : `${origin}${localSuccess}`;
    const cancelPath = externalBase
      ? `${externalBase}/book?cancelled=1`
      : `${origin}${localCancel}`;

    if (!takePayment) {
      void sendBookingConfirmationEmail(booking.id);
      return withPublicCors(
        req,
        NextResponse.json({
          ok: true,
          paid: false,
          bookingId: booking.id,
          code: booking.code,
          totalAmount: priced.totalAmount,
          days: priced.days,
          redirectTo: externalBase ? `${successPath}` : localSuccess,
        })
      );
    }

    // Viva Wallet Smart Checkout
    if (useViva) {
      try {
        const vivaOrder = await createVivaSmartCheckoutOrder({
          org,
          amountEur: priced.totalAmount,
          customerEmail: body.email.trim(),
          customerName: `${body.firstName.trim()} ${body.lastName.trim()}`,
          customerPhone: body.phone?.trim() || null,
          description: `${category.name} · ${priced.days} ημέρες (${booking.code || booking.id})`,
          merchantTrns: booking.id,
        });
        await prisma.booking.update({
          where: { id: booking.id },
          data: {
            vivaOrderCode: vivaOrder.orderCode,
            paymentMethod: "VIVA",
          },
        });
        return withPublicCors(
          req,
          NextResponse.json({
            ok: true,
            paid: false,
            provider: "VIVA",
            checkoutUrl: vivaOrder.checkoutUrl,
            bookingId: booking.id,
            code: booking.code,
            totalAmount: priced.totalAmount,
          })
        );
      } catch (e) {
        console.error("viva checkout error", e);
        return withPublicCors(
          req,
          NextResponse.json(
            { error: "Αποτυχία δημιουργίας Viva Wallet πληρωμής" },
            { status: 502 }
          )
        );
      }
    }

    // Demo Stripe keys → simulated checkout until real keys are configured
    if (orgUsesDemoStripe(org)) {
      const demoSessionId = `demo_${booking.id}`;
      await prisma.booking.update({
        where: { id: booking.id },
        data: { stripeSessionId: demoSessionId },
      });
      const demoPay = new URL(`${origin}/book/demo-pay`);
      demoPay.searchParams.set("booking", booking.id);
      demoPay.searchParams.set("token", body.token);
      demoPay.searchParams.set("success", successPath);
      demoPay.searchParams.set("cancel", cancelPath);
      return withPublicCors(
        req,
        NextResponse.json({
          ok: true,
          paid: false,
          demo: true,
          checkoutUrl: demoPay.toString(),
          bookingId: booking.id,
          code: booking.code,
          totalAmount: priced.totalAmount,
        })
      );
    }

    const stripe = getOrgStripe(org.stripeSecretKey);

    try {
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        customer_email: body.email.trim(),
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: "eur",
              unit_amount: Math.round(priced.totalAmount * 100),
              product_data: {
                name: `${category.name} · ${priced.days} ημέρες`,
                description: `${booking.vehicle ? `${booking.vehicle.make} ${booking.vehicle.model}` : category.name} · ${pickupAt.toISOString().slice(0, 10)} → ${returnAt.toISOString().slice(0, 10)}`,
              },
            },
          },
        ],
        payment_intent_data: {
          metadata: {
            bookingId: booking.id,
            organizationId: org.id,
          },
        },
        metadata: {
          bookingId: booking.id,
          organizationId: org.id,
          publicToken: body.token,
        },
        success_url: externalBase
          ? `${successPath}&session_id={CHECKOUT_SESSION_ID}`
          : `${successPath}&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: cancelPath,
        expires_at: Math.floor(Date.now() / 1000) + 60 * 30,
      });

      await prisma.booking.update({
        where: { id: booking.id },
        data: { stripeSessionId: session.id },
      });

      return withPublicCors(
        req,
        NextResponse.json({
          ok: true,
          paid: false,
          checkoutUrl: session.url,
          bookingId: booking.id,
          code: booking.code,
          totalAmount: priced.totalAmount,
        })
      );
    } catch (err) {
      await prisma.booking.update({
        where: { id: booking.id },
        data: {
          status: "CANCELLED",
          paymentStatus: "FAILED",
          licenseScanPdf: null,
          licenseScanCreatedAt: null,
        },
      });
      console.error("stripe checkout error", err);
      return withPublicCors(
        req,
        NextResponse.json(
          { error: "Αποτυχία Stripe checkout. Έλεγξε τα keys στο /payments." },
          { status: 502 }
        )
      );
    }
  } catch (e) {
    if (e instanceof z.ZodError) {
      return withPublicCors(
        req,
        NextResponse.json({ error: "Μη έγκυρα στοιχεία φόρμας" }, { status: 400 })
      );
    }
    console.error("public book error", e);
    return withPublicCors(
      req,
      NextResponse.json({ error: "Αποτυχία κράτησης" }, { status: 400 })
    );
  }
}
