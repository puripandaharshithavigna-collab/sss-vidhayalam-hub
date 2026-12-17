export interface VisitRecord {
  id: string;
  visitedAt: string;
  path: string;
  referrer: string;
  userAgent: string;
  device: string;
  browser: string;
  screen: string;
  sessionId: string;
  ip: string;
}

export type EnquirySource = "contact-page" | "popup";
export type EmailDeliveryStatus = "sent" | "pending-activation" | "saved-only";

export interface EnquiryRecord {
  id: string;
  submittedAt: string;
  name: string;
  phone: string;
  grade: string;
  message: string;
  source: EnquirySource;
  targetEmail: string;
  emailStatus: EmailDeliveryStatus;
  emailStatusNote?: string;
}

export interface AdminSummary {
  totalVisits: number;
  uniqueSessions: number;
  todayVisits: number;
  totalEnquiries: number;
  linkedGmail: string;
  web3formsConfigured: boolean;
  web3formsKeyMasked?: string;
}

export interface AdminDashboardData {
  summary: AdminSummary;
  visits: VisitRecord[];
  enquiries: EnquiryRecord[];
}
