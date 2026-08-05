import { createFileRoute } from "@tanstack/react-router";
import { FileText, Phone, Mail } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero, SectionHeading } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { school, stages } from "@/lib/school";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [
      { title: "Admissions | SSS Vidhayalam, G. Yendada" },
      {
        name: "description",
        content:
          "Admission process, age criteria and documents required for Nursery to Class 10 at SSS Vidhayalam, G. Yendada, Visakhapatnam. Call 8121161680.",
      },
      { property: "og:title", content: "Admissions | SSS Vidhayalam, G. Yendada" },
      {
        property: "og:description",
        content:
          "Simple four-step admission process for pre-primary, primary and high school. Enquire by phone or email.",
      },
    ],
  }),
  component: Admissions,
});

const steps = [
  { n: "01", title: "Enquire", text: "Call or email the school office to check seat availability in the class you need." },
  { n: "02", title: "Visit the campus", text: "Meet the principal, see the classrooms and discuss your child's needs." },
  { n: "03", title: "Submit the form", text: "Collect and submit the application form along with the required documents." },
  { n: "04", title: "Interaction & confirmation", text: "A short interaction with the child, followed by fee payment and confirmation." },
];

const documents = [
  "Birth certificate (photocopy)",
  "Aadhaar card of the child and parents",
  "Transfer certificate from the previous school (Class 1 and above)",
  "Previous year's report card / marks memo",
  "Four recent passport-size photographs",
  "Residential proof",
];

const faqs = [
  {
    q: "What is the minimum age for Nursery?",
    a: "Children who have completed 3 years by the start of the academic year are eligible for Nursery. LKG requires 4 years and UKG 5 years completed.",
  },
  {
    q: "Which classes are offered?",
    a: `${stages.map((s) => `${s.name} (${s.classes})`).join(", ")} — a complete Nursery to Class 10 school.`,
  },
  {
    q: "When does the academic year begin?",
    a: "The academic year starts in June. Admissions usually open from February, and mid-year admissions are considered if seats are available.",
  },
  {
    q: "Is there an entrance test?",
    a: "There is no written test for pre-primary. For Classes 1 to 10 we hold a short interaction or level check to place the child correctly and plan any support needed.",
  },
  {
    q: "How can I get the fee structure?",
    a: `Fee details are shared at the school office and on request. Please call ${school.phone} or write to ${school.email}.`,
  },
];

function Admissions() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Admissions"
          title="Admissions open for Nursery to Class 10"
          description="A short, straightforward process — an enquiry, a campus visit, the application form, and a friendly interaction with your child."
        />

        <section className="section-pad">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading eyebrow="Process" title="Four simple steps" align="center" />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => (
                <Card key={s.n} className="shadow-card border-border/70">
                  <CardContent className="p-6">
                    <p className="font-display text-2xl font-bold text-gold">{s.n}</p>
                    <h3 className="mt-3 text-base font-bold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad bg-secondary/50">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1fr]">
            <div>
              <SectionHeading
                eyebrow="Checklist"
                title="Documents required"
                description="Please bring photocopies along with the originals for verification."
              />
              <ul className="mt-8 space-y-3">
                {documents.map((d) => (
                  <li key={d} className="flex gap-3 rounded-lg bg-card px-4 py-3 text-sm">
                    <FileText className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="text-muted-foreground">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading eyebrow="Age criteria" title="Class-wise eligibility" />
              <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card">
                <table className="w-full text-sm">
                  <thead className="bg-accent text-accent-foreground">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Stage</th>
                      <th className="px-4 py-3 text-left font-semibold">Classes</th>
                      <th className="px-4 py-3 text-left font-semibold">Age</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stages.map((s) => (
                      <tr key={s.id} className="border-t border-border">
                        <td className="px-4 py-3 font-medium">{s.name}</td>
                        <td className="px-4 py-3 text-muted-foreground">{s.classes}</td>
                        <td className="px-4 py-3 text-muted-foreground">{s.ages}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-8 rounded-xl border border-border bg-card p-6">
                <h3 className="font-display text-base font-bold">Enquire directly</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Our office is open {school.hours}.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button asChild>
                    <a href={school.phoneHref}>
                      <Phone className="mr-1 size-4" /> {school.phone}
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={`mailto:${school.email}`}>
                      <Mail className="mr-1 size-4" /> Email us
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="mx-auto max-w-3xl px-6">
            <SectionHeading eyebrow="FAQ" title="Questions parents ask us" align="center" />
            <Accordion type="single" collapsible className="mt-10">
              {faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger className="text-left text-base font-semibold">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
