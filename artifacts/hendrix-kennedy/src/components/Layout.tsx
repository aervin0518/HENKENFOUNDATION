import React from "react";
import { Link, useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Mission", href: "/mission" },
  { label: "Services", href: "/services" },
  { label: "Donate", href: "/donate" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function NavLink({ href, label }: { href: string; label: string }) {
  const [isActive] = useRoute(href);
  return (
    <Link href={href}>
      <span
        className={`
          relative py-1 text-sm font-medium transition-colors duration-200 cursor-pointer
          group-hover:text-primary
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

function NavLinkWrapper({ href, label }: { href: string; label: string }) {
  return (
    <span className="group relative inline-block">
      <NavLink href={href} label={label} />
    </span>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col">
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <span className="flex items-center gap-3 group cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground grid place-items-center font-serif text-xl font-bold shadow-sm group-hover:scale-105 transition-transform duration-200">
                HK
              </div>
              <div className="leading-tight hidden sm:block">
                <p className="font-serif font-bold text-lg text-foreground">Hendrix-Kennedy Foundation</p>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Helping People Heal, Build, and Rise</p>
              </div>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLinkWrapper key={link.href} href={link.href} label={link.label} />
            ))}
          </nav>

          <Link href="/donate">
            <Button className="rounded-full shadow-sm font-semibold px-6 hover:scale-105 transition-transform duration-200">
              Give / Partner
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            <div>
              <p className="font-serif text-lg text-stone-100 mb-2">Hendrix-Kennedy Foundation</p>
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
                <li>(555) 555-5555</li>
                <li>Humble, Texas • Arkansas Outreach</li>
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
