import "@tanstack/react-start/server-only";
import type {
  AdminDashboardData,
  EmailDeliveryStatus,
  EnquiryRecord,
  VisitRecord,
} from "./admin-types";
import { school } from "./school";

interface AdminStoreState {
  visits: VisitRecord[];
  enquiries: EnquiryRecord[];
  web3formsAccessKey?: string;
  loadedFromDisk: boolean;
}

const MAX_RECORDS = 500;
export const ADMIN_SESSION_COOKIE = "sss_admin_session";
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

const globalStoreKey = "__sssVidhayalamAdminStore";

function getGlobalStore(): AdminStoreState {
  const g = globalThis as Record<string, unknown>;
  if (!g[globalStoreKey]) {
    g[globalStoreKey] = {
      visits: [],
      enquiries: [],
      loadedFromDisk: false,
    } satisfies AdminStoreState;
  }
  return g[globalStoreKey] as AdminStoreState;
}

function getEnv(name: string): string | undefined {
  try {
    const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
    return proc?.env?.[name];
  } catch {
    return undefined;
  }
}

async function getDiskStorageHelpers(): Promise<{
  read: () => Promise<Partial<AdminStoreState> | null>;
  write: (state: AdminStoreState) => Promise<void>;
} | null> {
  try {
    const fs = await import("node:fs/promises");
    const path = await import("node:path");
    const proc = (globalThis as { process?: { cwd?: () => string } }).process;
    const baseDir = proc?.cwd?.();
    if (!baseDir) return null;

    const dataDir = path.join(baseDir, ".data");
    const dataFile = path.join(dataDir, "sss-admin-data.json");

    return {
      read: async () => {
        try {
          const raw = await fs.readFile(dataFile, "utf-8");
          return JSON.parse(raw) as Partial<AdminStoreState>;
        } catch {
          return null;
        }
      },
      write: async (state: AdminStoreState) => {
        try {
          await fs.mkdir(dataDir, { recursive: true });
          await fs.writeFile(
            dataFile,
            JSON.stringify(
              {
                visits: state.visits,
                enquiries: state.enquiries,
                ...(state.web3formsAccessKey
                  ? { web3formsAccessKey: state.web3formsAccessKey }
                  : {}),
              },
              null,
              2,
            ),
            "utf-8",
          );
        } catch {
          // Ignore disk write failures in read-only / edge environments
        }
      },
    };
  } catch {
    return null;
  }
}

async function ensureStoreLoaded(): Promise<AdminStoreState> {
  const store = getGlobalStore();
  if (store.loadedFromDisk) return store;

  store.loadedFromDisk = true;
  const disk = await getDiskStorageHelpers();
  if (!disk) return store;

  const saved = await disk.read();
  if (saved) {
    if (Array.isArray(saved.visits)) store.visits = saved.visits.slice(0, MAX_RECORDS);
    if (Array.isArray(saved.enquiries)) store.enquiries = saved.enquiries.slice(0, MAX_RECORDS);
    if (typeof saved.web3formsAccessKey === "string" && saved.web3formsAccessKey.trim()) {
      store.web3formsAccessKey = saved.web3formsAccessKey.trim();
    }
  }
  return store;
}

async function persistStore(store: AdminStoreState): Promise<void> {
  const disk = await getDiskStorageHelpers();
  if (disk) {
    await disk.write(store);
  }
}

export function parseUserAgent(ua: string): { device: string; browser: string } {
  const lower = ua.toLowerCase();
  let device = "Desktop";
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) {
    device = "Tablet";
  } else if (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua)) {
    device = "Mobile";
  }

  let browser = "Other";
  if (lower.includes("edg/")) browser = "Edge";
  else if (lower.includes("opr/") || lower.includes("opera")) browser = "Opera";
  else if (lower.includes("chrome/") && !lower.includes("edg/")) browser = "Chrome";
  else if (lower.includes("firefox/")) browser = "Firefox";
  else if (lower.includes("safari/") && !lower.includes("chrome/")) browser = "Safari";

  return { device, browser };
}

