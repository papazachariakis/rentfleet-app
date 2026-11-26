import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyBookingAccessToken } from "@/lib/secret-box";

export async function GET(
  req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params;
  const sp = new URL(req.url).searchParams;
  const token = sp.get("token") || "";
  const sig = sp.get("sig") || "";
  if (!token || !verifyBookingAccessToken(id, token, sig)) {
    return NextResponse.json({ error: "Μη εξουσιοδοτημένη πρόσβαση" }, { status: 403 });
  }

  const booking = await prisma.booking.findFirst({
    where: {
      id,
      organization: { publicToken: token },
    },
    select: {
      id: true,
      code: true,
      licenseScanPdf: true,
    },
  });
  if (!booking?.licenseScanPdf) {
    return NextResponse.json(
      { error: "Δεν υπάρχει αποθηκευμένη σάρωση άδειας" },
      { status: 404 }
    );
  }

  const filename = `adeia-${booking.code || booking.id}.pdf`;
  return new NextResponse(new Uint8Array(booking.licenseScanPdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
