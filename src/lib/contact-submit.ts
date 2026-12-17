import type { EmailDeliveryStatus, EnquirySource } from "./admin-types";
import { submitEnquiryFn, updateEnquiryDeliveryFn } from "./admin.functions";
import { school } from "./school";

const DEFAULT_PUBLIC_WEB3FORMS_KEY = "130bf737-b1c2-4975-9b02-51080fd4c1a2";

export interface ContactEnquiryPayload {
  name: string;
  phone: string;
  grade: string;
  message: string;
  source: EnquirySource;
}

export interface ContactEnquiryResult {
  id: string;
  emailStatus: EmailDeliveryStatus;
  userMessage: string;
}

async function safeUpdateDeliveryStatus(
  id: string,
  emailStatus: EmailDeliveryStatus,
  emailStatusNote: string,
): Promise<void> {
  if (!id || id.startsWith("static-")) return;
  try {
    await updateEnquiryDeliveryFn({
      data: { id, emailStatus, emailStatusNote },
    });
  } catch {
    // No backend server on static hosting (e.g. GitHub Pages)
  }
}

export async function sendContactEnquiry(
  payload: ContactEnquiryPayload,
): Promise<ContactEnquiryResult> {
  let savedId = `static-${Date.now()}`;
  let serverEmailSent = false;
  let serverWeb3Key = "";

  try {
    const saved = await submitEnquiryFn({ data: payload });
    savedId = saved.id;
    serverEmailSent = saved.serverEmailSent;
    serverWeb3Key = saved.web3formsAccessKey ?? "";
  } catch {
    // Static hosting (e.g. GitHub Pages) has no serverFn backend — continue to Web3Forms
  }

  if (serverEmailSent) {
    return {
      id: savedId,
      emailStatus: "sent",
      userMessage: "Thank you! Your enquiry has been sent to the school office.",
    };
  }

  const envKey =
    typeof import.meta !== "undefined"
      ? ((import.meta as { env?: Record<string, string | undefined> }).env?.[
          "VITE_WEB3FORMS_ACCESS_KEY"
        ] ?? "")
      : "";
  const accessKey = (serverWeb3Key || envKey || DEFAULT_PUBLIC_WEB3FORMS_KEY).trim();

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `New Enquiry from ${payload.name} - ${school.name}`,
      from_name: `${school.name} Website`,
      name: payload.name,
      phone: payload.phone,
      class_of_interest: payload.grade || "Not specified",
      message: payload.message || "(No message entered)",
      source: payload.source === "popup" ? "5s Visitor Popup" : "Contact Us Page",
    }),
  });

  const data = (await response.json().catch(() => null)) as {
    success?: boolean;
    message?: string;
  } | null;

  if (response.ok && data?.success) {
    await safeUpdateDeliveryStatus(
      savedId,
      "sent",
      `Delivered to ${school.queryGmail} via Web3Forms.`,
    );
    return {
      id: savedId,
      emailStatus: "sent",
      userMessage: "Thank you! Your enquiry has been sent to the school office.",
    };
  }

  await safeUpdateDeliveryStatus(
    savedId,
    "saved-only",
    data?.message || `Web3Forms returned HTTP ${response.status}.`,
  );

  throw new Error(data?.message || "Could not deliver enquiry via Web3Forms.");
}
