import { createFileRoute } from "@tanstack/react-router";
import { Target, Eye, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero, SectionHeading, Prose } from "@/components/page-parts";
import { Card, CardContent } from "@/components/ui/card";
import { school } from "@/lib/school";
import morningAssembly from "@/assets/morning-assembly.jpg";
import teachingStaff from "@/assets/teaching-staff.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About SSS Vidhayalam | Our Story & Values" },
      {
        name: "description",
        content:
          "Learn about SSS Vidhayalam, G. Yendada — founded in 2011, our vision, mission, values and the teaching team behind Nursery to Class 10.",
      },
      { property: "og:title", content: "About SSS Vidhayalam | Our Story & Values" },
      {
        property: "og:description",
        content:
          "Founded in 2011 in G. Yendada, Visakhapatnam. Read about our vision, mission and the values that guide daily school life.",
      },
    ],
  }),
  component: About,
});

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To give every child a strong academic foundation and the confidence to use it — through patient teaching, regular practice and honest feedback to parents.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "To be the school families in Yendada trust for a complete education: sound knowledge, good character and a sense of responsibility towards others.",
  },
  {
    icon: Sparkles,
    title: "Our Values",
    text: "Discipline without fear, curiosity without pressure, and respect for every student, teacher and parent who is part of our school.",
  },
];

const milestones = [
  { year: "2011", text: "SSS Vidhayalam opens its doors in G. Yendada with pre-primary classes." },
  {
    year: "2014",
    text: "Primary section completed up to Class 5 with dedicated subject teachers.",
  },
  { year: "2018", text: "High school sections introduced along with science and computer labs." },
  {
    year: "Today",
    text: "A full Nursery to Class 10 school serving families across Yendada and VSP.",
  },
];

function About() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="About us"
          title="Fifteen years of teaching the children of Yendada"
          description={`${school.fullName} was established in ${school.established} with a simple belief — that a child learns best in a place where teachers have the time to notice them.`}
        />

        <section className="section-pad">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
            <img
              src={morningAssembly}
              alt="Students gathered for morning assembly at the SSS Vidhayalam campus"
              width={1600}
              height={1008}
              loading="lazy"
              className="shadow-card w-full rounded-2xl object-cover"
            />
            <div>
              <SectionHeading
                eyebrow="Our story"
                title="A neighbourhood school with serious academics"
              />
              <div className="mt-6">
                <Prose>
                  <p>
                    We began in {school.established} as a small pre-primary school near GITAM
                    University. As our first batch of children grew, so did the school — section by
                    section, until Class 10.
                  </p>
                  <p>
                    That slow growth shaped how we work. Class sizes stay manageable, teachers
                    handle subjects they love, and parents can speak to a teacher the same week they
                    have a concern. Progress is tracked through continuous assessment rather than a
                    single yearly exam.
                  </p>
                  <p>
                    Alongside academics, children take part in art, music, dance, sports, annual day
                    and community activities — because confidence is built on a stage and a
                    playground as much as in a classroom.
                  </p>
                </Prose>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad bg-secondary/50">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="What guides us"
              title="Mission, vision and values"
              align="center"
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {pillars.map((p) => (
                <Card key={p.title} className="shadow-card border-border/70 bg-card">
                  <CardContent className="p-7">
                    <span className="inline-flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <p.icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading eyebrow="Milestones" title="How the school grew" />
              <ol className="mt-8 space-y-6 border-l-2 border-border pl-6">
                {milestones.map((m) => (
                  <li key={m.year} className="relative">
                    <span className="absolute -left-[31px] top-1.5 size-3 rounded-full bg-primary" />
                    <p className="font-display text-base font-bold text-primary">{m.year}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <img
                src={teachingStaff}
                alt="The teaching staff and leadership of SSS Vidhayalam"
                width={1200}
                height={900}
                loading="lazy"
                className="shadow-card w-full rounded-2xl object-cover"
              />
              <div className="mt-6 rounded-xl border border-border bg-accent/50 p-6">
                <h3 className="font-display text-base font-bold">Our teachers</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Our team includes trained pre-primary teachers, graduate primary teachers and
                  experienced subject specialists for high school — supported by regular in-house
                  training and shared lesson planning.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
