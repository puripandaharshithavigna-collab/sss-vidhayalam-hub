import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  HeartHandshake,
  Palette,
  Trophy,
  Users,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SectionHeading } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { school, stages } from "@/lib/school";
import logo from "@/assets/sss-logo.jpg";
import morningAssembly from "@/assets/morning-assembly.jpg";
import independenceKids from "@/assets/independence-kids.jpg";
import scienceExhibition from "@/assets/science-exhibition.jpg";
import janmashtami from "@/assets/janmashtami-celebration.jpg";
import fieldTrip from "@/assets/field-trip.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SSS Vidhayalam | School in G. Yendada, Visakhapatnam" },
      {
        name: "description",
        content:
          "SSS Vidhayalam, G. Yendada, Visakhapatnam — English medium school since 2011 offering Nursery to Class 10 with caring teachers and strong academics.",
      },
      { property: "og:title", content: "SSS Vidhayalam | Nursery to Class 10, Visakhapatnam" },
      {
        property: "og:description",
        content:
          "Established 2011 near GITAM University, Yendada. Pre-primary, primary and high school education built on care, discipline and academic strength.",
      },
    ],
  }),
  component: Home,
});

const highlights = [
  {
    icon: Users,
    title: "Small, attentive classes",
    text: "Teachers know every child by name and track progress individually.",
  },
  {
    icon: BookOpen,
    title: "Nursery to Class 10",
    text: "One continuous, well-planned journey from first rhymes to board exams.",
  },
  {
    icon: FlaskConical,
    title: "Practical learning",
    text: "Science, computer and activity periods that make concepts stick.",
  },
  {
    icon: HeartHandshake,
    title: "Values first",
    text: "Discipline, respect and responsibility woven into daily school life.",
  },
];

const facilities = [
  {
    icon: FlaskConical,
    title: "Science Laboratory",
    text: "Hands-on physics, chemistry and biology practicals.",
  },
  {
    icon: BookOpen,
    title: "Library & Reading Room",
    text: "Age-wise books with a dedicated weekly reading period.",
  },
  {
    icon: Palette,
    title: "Art, Music & Dance",
    text: "Creative periods and an annual day on the school stage.",
  },
  {
    icon: Trophy,
    title: "Sports & Games",
    text: "Daily play, athletics and inter-house competitions.",
  },
];

const galleryPeek = [
  { src: morningAssembly, alt: "Students lined up for the morning assembly on campus" },
  { src: independenceKids, alt: "Pre-primary children in Independence Day tricolour attire" },
  { src: scienceExhibition, alt: "Students presenting models at the school science exhibition" },
  { src: janmashtami, alt: "Students and teachers celebrating Janmashtami on campus" },
];

function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="crest-gradient relative overflow-hidden text-primary-foreground">
          <img
            src={morningAssembly}
            alt=""
            width={1600}
            height={1008}
            className="absolute inset-0 size-full object-cover opacity-20"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                Established {school.established}
              </p>
              <h1 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">
                A school where every child is known, guided and encouraged.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-primary-foreground/85 md:text-lg">
                {school.fullName} in G. Yendada, Visakhapatnam offers English medium education from
                Nursery through Class 10 — combining strong academics with the warmth of a
                neighbourhood school.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" variant="secondary">
                  <Link to="/admissions">
                    Admissions open <ArrowRight className="ml-1 size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <Link to="/about">About our school</Link>
                </Button>
              </div>
              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-primary-foreground/20 pt-6">
                {[
                  { k: "Since", v: String(school.established) },
                  { k: "Classes", v: "Nursery–10" },
                  { k: "Sections", v: "3 stages" },
                ].map((item) => (
                  <div key={item.k}>
                    <dt className="text-[11px] uppercase tracking-widest text-primary-foreground/70">
                      {item.k}
                    </dt>
                    <dd className="mt-1 font-display text-lg font-bold text-gold">{item.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="justify-self-center">
              <div className="rounded-full bg-primary-foreground/95 p-6 shadow-lift">
                <img
                  src={logo}
                  alt={`${school.name} school crest`}
                  width={240}
                  height={240}
                  className="size-44 rounded-full object-cover md:size-56"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="section-pad">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Why families choose us"
              title="Steady academics, genuine care"
              description="For more than a decade parents in Yendada have trusted us with the years that shape a child the most."
              align="center"
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map((item) => (
                <Card key={item.title} className="shadow-card border-border/70">
                  <CardContent className="p-6">
                    <span className="sun-gradient inline-flex size-11 items-center justify-center rounded-lg text-gold-foreground">
                      <item.icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stages */}
        <section className="section-pad bg-secondary/50">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Academics"
              title="Three stages, one continuous journey"
              description="Nursery to Class 10 under a single roof, so learning never has to restart at a new school."
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {stages.map((stage) => (
                <Card key={stage.id} className="shadow-card flex flex-col border-border/70 bg-card">
                  <CardContent className="flex flex-1 flex-col p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                      {stage.ages}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold">{stage.name}</h3>
                    <p className="mt-1 text-sm font-medium text-foreground/80">{stage.classes}</p>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {stage.summary}
                    </p>
                    <Link
                      to="/academics"
                      className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                    >
                      Curriculum details <ArrowRight className="size-4" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Facilities */}
        <section className="section-pad">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Campus & facilities"
                title="Everything a growing student needs"
                description="Clean classrooms, safe surroundings and dedicated spaces for science, reading, art and play."
              />
              <ul className="mt-8 space-y-5">
                {facilities.map((f) => (
                  <li key={f.title} className="flex gap-4">
                    <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                      <f.icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold">{f.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src={morningAssembly}
                alt="Students gathered for the morning assembly at SSS Vidhayalam"
                width={1200}
                height={900}
                loading="lazy"
                className="shadow-card col-span-2 h-56 w-full rounded-xl object-cover"
              />
              <img
                src={scienceExhibition}
                alt="Students presenting project models at the school exhibition"
                width={1200}
                height={900}
                loading="lazy"
                className="shadow-card h-40 w-full rounded-xl object-cover"
              />
              <img
                src={fieldTrip}
                alt="High school students and teachers on an educational field trip"
                width={1200}
                height={900}
                loading="lazy"
                className="shadow-card h-40 w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </section>

        {/* Gallery peek */}
        <section className="section-pad bg-secondary/50">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading eyebrow="Gallery" title="Moments from our school life" />
              <Button asChild variant="outline">
                <Link to="/gallery">View full gallery</Link>
              </Button>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {galleryPeek.map((img) => (
                <img
                  key={img.alt}
                  src={img.src}
                  alt={img.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="shadow-card h-52 w-full rounded-xl object-cover"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Contact strip */}
        <section className="crest-gradient text-primary-foreground">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-[1.1fr_1fr] md:items-center">
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">Visit us, or give us a call</h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-primary-foreground/85">
                We are happy to show you the classrooms and answer your questions about admission,
                fees and the daily timetable.
              </p>
              <Button asChild size="lg" variant="secondary" className="mt-6">
                <Link to="/contact">Contact the school</Link>
              </Button>
            </div>
            <ul className="space-y-3 text-sm text-primary-foreground/90">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                {school.address}
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={school.phoneHref} className="hover:underline">
                  {school.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${school.email}`} className="break-all hover:underline">
                  {school.email}
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
