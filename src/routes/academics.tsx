import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock, ClipboardList, GraduationCap } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero, SectionHeading } from "@/components/page-parts";
import { Card, CardContent } from "@/components/ui/card";
import { stages } from "@/lib/school";
import independenceKids from "@/assets/independence-kids.jpg";
import morningAssembly from "@/assets/morning-assembly.jpg";
import scienceExhibition from "@/assets/science-exhibition.jpg";
import fieldTrip from "@/assets/field-trip.jpg";

export const Route = createFileRoute("/academics")({
  head: () => ({
    meta: [
      { title: "Academics | Nursery to Class 10 at SSS Vidhayalam" },
      {
        name: "description",
        content:
          "Curriculum at SSS Vidhayalam: pre-primary (Nursery, LKG, UKG), primary (Classes 1-5) and high school (Classes 6-10) with subjects, assessment and school timings.",
      },
      { property: "og:title", content: "Academics | Nursery to Class 10 at SSS Vidhayalam" },
      {
        property: "og:description",
        content:
          "Stage-wise curriculum, subjects, assessment pattern and daily timetable for pre-primary, primary and high school students.",
      },
    ],
  }),
  component: Academics,
});

const stageImages: Record<string, { src: string; alt: string }> = {
  "pre-primary": {
    src: independenceKids,
    alt: "Pre-primary students dressed for Independence Day celebrations at SSS Vidhayalam",
  },
  primary: {
    src: morningAssembly,
    alt: "Students lined up in uniform during morning assembly",
  },
  "high-school": {
    src: scienceExhibition,
    alt: "High school students presenting project models at the school exhibition",
  },
};

const approach = [
  {
    icon: ClipboardList,
    title: "Continuous assessment",
    text: "Slip tests, unit tests and term exams — with a written progress report shared with parents each term.",
  },
  {
    icon: Clock,
    title: "Structured day",
    text: "Eight periods with fixed slots for library, computers, games and activity so nothing gets squeezed out.",
  },
  {
    icon: GraduationCap,
    title: "Board readiness",
    text: "Class 9 and 10 follow a revision calendar with pre-final exams and doubt-clearing sessions.",
  },
];

function Academics() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Academics"
          title="A curriculum that builds, year after year"
          description="English medium teaching from Nursery to Class 10, with subject specialists, practical work and steady assessment at every stage."
        />

        <section className="section-pad">
          <div className="mx-auto max-w-6xl space-y-16 px-6">
            {stages.map((stage, i) => {
              const img = stageImages[stage.id]!;
              return (
                <div
                  key={stage.id}
                  className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 === 1 ? "lg:[&>figure]:order-first" : ""}`}
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                      {stage.ages}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold md:text-3xl">{stage.name}</h2>
                    <p className="mt-1 text-sm font-semibold text-foreground/80">{stage.classes}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {stage.summary}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {stage.points.map((point) => (
                        <li key={point} className="flex gap-3 text-sm">
                          <Check className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden="true" />
                          <span className="text-muted-foreground">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <figure>
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={1200}
                      height={900}
                      loading="lazy"
                      className="shadow-card w-full rounded-2xl object-cover"
                    />
                  </figure>
                </div>
              );
            })}
          </div>
        </section>

        <section className="section-pad bg-secondary/50">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Our approach"
              title="How learning is tracked and supported"
              align="center"
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {approach.map((a) => (
                <Card key={a.title} className="shadow-card border-border/70 bg-card">
                  <CardContent className="p-7">
                    <span className="inline-flex size-11 items-center justify-center rounded-lg bg-sky text-sky-foreground">
                      <a.icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold">{a.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
            <img
              src={fieldTrip}
              alt="Students and teachers on a school educational field trip"
              width={1200}
              height={900}
              loading="lazy"
              className="shadow-card w-full rounded-2xl object-cover"
            />
            <div>
              <SectionHeading
                eyebrow="Beyond the syllabus"
                title="Co-curricular life"
                description="Every week includes time away from the textbook — because school should also teach children how to work together, perform and compete fairly."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Art & craft",
                  "Music and dance",
                  "Yoga & physical education",
                  "Elocution and quiz",
                  "Annual day & sports day",
                  "Field trips and celebrations",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
