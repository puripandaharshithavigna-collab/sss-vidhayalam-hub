import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  Download,
  ExternalLink,
  Eye,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import logo from "@/assets/sss-logo.jpg";
import { PageHero } from "@/components/page-parts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { AdminDashboardData, EmailDeliveryStatus } from "@/lib/admin-types";
import {
  clearAdminLogsFn,
  getAdminDashboardFn,
  getAdminSessionFn,
  loginAdminFn,
  logoutAdminFn,
  saveWeb3FormsKeyFn,
} from "@/lib/admin.functions";
import { school } from "@/lib/school";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Login & Visitor Logs | SSS Vidhayalam" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function formatTimestamp(iso: string): string {
  try {
    return new Date(iso).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

function getEmailStatusBadge(status: EmailDeliveryStatus) {
  switch (status) {
    case "sent":
      return <Badge className="bg-leaf text-leaf-foreground hover:bg-leaf/90">Sent to Gmail</Badge>;
    case "pending-activation":
      return (
        <Badge className="bg-gold text-gold-foreground hover:bg-gold/90">Activation Pending</Badge>
      );
    case "saved-only":
      return <Badge variant="secondary">Saved in Admin</Badge>;
  }
}

function AdminPage() {
  const [checkingSession, setCheckingSession] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [adminUser, setAdminUser] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [staticHostMode, setStaticHostMode] = useState(false);

  const [dashboard, setDashboard] = useState<AdminDashboardData | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [visitQuery, setVisitQuery] = useState("");
  const [enquiryQuery, setEnquiryQuery] = useState("");
  const [web3KeyInput, setWeb3KeyInput] = useState("");
  const [savingKey, setSavingKey] = useState(false);

  const loadDashboard = useCallback(async () => {
    setLoadingData(true);
    try {
      const res = await getAdminDashboardFn();
      if (!res.authorized) {
        setAuthenticated(false);
        setDashboard(null);
        return;
      }
      setDashboard(res.data);
    } catch {
      toast.error("Failed to load admin dashboard data.");
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const session = await getAdminSessionFn();
        if (!active) return;
        if (session.authenticated) {
          setAuthenticated(true);
          setAdminUser(session.username ?? "admin");
          await loadDashboard();
        }
      } catch {
        // Static hosting (e.g. GitHub Pages) does not expose server functions
        if (active) setStaticHostMode(true);
      } finally {
        if (active) setCheckingSession(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [loadDashboard]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loggingIn) return;
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await loginAdminFn({ data: { username, password } });
      if (!res.ok) {
        setLoginError(res.error);
        return;
      }
      setAuthenticated(true);
      setAdminUser(res.username);
      setPassword("");
      toast.success("Signed in to Admin Dashboard.");
      await loadDashboard();
    } catch {
      setLoginError("Unable to sign in right now. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutAdminFn();
      setAuthenticated(false);
      setDashboard(null);
      setAdminUser("");
      toast.success("Signed out.");
    } catch {
      toast.error("Failed to sign out.");
    }
  };

  const handleClear = async (target: "visits" | "enquiries") => {
    try {
      const res = await clearAdminLogsFn({ data: { target } });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success(target === "visits" ? "Visitor logs cleared." : "Enquiries cleared.");
      await loadDashboard();
    } catch {
      toast.error("Could not clear logs.");
    }
  };

  const handleExportVisitsCsv = () => {
    if (!dashboard || dashboard.visits.length === 0) return;
    const escapeCell = (value: string) => `"${value.replace(/"/g, '""')}"`;
    const header = ["Time", "Page", "Device", "Browser", "Screen", "Referrer", "IP", "Session ID"];
    const rows = dashboard.visits.map((v) =>
      [v.visitedAt, v.path, v.device, v.browser, v.screen, v.referrer, v.ip, v.sessionId]
        .map(escapeCell)
        .join(","),
    );
    const csv = [header.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sss-vidhayalam-visits-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredVisits = useMemo(() => {
    if (!dashboard) return [];
    const q = visitQuery.trim().toLowerCase();
    if (!q) return dashboard.visits;
    return dashboard.visits.filter((v) =>
      [v.path, v.device, v.browser, v.referrer, v.ip, v.sessionId]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [dashboard, visitQuery]);

  const filteredEnquiries = useMemo(() => {
    if (!dashboard) return [];
    const q = enquiryQuery.trim().toLowerCase();
    if (!q) return dashboard.enquiries;
    return dashboard.enquiries.filter((e) =>
      [e.name, e.phone, e.grade, e.message, e.source].join(" ").toLowerCase().includes(q),
    );
  }, [dashboard, enquiryQuery]);

  const handleSaveWeb3Key = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingKey) return;
    setSavingKey(true);
    try {
      const res = await saveWeb3FormsKeyFn({ data: { accessKey: web3KeyInput } });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success(
        web3KeyInput.trim()
          ? `Web3Forms access key saved! Enquiries will send to ${school.queryGmail}.`
          : "Web3Forms access key cleared.",
      );
      setWeb3KeyInput("");
      await loadDashboard();
    } catch {
      toast.error("Failed to save Web3Forms key.");
    } finally {
      setSavingKey(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Administration"
          title={authenticated ? "Visitor & Enquiry Dashboard" : "Admin Login"}
          description={
            authenticated
              ? `Monitor website visitors and Contact Us queries linked to ${school.queryGmail}.`
              : "Sign in to view website visitor activity and parent Contact Us enquiries."
          }
        />

        <section className="section-pad">
          <div className="mx-auto max-w-6xl px-6">
            {checkingSession ? (
              <Card className="mx-auto max-w-md border-border shadow-card">
                <CardContent className="p-8 text-center text-sm text-muted-foreground">
                  Checking admin session...
                </CardContent>
              </Card>
            ) : !authenticated ? (
              <Card className="mx-auto max-w-md border-border shadow-card">
                <CardHeader className="items-center text-center">
                  <img
                    src={logo}
                    alt={`${school.name} crest`}
                    width={56}
                    height={56}
                    className="size-14 rounded-full object-cover"
                  />
                  <CardTitle className="mt-2 font-display text-xl">Sign in to Admin</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Authorized school staff access for visitor logs & enquiries
                  </p>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4" onSubmit={handleLogin}>
                    <div className="space-y-2">
                      <Label htmlFor="admin-username">Username</Label>
                      <Input
                        id="admin-username"
                        required
                        autoComplete="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter admin username"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-password">Password</Label>
                      <Input
                        id="admin-password"
                        type="password"
                        required
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                      />
                    </div>
                    {loginError ? (
                      <p className="text-sm font-medium text-destructive">{loginError}</p>
                    ) : null}
                    {staticHostMode ? (
                      <p className="rounded-lg border border-border bg-secondary/60 p-3 text-xs leading-relaxed text-muted-foreground">
                        This deployment is running on static hosting (GitHub Pages), where the
                        server-side Admin &amp; visitor database is disabled. Run the app with a
                        Node or Cloudflare server to view live visitor logs.
                      </p>
                    ) : null}
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={loggingIn || staticHostMode}
                    >
                      <Lock className="mr-1.5 size-4" />
                      {loggingIn ? "Signing in..." : "Sign in"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-8">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-4 shadow-card">
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="font-medium text-foreground">
                      Signed in as <span className="text-primary">{adminUser}</span>
                    </span>
                    <Badge variant="outline" className="gap-1.5">
                      <Mail className="size-3.5 text-primary" />
                      Linked Gmail: {school.queryGmail}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => void loadDashboard()}
                      disabled={loadingData}
                    >
                      <RefreshCw className={`mr-1.5 size-4 ${loadingData ? "animate-spin" : ""}`} />
                      Refresh
                    </Button>
                    <Button variant="secondary" size="sm" onClick={() => void handleLogout()}>
                      <LogOut className="mr-1.5 size-4" />
                      Sign out
                    </Button>
                  </div>
                </div>

                <Card className="border-border shadow-card">
                  <CardContent className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <KeyRound className="size-4 text-primary" />
                        <h2 className="font-display text-base font-bold">
                          Web3Forms Gmail Link ({school.queryGmail})
                        </h2>
                        {dashboard?.summary.web3formsConfigured ? (
                          <Badge className="bg-leaf text-leaf-foreground hover:bg-leaf/90">
                            Connected ({dashboard.summary.web3formsKeyMasked})
                          </Badge>
                        ) : (
                          <Badge className="bg-gold text-gold-foreground hover:bg-gold/90">
                            Access Key Required
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Get a free Access Key at Web3Forms using{" "}
                        <span className="font-medium text-foreground">{school.queryGmail}</span> and
                        paste it here so Contact Us &amp; popup queries arrive directly in Gmail.
                      </p>
                    </div>

                    <form
                      onSubmit={handleSaveWeb3Key}
                      className="flex flex-wrap items-center gap-2 lg:shrink-0"
                    >
                      <Button asChild type="button" variant="outline" size="sm">
                        <a
                          href="https://web3forms.com/#start"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Get Key <ExternalLink className="ml-1 size-3.5" />
                        </a>
                      </Button>
                      <Input
                        value={web3KeyInput}
                        onChange={(e) => setWeb3KeyInput(e.target.value)}
                        placeholder={
                          dashboard?.summary.web3formsConfigured
                            ? "Paste new key to replace"
                            : "Paste Web3Forms access key"
                        }
                        className="w-60"
                      />
                      <Button type="submit" size="sm" disabled={savingKey || !web3KeyInput.trim()}>
                        {savingKey ? "Saving..." : "Save Key"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <Card className="border-border/80 shadow-card">
                    <CardContent className="flex items-center justify-between p-5">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          Total Visits
                        </p>
                        <p className="mt-1 font-display text-2xl font-bold">
                          {dashboard?.summary.totalVisits ?? 0}
                        </p>
                      </div>
                      <span className="inline-flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                        <Eye className="size-5" />
                      </span>
                    </CardContent>
                  </Card>

                  <Card className="border-border/80 shadow-card">
                    <CardContent className="flex items-center justify-between p-5">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          Unique Visitors
                        </p>
                        <p className="mt-1 font-display text-2xl font-bold">
                          {dashboard?.summary.uniqueSessions ?? 0}
                        </p>
                      </div>
                      <span className="inline-flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                        <Users className="size-5" />
                      </span>
                    </CardContent>
                  </Card>

                  <Card className="border-border/80 shadow-card">
                    <CardContent className="flex items-center justify-between p-5">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          Today&apos;s Visits
                        </p>
                        <p className="mt-1 font-display text-2xl font-bold">
                          {dashboard?.summary.todayVisits ?? 0}
                        </p>
                      </div>
                      <span className="inline-flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                        <Activity className="size-5" />
                      </span>
                    </CardContent>
                  </Card>

                  <Card className="border-border/80 shadow-card">
                    <CardContent className="flex items-center justify-between p-5">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          Contact Enquiries
                        </p>
                        <p className="mt-1 font-display text-2xl font-bold">
                          {dashboard?.summary.totalEnquiries ?? 0}
                        </p>
                      </div>
                      <span className="inline-flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                        <MessageSquare className="size-5" />
                      </span>
                    </CardContent>
                  </Card>
                </div>

                <Tabs defaultValue="visits" className="space-y-4">
                  <TabsList>
                    <TabsTrigger value="visits">
                      Website Visitors ({dashboard?.visits.length ?? 0})
                    </TabsTrigger>
                    <TabsTrigger value="enquiries">
                      Contact Enquiries ({dashboard?.enquiries.length ?? 0})
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="visits" className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="relative w-full max-w-sm">
                        <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
                        <Input
                          value={visitQuery}
                          onChange={(e) => setVisitQuery(e.target.value)}
                          placeholder="Search page, device, browser, or IP..."
                          className="pl-9"
                        />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleExportVisitsCsv}
                          disabled={!dashboard || dashboard.visits.length === 0}
                        >
                          <Download className="mr-1.5 size-4" />
                          Export CSV
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => void handleClear("visits")}
                          disabled={!dashboard || dashboard.visits.length === 0}
                        >
                          <Trash2 className="mr-1.5 size-4" />
                          Clear visits
                        </Button>
                      </div>
                    </div>

                    <Card className="border-border shadow-card">
                      <CardContent className="p-0">
                        {filteredVisits.length === 0 ? (
                          <div className="p-10 text-center text-sm text-muted-foreground">
                            No visitor records yet. Any person opening the website will appear here.
                          </div>
                        ) : (
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead className="px-4">Date &amp; Time</TableHead>
                                <TableHead className="px-4">Page Visited</TableHead>
                                <TableHead className="px-4">Device / Browser</TableHead>
                                <TableHead className="px-4">Referrer</TableHead>
                                <TableHead className="px-4">IP / Session</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {filteredVisits.map((v) => (
                                <TableRow key={v.id}>
                                  <TableCell className="whitespace-nowrap px-4 text-xs text-muted-foreground">
                                    {formatTimestamp(v.visitedAt)}
                                  </TableCell>
                                  <TableCell className="px-4 font-medium">{v.path}</TableCell>
                                  <TableCell className="px-4 text-xs">
                                    {v.device} · {v.browser}
                                    {v.screen ? (
                                      <span className="ml-1.5 text-muted-foreground">
                                        ({v.screen})
                                      </span>
                                    ) : null}
                                  </TableCell>
                                  <TableCell className="max-w-[200px] truncate px-4 text-xs text-muted-foreground">
                                    {v.referrer}
                                  </TableCell>
                                  <TableCell className="px-4 text-xs text-muted-foreground">
                                    <div>{v.ip}</div>
                                    <div className="font-mono text-[11px] opacity-75">
                                      {v.sessionId.slice(0, 12)}
                                    </div>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="enquiries" className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="relative w-full max-w-sm">
                        <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
                        <Input
                          value={enquiryQuery}
                          onChange={(e) => setEnquiryQuery(e.target.value)}
                          placeholder="Search name, phone, class, or message..."
                          className="pl-9"
                        />
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => void handleClear("enquiries")}
                        disabled={!dashboard || dashboard.enquiries.length === 0}
                      >
                        <Trash2 className="mr-1.5 size-4" />
                        Clear enquiries
                      </Button>
                    </div>

                    {filteredEnquiries.length === 0 ? (
                      <Card className="border-border shadow-card">
                        <CardContent className="p-10 text-center text-sm text-muted-foreground">
                          No enquiries submitted yet. Queries from the Contact Us page and 5-second
                          popup appear here and forward to {school.queryGmail}.
                        </CardContent>
                      </Card>
                    ) : (
                      <div className="grid gap-4">
                        {filteredEnquiries.map((item) => (
                          <Card key={item.id} className="border-border shadow-card">
                            <CardContent className="space-y-3 p-5">
                              <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                  <h3 className="font-display text-base font-bold text-foreground">
                                    {item.name}
                                  </h3>
                                  <p className="mt-0.5 text-xs text-muted-foreground">
                                    {formatTimestamp(item.submittedAt)} ·{" "}
                                    {item.source === "popup"
                                      ? "5s Visitor Popup"
                                      : "Contact Us Page"}
                                    {item.grade ? ` · Class: ${item.grade}` : ""}
                                  </p>
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                  {getEmailStatusBadge(item.emailStatus)}
                                  <Button asChild variant="outline" size="sm">
                                    <a href={`tel:${item.phone}`}>
                                      <Phone className="mr-1 size-3.5" />
                                      {item.phone}
                                    </a>
                                  </Button>
                                </div>
                              </div>
                              <p className="rounded-lg bg-secondary/60 p-3 text-sm text-foreground">
                                {item.message || "No message entered."}
                              </p>
                              {item.emailStatusNote ? (
                                <p className="text-xs text-muted-foreground">
                                  {item.emailStatusNote}
                                </p>
                              ) : null}
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                  </TabsContent>
                </Tabs>
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
