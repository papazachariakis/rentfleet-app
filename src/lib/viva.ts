import { openSecret } from "@/lib/secret-box";

export type VivaOrgConfig = {
  vivaClientId?: string | null;
  vivaClientSecret?: string | null;
  vivaSourceCode?: string | null;
  vivaSandbox?: boolean;
};

export function orgCanAcceptViva(org: VivaOrgConfig): boolean {
  const clientId = (org.vivaClientId || "").trim();
  const clientSecret = openSecret(org.vivaClientSecret);
  return Boolean(clientId && clientSecret);
}

function accountsBase(sandbox: boolean) {
  return sandbox
    ? "https://demo-accounts.vivapayments.com"
    : "https://accounts.vivapayments.com";
}

function apiBase(sandbox: boolean) {
  return sandbox
    ? "https://demo-api.vivapayments.com"
    : "https://api.vivapayments.com";
}

function checkoutBase(sandbox: boolean) {
  return sandbox
    ? "https://demo.vivapayments.com/web/checkout"
    : "https://www.vivapayments.com/web/checkout";
}

async function getVivaAccessToken(
  clientId: string,
  clientSecret: string,
  sandbox: boolean
): Promise<string> {
  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const res = await fetch(`${accountsBase(sandbox)}/connect/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  if (!res.ok) {
    throw new Error(`VIVA_AUTH_${res.status}`);
  }
  const data = (await res.json()) as { access_token?: string };
  if (!data.access_token) throw new Error("VIVA_NO_TOKEN");
  return data.access_token;
}

export async function createVivaSmartCheckoutOrder(params: {
  org: VivaOrgConfig;
  amountEur: number;
  customerEmail?: string | null;
  customerName: string;
  customerPhone?: string | null;
  description: string;
  merchantTrns: string;
}) {
  const clientId = (params.org.vivaClientId || "").trim();
  const clientSecret = openSecret(params.org.vivaClientSecret);
  if (!clientId || !clientSecret) {
    throw new Error("VIVA_NOT_CONFIGURED");
  }
  const sandbox = params.org.vivaSandbox !== false;
  const token = await getVivaAccessToken(clientId, clientSecret, sandbox);

  const res = await fetch(`${apiBase(sandbox)}/checkout/v2/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: Math.max(100, Math.round(params.amountEur * 100)),
      customerTrns: params.description,
      merchantTrns: params.merchantTrns,
      sourceCode: (params.org.vivaSourceCode || "Default").trim() || "Default",
      customer: {
        email: params.customerEmail || undefined,
        fullName: params.customerName,
        phone: params.customerPhone || undefined,
        requestLang: "el-GR",
      },
    }),
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`VIVA_ORDER_${res.status}:${txt.slice(0, 120)}`);
  }

  const data = (await res.json()) as { orderCode?: number | string };
  if (!data.orderCode) throw new Error("VIVA_NO_ORDER_CODE");
  const orderCode = String(data.orderCode);
  return {
    orderCode,
    checkoutUrl: `${checkoutBase(sandbox)}?ref=${encodeURIComponent(orderCode)}`,
  };
}
