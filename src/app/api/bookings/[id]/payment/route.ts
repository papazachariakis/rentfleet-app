import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { canWriteOps } from "@/lib/permissions";

const schema = z.object({
  amount: z.coerce.number().min(0),
  mode: z.enum(["add", "set"]).default("add"),
  paymentMethod: z.enum(["CASH", "CARD", "BANK", "STRIPE", "VIVA"]).optional(),
});

/** Καταγραφή προκαταβολής / μερικής ή πλήρους πληρωμής στο desk */
export async function POST(
  req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!canWriteOps(session)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { id } = await ctx.params;
    const body = schema.parse(await req.json());

    const booking = await prisma.booking.findFirst({
      where: { id, organizationId: session.organizationId },
      select: {
        id: true,
        totalAmount: true,
        paidAmount: true,
        paymentStatus: true,
        paidAt: true,
      },
    });
    if (!booking) {
      return NextResponse.json({ error: "Δεν βρέθηκε" }, { status: 404 });
    }

    const nextPaid =
      body.mode === "set"
        ? Math.round(body.amount * 100) / 100
        : Math.round((booking.paidAmount + body.amount) * 100) / 100;

    let nextStatus = "UNPAID";
    if (nextPaid >= booking.totalAmount - 0.01 && booking.totalAmount > 0) {
      nextStatus = "PAID";
    } else if (nextPaid > 0) {
      nextStatus = "PARTIAL";
    }

    const updated = await prisma.booking.update({
      where: { id: booking.id },
      data: {
        paidAmount: nextPaid,
        paymentStatus: nextStatus,
        paymentMethod: body.paymentMethod || undefined,
        paidAt: nextPaid > 0 ? booking.paidAt || new Date() : null,
      },
      select: {
        id: true,
        totalAmount: true,
        paidAmount: true,
        paymentStatus: true,
        paymentMethod: true,
      },
    });

    return NextResponse.json({
      ok: true,
      booking: updated,
      balanceDue: Math.max(
        0,
        Math.round((updated.totalAmount - updated.paidAmount) * 100) / 100
      ),
    });
  } catch {
    return NextResponse.json({ error: "Μη έγκυρο ποσό" }, { status: 400 });
  }
}
