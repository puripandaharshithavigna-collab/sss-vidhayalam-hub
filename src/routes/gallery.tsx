import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import christmasCelebration from "@/assets/christmas-celebration.jpg";
import fieldTrip from "@/assets/field-trip.jpg";
import independenceKids from "@/assets/independence-kids.jpg";
import janmashtami from "@/assets/janmashtami-celebration.jpg";
import morningAssembly from "@/assets/morning-assembly.jpg";
import scienceExhibition from "@/assets/science-exhibition.jpg";
import teachingStaff from "@/assets/teaching-staff.jpg";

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

const photos: { src: string; alt: string; caption: string; category: Exclude<Category, "All"> }[] =
  [
    {
      src: morningAssembly,
      alt: "Students lined up on campus taking the morning assembly pledge",
      caption: "Morning assembly & pledge",
      category: "Campus",
    },
    {
      src: teachingStaff,
      alt: "Teaching staff and leadership team standing together on campus",
      caption: "Our teaching staff",
      category: "Campus",
    },
    {
      src: scienceExhibition,
      alt: "Students presenting science and craft models at the school exhibition",
      caption: "Science & project exhibition",
      category: "Classrooms",
    },
    {
      src: christmasCelebration,
      alt: "Teachers and students celebrating Christmas in the classroom",
      caption: "Christmas celebration in class",
      category: "Classrooms",
    },
    {
      src: independenceKids,
      alt: "Pre-primary children in tricolour attire for Independence Day celebrations",
      caption: "Independence Day celebration",
      category: "Activities",
    },
    {
      src: janmashtami,
      alt: "Students dressed as Krishna and Radha with teachers for Janmashtami",
      caption: "Janmashtami celebration",
      category: "Activities",
    },
    {
      src: fieldTrip,
      alt: "High school students and teachers visiting a historical site on a field trip",
      caption: "Educational field trip",
      category: "Activities",
    },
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
