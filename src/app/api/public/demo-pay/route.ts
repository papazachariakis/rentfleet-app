import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendBookingConfirmationEmail } from "@/lib/booking-email";
import { orgUsesDemoStripe } from "@/lib/stripe";
import { publicOptions, withPublicCors } from "@/lib/public-cors";

const schema = z.object({
  token: z.string().min(4),
  bookingId: z.string().min(1),
});

export async function OPTIONS(req: Request) {
  return publicOptions(req);
}

/** Confirm a pending booking when the org uses demo Stripe keys. */
export async function POST(req: Request) {
  try {
    const body = schema.parse(await req.json());
    const org = await prisma.organization.findUnique({
      where: { publicToken: body.token },
      select: {
        id: true,
        stripeSecretKey: true,
        stripeChargesEnabled: true,
      },
    });
    if (!org || !orgUsesDemoStripe(org)) {
      return withPublicCors(
        req,
        NextResponse.json(
          { error: "Το demo Stripe δεν είναι ενεργό για αυτόν τον οργανισμό" },
          { status: 403 }
        )
      );
    }

    const booking = await prisma.booking.findFirst({
      where: {
        id: body.bookingId,
        organizationId: org.id,
      },
    });
    if (!booking) {
      return withPublicCors(
        req,
        NextResponse.json({ error: "Δεν βρέθηκε κράτηση" }, { status: 404 })
      );
    }

    if (booking.paymentStatus === "PAID") {
      return withPublicCors(
        req,
        NextResponse.json({ ok: true, alreadyPaid: true, code: booking.code })
      );
    }

    if (
      booking.status !== "PENDING_PAYMENT" &&
      booking.paymentStatus !== "PENDING"
    ) {
      return withPublicCors(
        req,
        NextResponse.json(
          { error: "Η κράτηση δεν είναι σε αναμονή πληρωμής" },
          { status: 400 }
        )
      );
    }

    await prisma.booking.update({
      where: { id: booking.id },
      data: {
        status: "CONFIRMED",
        paymentStatus: "PAID",
        paidAt: new Date(),
        stripePaymentIntent: `demo_pi_${booking.id}`,
        stripeSessionId: booking.stripeSessionId || `demo_${booking.id}`,
      },
    });
    void sendBookingConfirmationEmail(booking.id);

    return withPublicCors(
      req,
      NextResponse.json({
        ok: true,
        paid: true,
        demo: true,
        bookingId: booking.id,
        code: booking.code,
      })
    );
  } catch (e) {
    if (e instanceof z.ZodError) {
      return withPublicCors(
        req,
        NextResponse.json({ error: "Μη έγκυρα στοιχεία" }, { status: 400 })
      );
    }
    console.error("demo-pay", e);
    return withPublicCors(
      req,
      NextResponse.json({ error: "Αποτυχία demo πληρωμής" }, { status: 400 })
    );
  }
}