export async function addVisitRecord(
  input: Omit<VisitRecord, "id" | "visitedAt">,
): Promise<string> {
  const store = await ensureStoreLoaded();
  const now = Date.now();

  // Avoid duplicate hits from StrictMode or rapid double mounts on the same session + path
  const recentDuplicate = store.visits.find(
    (v) =>
      v.sessionId === input.sessionId &&
      v.path === input.path &&
      now - new Date(v.visitedAt).getTime() < 2000,
  );
  if (recentDuplicate) return recentDuplicate.id;

  const id = crypto.randomUUID();
  const record: VisitRecord = {
    ...input,
    id,
    visitedAt: new Date(now).toISOString(),
  };

  store.visits.unshift(record);
  if (store.visits.length > MAX_RECORDS) {
    store.visits = store.visits.slice(0, MAX_RECORDS);
  }
  await persistStore(store);
  return id;
}

export async function addEnquiryRecord(
  input: Omit<EnquiryRecord, "id" | "submittedAt">,
): Promise<EnquiryRecord> {
  const store = await ensureStoreLoaded();
  const record: EnquiryRecord = {
    ...input,
    id: crypto.randomUUID(),
    submittedAt: new Date().toISOString(),
  };

  store.enquiries.unshift(record);
  if (store.enquiries.length > MAX_RECORDS) {
    store.enquiries = store.enquiries.slice(0, MAX_RECORDS);
  }
  await persistStore(store);
  return record;
}

export async function updateEnquiryDeliveryStatus(
  id: string,
  emailStatus: EmailDeliveryStatus,
  emailStatusNote?: string,
): Promise<void> {
  const store = await ensureStoreLoaded();
  const item = store.enquiries.find((e) => e.id === id);
  if (!item) return;
  item.emailStatus = emailStatus;
  if (emailStatusNote !== undefined) {
    item.emailStatusNote = emailStatusNote;
  }
  await persistStore(store);
}

export async function clearVisitRecords(): Promise<void> {
  const store = await ensureStoreLoaded();
  store.visits = [];
  await persistStore(store);
}

export async function clearEnquiryRecords(): Promise<void> {
  const store = await ensureStoreLoaded();
  store.enquiries = [];
  await persistStore(store);
}

export async function getWeb3FormsAccessKey(): Promise<string> {
  const store = await ensureStoreLoaded();
  return (
    store.web3formsAccessKey ||
    getEnv("WEB3FORMS_ACCESS_KEY") ||
    getEnv("VITE_WEB3FORMS_ACCESS_KEY") ||
    ""
  ).trim();
}

export async function setWeb3FormsAccessKey(key: string): Promise<void> {
  const store = await ensureStoreLoaded();
  const trimmed = key.trim();
  if (trimmed) {
    store.web3formsAccessKey = trimmed;
  } else {
    delete store.web3formsAccessKey;
  }
  await persistStore(store);
}

function maskAccessKey(key: string): string {
  if (key.length <= 8) return "••••••••";
  return `${key.slice(0, 4)}••••${key.slice(-4)}`;
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const store = await ensureStoreLoaded();
  const todayStr = new Date().toISOString().slice(0, 10);
  const uniqueSessions = new Set(store.visits.map((v) => v.sessionId)).size;
  const todayVisits = store.visits.filter((v) => v.visitedAt.startsWith(todayStr)).length;
  const web3Key = await getWeb3FormsAccessKey();

  return {
    summary: {
      totalVisits: store.visits.length,
      uniqueSessions,
      todayVisits,
      totalEnquiries: store.enquiries.length,
      linkedGmail: school.queryGmail,
      web3formsConfigured: Boolean(web3Key),
      ...(web3Key ? { web3formsKeyMasked: maskAccessKey(web3Key) } : {}),
    },
    visits: store.visits,
    enquiries: store.enquiries,
  };
}

