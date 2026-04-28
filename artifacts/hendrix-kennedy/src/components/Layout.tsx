import React, { useState } from "react";
import { Link, useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoBlack from "@assets/henken_logo_png_blk_1777149665568.jpg";
import logoWhite from "@assets/henken_logo_blk_bkgd_1777149665566.png";

const navLinks = [
  { label: "Mission", href: "/mission" },
  { label: "Services", href: "/services" },
  { label: "Donate", href: "/donate" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function NavLink({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) {
  const [isActive] = useRoute(href);
  return (
    <Link href={href} onClick={onClick}>
      <span
        onClick={onClick}
        className={`
          relative py-1 text-sm font-medium transition-colors duration-200 cursor-pointer
          ${isActive ? "text-primary" : "text-muted-foreground hover:text-primary"}
        `}
      >
        {label}
        <span
          className={`
            absolute -bottom-0.5 left-0 h-0.5 bg-primary rounded-full
            transition-all duration-300 ease-out
            ${isActive ? "w-full" : "w-0 group-hover:w-full"}
          `}
        />
      </span>
    </Link>
  );
}

function NavLinkWrapper({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) {
  return (
    <span className="group relative inline-block">
      <NavLink href={href} label={label} onClick={onClick} />
    </span>
  );
}

function MobileNavLink({ href, label, onClick }: { href: string; label: string; onClick: () => void }) {
  const [isActive] = useRoute(href);
  return (
    <Link href={href} onClick={onClick}>
      <span
        className={`block py-3 px-4 rounded-xl text-base font-medium transition-colors duration-200 cursor-pointer ${
          isActive
            ? "bg-primary/10 text-primary"
            : "text-foreground hover:bg-accent hover:text-primary"
        }`}
      >
        {label}
      </span>
    </Link>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col">
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" onClick={closeMobile}>
            <span className="flex items-center gap-3 group cursor-pointer">
              <img
                src={logoBlack}
                alt="Hendrix-Kennedy Foundation"
                className="h-14 w-auto object-contain group-hover:scale-105 transition-transform duration-200"
              />
              <div className="leading-tight hidden sm:block">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Helping People Heal, Build, and Rise</p>
              </div>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLinkWrapper key={link.href} href={link.href} label={link.label} />
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/donate" className="hidden sm:block">
              <Button className="rounded-full shadow-sm font-semibold px-6 hover:scale-105 transition-transform duration-200">
                Give / Partner
              </Button>
            </Link>

            <button
              className="lg:hidden p-2 rounded-xl hover:bg-accent transition-colors duration-200"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-border/50 bg-background/95 backdrop-blur-md">
            <div className="px-6 pt-5 pb-3 border-b border-border/40">
              <p className="font-serif text-xl font-semibold text-foreground leading-tight">Hendrix-Kennedy Foundation</p>
              <p className="text-[10px] font-bold text-primary uppercase tracking-[0.25em] mt-1">Helping People Heal, Build, and Rise</p>
            </div>
            <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.filter((link) => link.href !== "/donate").map((link) => (
                <MobileNavLink key={link.href} href={link.href} label={link.label} onClick={closeMobile} />
              ))}
              <Link href="/donate" onClick={closeMobile}>
                <Button className="mt-3 w-full rounded-full font-semibold">
                  Give / Partner
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            <div>
              <img
                src={logoWhite}
                alt="Hendrix-Kennedy Foundation"
                className="h-20 w-auto object-contain mb-3"
              />
              <p className="text-sm uppercase tracking-wider text-stone-500">Helping People Heal, Build, and Rise</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-500 mb-4 font-semibold">Navigate</p>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      <span className="text-sm text-stone-400 hover:text-stone-100 transition-colors cursor-pointer">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-500 mb-4 font-semibold">Contact</p>
              <ul className="space-y-2 text-sm">
                <li>info@hendrixkennedyfoundation.org</li>
                <li>+1 (832) 229-4255</li>
                <li>9490 FM 1960 Bypass Rd W, Ste 200/300</li>
                <li>Humble, TX 77338</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-stone-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
            <p>© {new Date().getFullYear()} Hendrix-Kennedy Foundation. All rights reserved.</p>
            <p className="text-stone-600">EIN: 87-2695187 • 501(c)(3) Public Charity</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
