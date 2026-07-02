import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useScrollHeader } from "@/hooks/useScrollHeader";
import { NAV_LINKS } from "@/data/site";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/utils/cn";

const navLinkClass =
  "whitespace-nowrap rounded-md px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-white/70 transition-colors hover:bg-white/5 hover:text-cyan 2xl:text-[12px] 2xl:tracking-[0.1em]";

export function Header() {
  const scrolled = useScrollHeader(40);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const solid = scrolled || location.pathname !== "/" || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-white/10 bg-navy-deep/90 backdrop-blur-md"
          : "bg-gradient-to-b from-ink/60 to-transparent"
      )}
    >
      <div className="mx-auto grid h-20 max-w-[1360px] grid-cols-[auto_1fr_auto] items-center gap-4 px-6 lg:px-10">
        <Link to="/" className="flex shrink-0 items-center justify-self-start">
          <Logo />
        </Link>

        <nav className="hidden min-w-0 items-center justify-center gap-1 justify-self-center xl:flex 2xl:gap-2">
          {NAV_LINKS.map((link) => {
            const isHash = link.to.startsWith("/#");
            return isHash ? (
              <a key={link.label} href={link.to} className={navLinkClass}>
                {link.label}
              </a>
            ) : (
              <Link key={link.label} to={link.to} className={navLinkClass}>
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center justify-self-end">
          <div className="hidden xl:block">
            <WhatsAppButton size="md" />
          </div>

          <button
            type="button"
            aria-label="Abrir menu"
            className="text-white xl:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy-deep px-6 pb-8 pt-4 xl:hidden">
          <nav className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => {
              const isHash = link.to.startsWith("/#");
              const commonClass =
                "whitespace-nowrap font-mono text-sm uppercase tracking-[0.14em] text-white/80";
              return isHash ? (
                <a
                  key={link.label}
                  href={link.to}
                  className={commonClass}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.to}
                  className={commonClass}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <WhatsAppButton size="md" className="mt-6 w-full" />
        </div>
      )}
    </header>
  );
}
