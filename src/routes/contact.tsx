import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Clock, Send } from "lucide-react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero, SectionHeading } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendContactEnquiry } from "@/lib/contact-submit";
import { school, stages } from "@/lib/school";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact SSS Vidhayalam | G. Yendada, Visakhapatnam" },
      {
        name: "description",
        content:
          "Contact SSS Vidhayalam: D.No. 5-43, Gitam University, G. Yendada, Visakhapatnam 530045. Phone 8121161680, email suryakala2304@gmail.com.",
      },
      { property: "og:title", content: "Contact SSS Vidhayalam | G. Yendada, Visakhapatnam" },
      {
        property: "og:description",
        content:
          "Address, phone, email, school hours and directions to SSS Vidhayalam near GITAM University, Yendada.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [grade, setGrade] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const result = await sendContactEnquiry({
        name,
        phone,
        grade,
        message,
        source: "contact-page",
      });
      toast.success(result.userMessage);
      setName("");
      setPhone("");
      setGrade("");
      setMessage("");
    } catch {
      toast.error("Could not send enquiry right now. Please try again or call the school office.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Contact us"
          title="We would be glad to hear from you"
          description="Call the office, send an email, or fill in the enquiry form and we will get back to you."
        />

        <section className="section-pad">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <SectionHeading eyebrow="School office" title="Address & timings" />
              <ul className="mt-8 space-y-5 text-sm">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-muted-foreground">{school.address}</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <a href={school.phoneHref} className="font-medium hover:text-primary">
                    {school.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <a
                    href={`mailto:${school.email}`}
                    className="break-all font-medium hover:text-primary"
                  >
                    {school.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-muted-foreground">{school.hours}</span>
                </li>
              </ul>

              <div className="mt-8 overflow-hidden rounded-xl border border-border">
                <iframe
                  title="Map showing the location of SSS Vidhayalam in G. Yendada, Visakhapatnam"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(school.mapQuery)}&output=embed`}
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="shadow-card rounded-2xl border border-border bg-card p-7 md:p-9">
              <SectionHeading eyebrow="Enquiry form" title="Send us a message" />
              <form className="mt-8 space-y-5" onSubmit={submit}>
                <div className="space-y-2">
                  <Label htmlFor="name">Parent / guardian name</Label>
                  <Input
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                  />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone number</Label>
                    <Input
                      id="phone"
                      required
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="grade">Class of interest</Label>
                    <select
                      id="grade"
                      value={grade}
                      onChange={(e) => setGrade(e.target.value)}
                      className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <option value="">Select</option>
                      {stages.flatMap((s) =>
                        s.classes.split(" · ").map((c) => (
                          <option key={`${s.id}-${c}`} value={c}>
                            {c}
                          </option>
                        )),
                      )}
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Your message</Label>
                  <Textarea
                    id="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you would like to know"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                  <Send className="mr-1 size-4" />{" "}
                  {submitting ? "Sending enquiry..." : "Send enquiry"}
                </Button>
                <p className="text-xs text-muted-foreground">
                  Your enquiry is sent directly to the school office and we will get back to you
                  shortly.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
