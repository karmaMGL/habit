const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

function bufferToBase64Url(buf: ArrayBuffer | Uint8Array): string {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToBuffer(str: string): ArrayBuffer {
  const base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(base64 + padding);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer as ArrayBuffer;
}

async function getKey(): Promise<CryptoKey> {
  const secret = process.env.AUTH_SECRET || process.env.ADMIN_PIN || "dev-secret-change-in-production";
  const encoder = new TextEncoder();
  return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export interface SessionPayload {
  id: string;
  exp: number;
}

export async function createSession(userId: string): Promise<string> {
  const payload: SessionPayload = { id: userId, exp: Date.now() + SEVEN_DAYS_MS };
  const encoder = new TextEncoder();
  const data = encoder.encode(JSON.stringify(payload));
  const key = await getKey();
  const signature = await crypto.subtle.sign("HMAC", key, data);
  return `${bufferToBase64Url(data)}.${bufferToBase64Url(signature)}`;
}

export async function verifySession(token: string): Promise<SessionPayload | null> {
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  try {
    const [payloadB64, sigB64] = parts;
    const payloadData = base64UrlToBuffer(payloadB64);
    const sigData = base64UrlToBuffer(sigB64);

    const key = await getKey();
    const valid = await crypto.subtle.verify("HMAC", key, sigData, payloadData);
    if (!valid) return null;

    const decoder = new TextDecoder();
    const payload: SessionPayload = JSON.parse(decoder.decode(payloadData));

    if (payload.exp < Date.now()) return null;

    return payload;
  } catch {
    return null;
  }
}
