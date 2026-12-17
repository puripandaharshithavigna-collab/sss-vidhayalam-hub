import { useRouterState } from "@tanstack/react-router";
import { Mail, Phone, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendContactEnquiry } from "@/lib/contact-submit";
import { school, stages } from "@/lib/school";

const POPUP_DISMISSED_KEY = "sss_contact_popup_dismissed";
const POPUP_DELAY_MS = 5000;

export function ContactPopup() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [grade, setGrade] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (pathname === "/contact" || pathname.startsWith("/admin")) {
      return;
    }

    try {
      if (sessionStorage.getItem(POPUP_DISMISSED_KEY) === "1") {
        return;
      }
    } catch {
      // Ignore storage errors
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, POPUP_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [pathname]);

  const markDismissed = () => {
    try {
      sessionStorage.setItem(POPUP_DISMISSED_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      markDismissed();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const result = await sendContactEnquiry({
        name,
        phone,
        grade,
        message,
        source: "popup",
      });
      toast.success(result.userMessage);
      setName("");
      setPhone("");
      setGrade("");
      setMessage("");
      markDismissed();
      setOpen(false);
    } catch {
      toast.error("Could not submit enquiry. Please try again or call the school office.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto border-border bg-card p-6 sm:max-w-lg sm:rounded-2xl">
        <DialogHeader>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Contact Us · {school.name}
          </p>
          <DialogTitle className="font-display text-2xl font-bold text-foreground">
            Have a question? We would love to help
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Send your admission or school enquiry below and our school office will get back to you.
          </DialogDescription>
        </DialogHeader>

        <form className="mt-2 space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <Label htmlFor="popup-name">Parent / guardian name</Label>
            <Input
              id="popup-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="popup-phone">Phone number</Label>
              <Input
                id="popup-phone"
                required
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="popup-grade">Class of interest</Label>
              <select
                id="popup-grade"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="">Select</option>
                {stages.flatMap((s) =>
                  s.classes.split(" · ").map((c) => (
                    <option key={`popup-${s.id}-${c}`} value={c}>
                      {c}
                    </option>
                  )),
                )}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="popup-message">Your message</Label>
            <Textarea
              id="popup-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what you would like to know"
            />
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            <Send className="mr-1 size-4" />
            {submitting ? "Sending enquiry..." : "Send enquiry"}
          </Button>
        </form>

        <div className="mt-1 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
          <a
            href={school.phoneHref}
            className="inline-flex items-center gap-1.5 hover:text-primary"
          >
            <Phone className="size-3.5 text-primary" aria-hidden="true" />
            {school.phone}
          </a>
          <a
            href={`mailto:${school.email}`}
            className="inline-flex items-center gap-1.5 break-all hover:text-primary"
          >
            <Mail className="size-3.5 text-primary" aria-hidden="true" />
            {school.email}
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