export async function dispatchServerSideEmail(enquiry: {
  name: string;
  phone: string;
  grade: string;
  message: string;
  source: string;
}): Promise<{ delivered: boolean; note?: string }> {
  const target = school.queryGmail;
  const webhookUrl = getEnv("GMAIL_WEBHOOK_URL");
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: target,
          subject: `New Enquiry from ${enquiry.name} - ${school.name}`,
          ...enquiry,
        }),
      });
      if (res.ok) {
        return { delivered: true, note: `Delivered to ${target} via configured webhook.` };
      }
    } catch {
      // Fall through to Resend or client FormSubmit dispatch
    }
  }

  const resendKey = getEnv("RESEND_API_KEY");
  if (resendKey) {
    try {
      const fromAddress = getEnv("RESEND_FROM_EMAIL") ?? "onboarding@resend.dev";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `${school.name} Enquiries <${fromAddress}>`,
          to: [target],
          subject: `New School Enquiry from ${enquiry.name}`,
          text: [
            `School: ${school.name}`,
            `Source: ${enquiry.source}`,
            `Parent / Guardian: ${enquiry.name}`,
            `Phone: ${enquiry.phone}`,
            `Class of interest: ${enquiry.grade || "Not specified"}`,
            "",
            "Message:",
            enquiry.message || "(No message entered)",
          ].join("\n"),
        }),
      });
      if (res.ok) {
        return { delivered: true, note: `Delivered to ${target} via Resend.` };
      }
    } catch {
      // Fall through to client FormSubmit dispatch
    }
  }

  return { delivered: false };
}

function constantTimeEqual(a: string, b: string): boolean {
  const maxLen = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < maxLen; i++) {
    const ca = i < a.length ? a.charCodeAt(i) : 0;
    const cb = i < b.length ? b.charCodeAt(i) : 0;
    diff |= ca ^ cb;
  }
  return diff === 0;
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const expectedUser = getEnv("ADMIN_USERNAME") ?? "admin";
  const expectedPass = getEnv("ADMIN_PASSWORD") ?? "sss2011admin";
  return (
    constantTimeEqual(username.trim(), expectedUser) && constantTimeEqual(password, expectedPass)
  );
}

function getSigningSecret(): string {
  return getEnv("ADMIN_SESSION_SECRET") ?? "sss-vidhayalam-2011-admin-session-secret";
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]!);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (str.length % 4)) % 4);
  const binary = atob(padded);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

async function getHmacKey(): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(getSigningSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

export async function createAdminSessionToken(username: string): Promise<string> {
  const payloadObj = {
    u: username,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const payload = toBase64Url(new TextEncoder().encode(JSON.stringify(payloadObj)));
  const key = await getHmacKey();
  const sigBuffer = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  const signature = toBase64Url(new Uint8Array(sigBuffer));
  return `${payload}.${signature}`;
}

export async function verifyAdminSessionToken(
  token: string | undefined,
): Promise<{ valid: boolean; username?: string }> {
  if (!token || !token.includes(".")) return { valid: false };
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return { valid: false };

  try {
    const key = await getHmacKey();
    const sigBytes = fromBase64Url(signature);
    const sigBuffer = new ArrayBuffer(sigBytes.byteLength);
    new Uint8Array(sigBuffer).set(sigBytes);
    const ok = await crypto.subtle.verify(
      "HMAC",
      key,
      sigBuffer,
      new TextEncoder().encode(payload),
    );
    if (!ok) return { valid: false };

    const decoded = JSON.parse(new TextDecoder().decode(fromBase64Url(payload))) as {
      u?: unknown;
      exp?: unknown;
    };
    if (typeof decoded.u !== "string" || typeof decoded.exp !== "number") {
      return { valid: false };
    }
    if (Date.now() > decoded.exp) {
      return { valid: false };
    }
    return { valid: true, username: decoded.u };
  } catch {
    return { valid: false };
  }
}
