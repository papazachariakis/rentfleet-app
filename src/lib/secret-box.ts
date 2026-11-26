import {
  createCipheriv,
  createDecipheriv,
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "crypto";

function keyFromEnv() {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("AUTH_SECRET is required in production");
    }
    return createHash("sha256").update("dev-secret-change-me").digest();
  }
  return createHash("sha256").update(secret).digest();
}

/** AES-256-GCM · αποθήκευση secrets στο DB χωρίς plain text. */
export function sealSecret(plain: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", keyFromEnv(), iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `v1:${iv.toString("base64url")}:${tag.toString("base64url")}:${enc.toString("base64url")}`;
}

export function openSecret(sealed: string | null | undefined): string | null {
  if (!sealed) return null;
  if (!sealed.startsWith("v1:")) return sealed;
  const [, ivB64, tagB64, dataB64] = sealed.split(":");
  if (!ivB64 || !tagB64 || !dataB64) return null;
  try {
    const decipher = createDecipheriv(
      "aes-256-gcm",
      keyFromEnv(),
      Buffer.from(ivB64, "base64url")
    );
    decipher.setAuthTag(Buffer.from(tagB64, "base64url"));
    const dec = Buffer.concat([
      decipher.update(Buffer.from(dataB64, "base64url")),
      decipher.final(),
    ]);
    return dec.toString("utf8");
  } catch {
    return null;
  }
}

export function maskSecret(value: string | null | undefined) {
  if (!value) return null;
  const plain = openSecret(value) || value;
  if (plain.length < 8) return "••••";
  return `${plain.slice(0, 7)}…${plain.slice(-4)}`;
}

/** HMAC-SHA256 token per booking for public document downloads (agreement PDF, license scan). */
export function signBookingAccessToken(bookingId: string, orgPublicToken: string): string {
  return createHmac("sha256", keyFromEnv())
    .update(`booking-doc:${bookingId}:${orgPublicToken}`)
    .digest("base64url");
}

export function verifyBookingAccessToken(
  bookingId: string,
  orgPublicToken: string,
  sig: string | null | undefined
): boolean {
  if (!sig || !bookingId || !orgPublicToken) return false;
  const expected = signBookingAccessToken(bookingId, orgPublicToken);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
