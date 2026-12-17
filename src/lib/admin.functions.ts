import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { AdminDashboardData, EmailDeliveryStatus, EnquirySource } from "./admin-types";
import { school } from "./school";

const visitInputSchema = z.object({
  path: z.string().min(1).max(300),
  referrer: z.string().max(500).default("Direct"),
  screen: z.string().max(40).default(""),
  sessionId: z.string().min(1).max(120),
});

const enquiryInputSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  phone: z.string().trim().min(5, "Phone number is required").max(40),
  grade: z.string().max(60).default(""),
  message: z.string().max(2000).default(""),
  source: z.enum(["contact-page", "popup"]).default("contact-page"),
});

const updateDeliverySchema = z.object({
  id: z.string().min(1),
  emailStatus: z.enum(["sent", "pending-activation", "saved-only"]),
  emailStatusNote: z.string().max(500).optional(),
});

const loginInputSchema = z.object({
  username: z.string().trim().min(1).max(80),
  password: z.string().min(1).max(160),
});

export const recordVisitFn = createServerFn({ method: "POST" })
  .validator((input: unknown) => visitInputSchema.parse(input))
  .handler(async ({ data }) => {
    const { addVisitRecord, parseUserAgent } = await import("./admin.server");
    const { getRequestHeader, getRequestIP } = await import("@tanstack/react-start/server");

    const userAgent = getRequestHeader("user-agent") ?? "Unknown";
    const { device, browser } = parseUserAgent(userAgent);
    const forwardedIp =
      getRequestHeader("cf-connecting-ip") ??
      getRequestHeader("x-real-ip") ??
      getRequestIP({ xForwardedFor: true }) ??
      "Local / Direct";

    const id = await addVisitRecord({
      path: data.path,
      referrer: data.referrer || "Direct",
      userAgent,
      device,
      browser,
      screen: data.screen,
      sessionId: data.sessionId,
      ip: forwardedIp,
    });

    return { ok: true, id };
  });

export const submitEnquiryFn = createServerFn({ method: "POST" })
  .validator((input: unknown) => enquiryInputSchema.parse(input))
  .handler(async ({ data }) => {
    const { addEnquiryRecord, dispatchServerSideEmail, getWeb3FormsAccessKey } =
      await import("./admin.server");

    const sourceLabel = data.source === "popup" ? "5s Visitor Popup" : "Contact Us Page";
    const serverDispatch = await dispatchServerSideEmail({
      name: data.name,
      phone: data.phone,
      grade: data.grade,
      message: data.message,
      source: sourceLabel,
    });

    const initialStatus: EmailDeliveryStatus = serverDispatch.delivered ? "sent" : "saved-only";
    const record = await addEnquiryRecord({
      name: data.name,
      phone: data.phone,
      grade: data.grade,
      message: data.message,
      source: data.source as EnquirySource,
      targetEmail: school.queryGmail,
      emailStatus: initialStatus,
      ...(serverDispatch.note ? { emailStatusNote: serverDispatch.note } : {}),
    });

    const web3formsAccessKey = await getWeb3FormsAccessKey();

    return {
      ok: true,
      id: record.id,
      serverEmailSent: serverDispatch.delivered,
      emailStatus: initialStatus,
      web3formsAccessKey,
    };
  });

export const updateEnquiryDeliveryFn = createServerFn({ method: "POST" })
  .validator((input: unknown) => updateDeliverySchema.parse(input))
  .handler(async ({ data }) => {
    const { updateEnquiryDeliveryStatus } = await import("./admin.server");
    await updateEnquiryDeliveryStatus(data.id, data.emailStatus, data.emailStatusNote);
    return { ok: true };
  });

export const getAdminSessionFn = createServerFn({ method: "GET" }).handler(async () => {
  const { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } = await import("./admin.server");
  const { getCookie } = await import("@tanstack/react-start/server");
  const token = getCookie(ADMIN_SESSION_COOKIE);
  const result = await verifyAdminSessionToken(token);
  return {
    authenticated: result.valid,
    ...(result.username ? { username: result.username } : {}),
  };
});

export const loginAdminFn = createServerFn({ method: "POST" })
  .validator((input: unknown) => loginInputSchema.parse(input))
  .handler(async ({ data }) => {
    const { ADMIN_SESSION_COOKIE, createAdminSessionToken, verifyAdminCredentials } =
      await import("./admin.server");
    const { setCookie } = await import("@tanstack/react-start/server");

    const valid = verifyAdminCredentials(data.username, data.password);
    if (!valid) {
      return { ok: false as const, error: "Invalid username or password." };
    }

    const token = await createAdminSessionToken(data.username.trim());
    setCookie(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return { ok: true as const, username: data.username.trim() };
  });

export const logoutAdminFn = createServerFn({ method: "POST" }).handler(async () => {
  const { ADMIN_SESSION_COOKIE } = await import("./admin.server");
  const { deleteCookie } = await import("@tanstack/react-start/server");
  deleteCookie(ADMIN_SESSION_COOKIE, { path: "/" });
  return { ok: true };
});

export const getAdminDashboardFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ authorized: false } | { authorized: true; data: AdminDashboardData }> => {
    const { ADMIN_SESSION_COOKIE, getAdminDashboardData, verifyAdminSessionToken } =
      await import("./admin.server");
    const { getCookie } = await import("@tanstack/react-start/server");

    const token = getCookie(ADMIN_SESSION_COOKIE);
    const session = await verifyAdminSessionToken(token);
    if (!session.valid) {
      return { authorized: false };
    }

    const data = await getAdminDashboardData();
    return { authorized: true, data };
  },
);

export const clearAdminLogsFn = createServerFn({ method: "POST" })
  .validator((input: unknown) => z.object({ target: z.enum(["visits", "enquiries"]) }).parse(input))
  .handler(async ({ data }) => {
    const {
      ADMIN_SESSION_COOKIE,
      clearEnquiryRecords,
      clearVisitRecords,
      verifyAdminSessionToken,
    } = await import("./admin.server");
    const { getCookie } = await import("@tanstack/react-start/server");

    const token = getCookie(ADMIN_SESSION_COOKIE);
    const session = await verifyAdminSessionToken(token);
    if (!session.valid) {
      return { ok: false as const, error: "Unauthorized" };
    }

    if (data.target === "visits") {
      await clearVisitRecords();
    } else {
      await clearEnquiryRecords();
    }
    return { ok: true as const };
  });

export const saveWeb3FormsKeyFn = createServerFn({ method: "POST" })
  .validator((input: unknown) => z.object({ accessKey: z.string().max(120) }).parse(input))
  .handler(async ({ data }) => {
    const { ADMIN_SESSION_COOKIE, setWeb3FormsAccessKey, verifyAdminSessionToken } =
      await import("./admin.server");
    const { getCookie } = await import("@tanstack/react-start/server");

    const token = getCookie(ADMIN_SESSION_COOKIE);
    const session = await verifyAdminSessionToken(token);
    if (!session.valid) {
      return { ok: false as const, error: "Unauthorized" };
    }

    await setWeb3FormsAccessKey(data.accessKey);
    return { ok: true as const };
  });
