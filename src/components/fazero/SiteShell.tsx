import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Brand } from "./Brand";
import { services, locations } from "@/lib/fazero-data";

const nav = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Portfolio", "/case-studies"],
  // ["Resources", "/resources"],
  ["Presence", "/presence"],
  ["Contact", "/contact"],
] as const;

const chromeFont = 'Inter, "Segoe UI", Arial, sans-serif';

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header
      id="top"
      className="site-header fixed inset-x-0 top-0 z-50"
      style={{ fontFamily: chromeFont }}
    >
      <div className="site-container site-header-inner flex items-center justify-between gap-5 font weight : 2 ">
        <Brand />

        <nav
  aria-label="Main navigation"
  className="site-header-nav hidden items-center gap-6 xl:flex"
>
  {nav.map(([label, to]) => (
    <Link
      key={to}
      to={to}
      activeProps={{ className: "text-primary" }}
className="site-header-nav-link nav-link whitespace-nowrap text-[14px] font-semibold tracking-[0.02em]"    >
      {label}
    </Link>
  ))}
</nav>

        <div className="ml-auto flex shrink-0 items-center gap-3">
          <Button
  asChild
  className="site-header-cta hidden h-11 rounded-md px-5 text-xs font-semibold shadow-none sm:inline-flex"
>
  <Link to="/contact">
    Book a consultation <ArrowUpRight className="size-4" />
  </Link>
</Button>

          <Button
            size="icon"
            variant="outline"
            className="size-10 rounded-md border-border bg-white/80 xl:hidden"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="max-h-[calc(100svh-70px)] overflow-y-auto border-t border-[#1B2D38]/10 bg-[#F4F6F4] px-5 pb-5 pt-2 shadow-lg xl:hidden"
          style={{ fontFamily: chromeFont }}
        >
          {nav.map(([label, to]) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              activeProps={{ className: "text-[#315C56]" }}
              className="flex items-center justify-between border-b border-[#1B2D38]/10 py-3.5 text-sm font-semibold text-[#1B2D38] transition-colors hover:text-[#315C56]"
            >
              <span>{label}</span>
              <ArrowUpRight className="size-4 text-[#557C76]" />
            </Link>
          ))}

          <Button
            asChild
            className="mt-4 h-11 w-full rounded-md bg-[#315C56] text-sm font-semibold text-white hover:bg-[#1B2D38]"
          >
            <Link to="/contact" onClick={() => setOpen(false)}>
              Book a consultation <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const marketItems = Object.entries(locations).map(
    ([slug, item]) => [item.name, `/locations/${slug}`] as const,
  );

  return (
    <footer className="site-footer" style={{ fontFamily: chromeFont }}>
      <div className="footer-topline" />
      <div className="site-container">
        {/* Compact brand and enquiry row */}
        <div className="flex flex-col gap-5 border-b border-white/15 py-7 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Brand light />
            <p className="max-w-lg text-[13px] leading-6 text-white/60">
              Strategy, marketing, technology and sales—connected around the
              outcomes that matter.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
            <span className="footer-kicker text-[11px] font-semibold">
              Have a growth challenge?
            </span>
            <Button
              asChild
              className="h-10 rounded-md bg-[#EAF0EE] px-4 text-xs font-semibold text-[#1B2D38] shadow-none hover:bg-white"
            >
              <Link to="/contact">
                Talk to our team <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Balanced information columns */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-7 py-8 sm:grid-cols-2 xl:grid-cols-[0.9fr_1.35fr_1.1fr_1.7fr] xl:gap-x-10">
          <div>
            <h2 className="footer-kicker text-[11px] font-semibold uppercase tracking-[0.08em]">
              Explore
            </h2>
            <div className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1">
              {nav.map(([label, to]) => (
                <Link key={to} to={to} className="footer-link text-[13px] leading-5">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="footer-kicker text-[11px] font-semibold uppercase tracking-[0.08em]">
              Capabilities
            </h2>
            <div className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {services.map((item) => (
                <Link
                  key={item.name}
                  to="/services"
                  className="footer-link text-[13px] leading-5"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="footer-kicker text-[11px] font-semibold uppercase tracking-[0.08em]">
              Markets
            </h2>
            <div className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-2.5">
              {marketItems.map(([name, to]) => (
                <Link key={to} to={to} className="footer-link text-[13px] leading-5">
                  {name}
                </Link>
              ))}
            </div>
            <p className="mt-4 flex items-start gap-2 text-[11px] leading-5 text-white/45">
              <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#AFC7BC]" />
              Working across multiple markets
            </p>
          </div>

          <div>
            <h2 className="footer-kicker text-[11px] font-semibold uppercase tracking-[0.08em]">
              Contact
            </h2>
            <div className="mt-3.5 space-y-2.5">
              <a
                href="mailto:sales@fazerointernational.com"
                className="footer-link flex items-start gap-2.5 break-words text-[13px] leading-5"
              >
                <Mail className="mt-0.5 size-3.5 shrink-0 text-[#AFC7BC]" />
                <span>sales@fazerointernational.com</span>
              </a>
              <a
                href="tel:+919585717122"
                className="footer-link flex items-center gap-2.5 text-[13px] leading-5"
              >
                <Phone className="size-3.5 shrink-0 text-[#AFC7BC]" />
                <span>+91 95857 17122</span>
              </a>
              <a
                href="tel:+918754363952"
                className="footer-link pl-6 text-[13px] leading-5"
              >
                +91 87543 63952
              </a>
              <a
                href="tel:+16072970320"
                className="footer-link pl-6 text-[13px] leading-5"
              >
                +1 (607) 297-0320
              </a>
            </div>
          </div>
        </div>

        {/* Compact legal and utility row */}
        <div className="flex flex-col gap-3 border-t border-white/15 py-5 text-[11px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Fazero International. All rights reserved.</p>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="footer-link">
              Privacy Policy
            </Link>
            <Link to="/terms" className="footer-link">
              Terms of Use
            </Link>
            <Link to="/cookie-policy" className="footer-link">
              Cookie Policy
            </Link>
          </div>

          <a href="#top" className="inline-flex items-center gap-1.5 footer-link">
            Back to top <ArrowUpRight className="size-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:p-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
