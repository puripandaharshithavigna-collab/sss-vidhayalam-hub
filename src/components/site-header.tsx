import { Link } from "@tanstack/react-router";
import { Menu, Mail, Phone } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/sss-logo.jpg";
import { navLinks, school } from "@/lib/school";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur">
      <div className="crest-gradient hidden text-primary-foreground md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-2 text-xs">
          <p className="tracking-wide">
            Established {school.established} · G. Yendada, Visakhapatnam
          </p>
          <div className="flex items-center gap-5">
            <a href={school.phoneHref} className="inline-flex items-center gap-1.5 hover:underline">
              <Phone className="size-3.5" aria-hidden="true" /> {school.phone}
            </a>
            <a
              href={`mailto:${school.email}`}
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <Mail className="size-3.5" aria-hidden="true" /> {school.email}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt={`${school.name} crest`}
            width={52}
            height={52}
            className="size-13 shrink-0 rounded-full object-cover"
          />
          <span className="leading-tight">
            <span className="block font-display text-base font-bold text-primary sm:text-lg">
              {school.name}
            </span>
            <span className="block text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Nursery to Class 10
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground [&.active]:bg-accent [&.active]:text-accent-foreground"
              activeOptions={{ exact: link.to === "/" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to="/admissions">Apply Now</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <nav className="mt-10 flex flex-col gap-1" aria-label="Mobile">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-3 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground [&.active]:bg-accent [&.active]:text-accent-foreground"
                    activeOptions={{ exact: link.to === "/" }}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
