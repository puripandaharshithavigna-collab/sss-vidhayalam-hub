import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import campus from "@/assets/campus.jpg";
import classroom from "@/assets/classroom.jpg";
import preprimary from "@/assets/preprimary.jpg";
import lab from "@/assets/lab.jpg";
import sports from "@/assets/sports.jpg";
import culture from "@/assets/culture.jpg";
import library from "@/assets/library.jpg";
import computers from "@/assets/computers.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Life at SSS Vidhayalam" },
      {
        name: "description",
        content:
          "Photo gallery of SSS Vidhayalam, G. Yendada — classrooms, science and computer labs, library, sports day and annual day celebrations.",
      },
      { property: "og:title", content: "Gallery | Life at SSS Vidhayalam" },
      {
        property: "og:description",
        content:
          "Classrooms, laboratories, library, playground and cultural events at our Nursery to Class 10 school in Visakhapatnam.",
      },
    ],
  }),
  component: Gallery,
});

type Category = "All" | "Campus" | "Classrooms" | "Activities";

const photos: { src: string; alt: string; caption: string; category: Exclude<Category, "All"> }[] = [
  { src: campus, alt: "The school building with palm trees and open grounds", caption: "Our campus", category: "Campus" },
  { src: library, alt: "Students reading books in the school library", caption: "Library & reading room", category: "Campus" },
  { src: computers, alt: "Students at desktop computers in the computer lab", caption: "Computer laboratory", category: "Campus" },
  { src: classroom, alt: "Primary students smiling at their desks", caption: "Primary classroom", category: "Classrooms" },
  { src: preprimary, alt: "Pre-primary children playing with colourful blocks", caption: "Pre-primary activity time", category: "Classrooms" },
  { src: lab, alt: "High school students using microscopes", caption: "Science practicals", category: "Classrooms" },
  { src: sports, alt: "Children running a race on the playground", caption: "Sports day", category: "Activities" },
  { src: culture, alt: "Students performing a classical dance on stage", caption: "Annual day performance", category: "Activities" },
];

const categories: Category[] = ["All", "Campus", "Classrooms", "Activities"];

function Gallery() {
  const [active, setActive] = useState<Category>("All");
  const [open, setOpen] = useState<number | null>(null);
  const visible = active === "All" ? photos : photos.filter((p) => p.category === active);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Gallery"
          title="A look inside our school"
          description="Classrooms, laboratories, the library and the celebrations that make up an ordinary week at SSS Vidhayalam."
        />

        <section className="section-pad">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <Button
                  key={c}
                  size="sm"
                  variant={active === c ? "default" : "outline"}
                  onClick={() => setActive(c)}
                >
                  {c}
                </Button>
              ))}
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((photo) => {
                const index = photos.indexOf(photo);
                return (
                  <button
                    key={photo.caption}
                    type="button"
                    onClick={() => setOpen(index)}
                    className="shadow-card group overflow-hidden rounded-xl border border-border bg-card text-left transition-shadow hover:shadow-lift"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={1200}
                      height={900}
                      loading="lazy"
                      className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="block px-4 py-3 text-sm font-medium">{photo.caption}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <Dialog open={open !== null} onOpenChange={() => setOpen(null)}>
          <DialogContent className="max-w-3xl p-2">
            {open !== null ? (
              <>
                <DialogTitle className="sr-only">{photos[open]!.caption}</DialogTitle>
                <img
                  src={photos[open]!.src}
                  alt={photos[open]!.alt}
                  width={1200}
                  height={900}
                  className="w-full rounded-lg object-contain"
                />
                <p className="px-2 py-2 text-center text-sm text-muted-foreground">
                  {photos[open]!.caption}
                </p>
              </>
            ) : null}
          </DialogContent>
        </Dialog>
      </main>
      <SiteFooter />
    </div>
  );
}
