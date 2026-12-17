import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import logo from "@/assets/sss-logo.jpg";
import { navLinks, school, stages } from "@/lib/school";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-secondary/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.3fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt=""
              width={48}
              height={48}
              className="size-12 rounded-full object-cover"
            />
            <span className="font-display text-lg font-bold text-primary">{school.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {school.fullName} has been nurturing children of Yendada and Visakhapatnam since{" "}
            {school.established} — from Nursery through Class 10.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground">
            Explore
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            {stages.map((s) => s.classes).join(" · ")}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground">
            Reach us
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{school.address}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={school.phoneHref} className="hover:text-primary">
                {school.phone}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={`mailto:${school.email}`} className="break-all hover:text-primary">
                {school.email}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{school.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/70 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {school.fullName}, G. Yendada, VSP-45. All rights reserved.{" "}
        <span aria-hidden="true">·</span>{" "}
        <Link
          to="/admin"
          className="underline-offset-4 transition-colors hover:text-primary hover:underline"
        >
          Admin Login
        </Link>
      </div>
    </footer>
  );
}
